"""One offline MLX worker, line-framed JSON over private pipes."""
import os,sys,json,re
from pathlib import Path
os.environ.update(HF_HUB_OFFLINE='1',TRANSFORMERS_OFFLINE='1',TOKENIZERS_PARALLELISM='false',HF_HUB_DISABLE_TELEMETRY='1')
modeldir=Path(os.getenv('GUIDE_MODEL_DIR',f'/Volumes/repo/{Path.home().name}/huggingface.co/mlx-community/Qwen3.5-9B-OptiQ-4bit')).expanduser()
def emit(**data):
    print(json.dumps(data,ensure_ascii=False),flush=True)

def main():
    if not modeldir.is_dir():raise FileNotFoundError('Set GUIDE_MODEL_DIR to a local MLX model.')
    from mlx_lm import load,stream_generate
    from mlx_lm.sample_utils import make_sampler
    model,tok=load(str(modeldir))
    emit(ready=True)
    for line in sys.stdin:
        try:
            obj=json.loads(line)
            mail=obj['mail']
            prompt=tok.apply_chat_template(obj['messages'],add_generation_prompt=True,tokenize=True,enable_thinking=False)
            answer=sent=''
            for step in stream_generate(model,tok,prompt=prompt,max_tokens=256 if mail else 155,sampler=make_sampler(temp=.28 if mail else .44,top_p=.87)):
                answer+=step.text
                if '<' in answer or '＞' in answer:raise ValueError
                clean=answer.strip()
                if not mail:
                    clean=re.sub(r'^(?:'+re.escape(obj['role'])+'|老师|导师)[：:]\s*','',clean)
                if (len(clean)>=185 or (not mail and len(clean)>=78)) and re.search('[。？！]$',clean):break
                if len(clean)>210:raise ValueError
                if not mail and len(clean)>=5 and len(clean)-len(sent)>=3:
                    emit(partial=clean)
                    sent=clean
            if not clean or len(clean)>220 or clean.count('\n')>12 or step.finish_reason=='length':raise ValueError
            emit(reply=clean)
        except Exception as e:emit(error=type(e).__name__)
if __name__=='__main__':main()
