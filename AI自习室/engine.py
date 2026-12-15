"""Shared scene data comes from the guide. No prompts or histories from disk clients."""
from pathlib import Path
from contextlib import contextmanager
import json,os,sys,threading,subprocess,select,time

DIR=Path(__file__).resolve().parent
FILE=DIR.parent/'docs'/'index.html'
# Public links and the API keep their identifiers when chapters are reordered.
BOOK={lesson['linkId']-1:lesson for lesson in
      json.JSONDecoder().raw_decode(FILE.read_text().split('const lessons=',1)[1])[0]}
PYTHON=os.getenv('GUIDE_PYTHON',str(Path.home()/'miniforge3/envs/mlx/bin/python3'))
if not Path(PYTHON).exists():PYTHON=sys.executable

def scenario(idx,mode,student=0):
    if type(student)!=int or not 0<=student<3:raise ValueError
    display,fullname=(('小满','许小满'),('阿南','叶南'),('子言','顾子言'))[student]
    def personalize(text):
        return text.replace('顾子言',fullname).replace('许小满',fullname).replace('小满',display).replace('Xiaoman Xu',('Xiaoman Xu','Nan Ye','Ziyan Gu')[student])
    if type(idx)!=int or idx not in BOOK or mode not in ('quiz','example'):raise ValueError
    l=BOOK[idx]
    d=l['practice']
    quiz=mode=='quiz'
    mail=l['part']==3
    role=d['name'] if quiz else l['people'][1]
    room='校园邮箱' if mail else (d['room'] or '私聊') if quiz else l['setting']
    context=l['quiz'] if quiz else l.get('altLeads',[l['lead']]*3)[student]
    opening=''
    extra=''
    if quiz:
        speaker='小满' if d.get('outgoing') else role
        opening=f'上一条来自{speaker}：“{d["opening"]}”'
        extra=json.loads((DIR/'prompts/scenes.json').read_text()).get(str(idx+1),'')
        if isinstance(extra,str):context+=extra
        else:context=extra['context']
    guide=next(c[1] for c in l['choices'] if c[2]==2) if quiz else l['take']
    if quiz and isinstance(extra,dict):guide=extra['guide']
    channel='mail' if mail else 'chat'
    prompt='\n'.join((DIR/'prompts'/(f+'.txt')).read_text().strip() for f in ('base',channel))
    if mail and quiz and role=='会务组':
        prompt+='\n'+(DIR/'prompts/conference.txt').read_text()
    system=prompt.format(role=role,room=room,context=context,opening=opening,guide=guide)
    if mail and role=='Dr Lee':
        meeting=('You previously asked: '+d['opening']+' That would be 4 am the next day for the student.'
                 if quiz else 'You are arranging a meeting with the student in July 2027.')
        system=(DIR/'prompts/english.txt').read_text().format(
            name=('Xiaoman','Nan','Ziyan')[student],meeting=meeting)
    info=dict(id=idx,mode=mode,channel=channel,role=role,room=room,system=personalize(system),sender=fullname)
    if mail:
        addr=d['addr'] if quiz else l['address']
        info.update(to=f'{role} <{addr}>',subject=personalize(d['subject'] if quiz else l['fields'][0][1]))
    return info

def field(v,limit,lines=1,optional=False):
    if not isinstance(v,str) or len(v)>limit or v.count('\n')>=lines or '<|' in v or '|>' in v:raise ValueError
    if (not optional and not v.strip()) or any(ord(c)<32 and c not in '\n\t' for c in v):raise ValueError
    v.encode('utf8')
    return v.strip()

def prepare(obj):
    scene=scenario(obj.get('id'),obj.get('mode','quiz'),obj.get('student',0))
    turns=obj.get('turns')
    if not isinstance(turns,list) or len(turns)!=1:raise ValueError
    mail=scene['channel']=='mail'
    t=turns[0]
    if mail:
        if isinstance(t,str):t=dict(body=t)
        if not isinstance(t,dict):raise ValueError
        to=field(t.get('to',scene['to']),140)
        cc=field(t.get('cc',''),240,optional=True)
        subject=field(t.get('subject',scene['subject']),140)
        body=field(t.get('body'),600,16)
        content=f'发件人：{scene["sender"]}\n收件人：{to}\n抄送：{cc or "无"}\n主题：{subject}\n\n{body}'
    else:
        content=field(t,240,5)
    messages=[dict(role='system',content=scene['system']),dict(role='user',content=content)]
    return dict(messages=messages,mail=mail,role=scene['role'])

class Limited(Exception):pass
class Offline(Exception):pass
class Worker:
    proc=None
    lock=threading.Lock()
    timer=None
    ready=False
    warming=False
    def clear(self):
        p=self.proc
        self.proc=None
        self.ready=False
        if p and p.poll() is None:
            p.terminate()
            try:p.wait(timeout=3)
            except subprocess.TimeoutExpired:
                p.kill();p.wait()
    def idle(self):
        with self.lock:
            if self.timer is threading.current_thread():self.clear()
    def read(self,deadline):
        while b'\n' not in self.buf:
            out=self.proc.stdout
            if not select.select([out],[],[],max(0,deadline-time.monotonic()))[0]:raise Offline
            data=os.read(out.fileno(),8192)
            if not data:raise Offline
            self.buf+=data
        line,self.buf=self.buf.split(b'\n',1)
        return json.loads(line)
    @contextmanager
    def active(self,warm):
        if not self.lock.acquire(timeout=60 if self.warming and not warm else 0):raise Limited
        try:
            self.warming=warm
            if self.timer:self.timer.cancel()
            if not self.proc or self.proc.poll() is not None:
                self.ready=False
                self.buf=b''
                self.proc=subprocess.Popen([PYTHON,'-B','-u',str(DIR/'model.py')],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL)
                if not self.read(time.monotonic()+60).get('ready'):raise Offline
                self.ready=True
            yield
        except Exception:
            self.clear()
            raise Offline from None
        finally:
            self.warming=False
            if self.proc:
                self.timer=threading.Timer(180,self.idle);self.timer.daemon=True;self.timer.start()
            self.lock.release()
    def generate(self,task,emit):
        with self.active(False):
            self.proc.stdin.write(json.dumps(task,ensure_ascii=False).encode()+b'\n')
            self.proc.stdin.flush()
            if emit and task["mail"]:emit({"sent":True})
            deadline=time.monotonic()+90
            while True:
                data=self.read(deadline)
                if 'reply' in data:return data
                if 'partial' not in data:raise Offline
                if emit and not task["mail"]:emit(data)
