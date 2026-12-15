"""Loopback-only backend. No third-party calls and no transcript storage."""
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
import json,re,sys,signal
from urllib.request import urlopen
from contextlib import suppress
from engine import FILE,BOOK,Worker,Limited,Offline,scenario,prepare
PORT=8000 if '--preview' in sys.argv else 43871
HOST=f'127.0.0.1:{PORT}'
URL='http://'+HOST
worker=Worker()
class App(BaseHTTPRequestHandler):
    def log_message(self,*args):pass
    def setup(self):
        super().setup();self.connection.settimeout(12)
    def respond(self,code,data):
        page=isinstance(data,bytes)
        if not page:data=json.dumps(data,ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header('Content-Type',('text/html' if page else 'application/json')+'; charset=utf-8')
        self.send_header('Content-Length',str(len(data)))
        self.send_header('Cache-Control','no-store')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src 'self' blob: data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
        self.end_headers()
        with suppress(BrokenPipeError,ConnectionResetError):self.wfile.write(data)
    def do_GET(self):
        if self.headers.get('Host')!=HOST:return self.respond(403,{})
        if self.path in ('/','/index.html'):
            # Enable local requests only on this page served by the loopback API.
            page=FILE.read_bytes().replace(b"connect-src 'none'",b"connect-src 'self'",1)
            return self.respond(200,page.replace(b'<html ',b'<html data-practice-api="local" ',1))
        if self.path=='/api/status':return self.respond(200,{'app':'abc-practice','chapters':len(BOOK),'ready':bool(worker.ready and worker.proc and worker.proc.poll() is None)})
        match=re.fullmatch(r'/api/practice/([0-9]{1,3})(?:/(quiz|example))?(?:\?student=([012]))?',self.path)
        if match and 1<=int(match[1])<=len(BOOK):
            return self.respond(200,scenario(int(match[1])-1,match[2] or 'quiz',int(match[3] or 0)))
        self.respond(404,{})
    def do_POST(self):
        if self.path not in ('/api/teacher','/api/warm'):return self.respond(404,{})
        if self.headers.get('Host')!=HOST or self.headers.get('Origin')!=URL or self.headers.get_content_type()!='application/json' or self.headers.get('X-Guide')!='practice':return self.respond(403,{})
        try:
            size=int(self.headers.get('Content-Length','0'))
            if not 0<size<=65536:raise ValueError
            obj=json.loads(self.rfile.read(size))
            if not isinstance(obj,dict):raise ValueError
            warm=self.path=='/api/warm'
            if not warm:task=prepare(obj)
        except (ValueError,UnicodeError,RecursionError,TimeoutError):return self.respond(400,{'error':'每次练习只能发送一条消息。请核对收件人、主题、正文长度和换行。'})
        started=False
        def emit(data):
            nonlocal started
            if not started:
                self.send_response(200)
                self.send_header('Content-Type','application/x-ndjson; charset=utf-8')
                self.send_header('Cache-Control','no-store')
                self.send_header('X-Content-Type-Options','nosniff')
                self.end_headers()
                started=True
            self.wfile.write(json.dumps(data,ensure_ascii=False).encode()+b'\n')
            self.wfile.flush()
        try:
            if warm:
                with worker.active(True):pass
                return self.respond(200,{'ready':True})
            stream=obj.get('stream') is True
            result=worker.generate(task,emit if stream else None)
            if stream:return emit(result)
            self.respond(200,result)
        except Limited:self.respond(429,{'error':'模型正在回复另一段对话，请稍后重试。'})
        except Offline:
            err={'error':'本机模型暂时无法回复，草稿已保留。请重试或检查模型目录。'}
            if started:
                with suppress(OSError):emit(err)
            else:self.respond(503,err)
def launch():
    if '--open' in sys.argv:
        import webbrowser
        webbrowser.open(URL+'/')
if __name__=='__main__':
    try:server=ThreadingHTTPServer(('127.0.0.1',PORT),App)
    except OSError:
        try:
            info=json.load(urlopen(URL+'/api/status',timeout=2))
            if info.get('app')!='abc-practice':raise ValueError
        except Exception:sys.exit('端口已被占用。请关闭冲突的程序后再启动。')
        launch();sys.exit(0)
    signal.signal(signal.SIGTERM,lambda *_:sys.exit(0))
    print('本机自习室已开启：'+URL+'/   按 Ctrl+C 关闭。',flush=True)
    launch()
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:worker.clear();server.server_close()
