"""Bundle the guide as a self-contained file that also works over file://."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
OUTPUT = ROOT / 'docs' / 'index.html'


def load(name):
    return (SRC / name).read_text(encoding='utf-8')


def inline_json(items):
    # HTML script end tags are recognized even inside quoted JS strings.
    return json.dumps(items, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')


def build():
    lessons = json.loads(load('lessons.json'))
    letters = json.loads(load('letters.json'))
    scenes = json.loads(load('scenes.json'))
    parts = [x['part'] for x in lessons]
    if len(lessons) != 58 or parts != sorted(parts) or set(parts) != set(range(8)):
        raise ValueError('请核对全书篇章数量和顺序')
    links = [lesson['linkId'] for lesson in lessons]
    if sorted(links) != list(range(1, len(lessons) + 1)):
        raise ValueError('章节永久编号缺失或重复')
    if set(scenes) != set(map(str, links)):
        raise ValueError('请逐章核对场景前情和永久编号')
    for number, lesson in enumerate(lessons, 1):
        if not all(lesson[k] for k in ('title', 'raw', 'wild', 'fixed', 'quiz', 'practice')) or len(lesson['choices']) != 3:
            raise ValueError(f'第 {number} 章缺少内容')
        context = scenes[str(lesson['linkId'])]
        items = context['items'] if context else []
        modes = ('raw', 'wild', 'fixed')
        for row in items:
            if row == ['opening']:
                continue
            if not (3 <= len(row) <= 5 and row[0] in ('file', 'mail', 'event', 'quote', 'student', 'other', 'cat', 'photo')
                    and (len(row) < 5 or row[4] in modes)):
                raise ValueError(f'第 {number} 章场景条目有误 {row}')
        for mode in modes:
            first = lesson[mode][0][1]
            if (first not in (0, 1) or items.count(['opening']) != first
                    or len(lesson[mode]) <= first or lesson[mode][first][1] != 0):
                raise ValueError(f'第 {number} 章 {mode} 开场与首条消息不一致')
        lesson['context'] = context
        if not all(lesson['practice'].get(k) for k in ('setup', 'opening', 'name')):
            raise ValueError(f'第 {number} 章缺少练习背景、消息或对方姓名')
        if lesson['part'] == 3:
            if len(lesson['subjects']) != 3 or not lesson['practice']['sample']:
                raise ValueError(f'第 {number} 章缺少邮件主题或练习')
    mail_ids = {i for i, part in enumerate(parts) if part == 3}
    if len(letters) != 22 or len(mail_ids) != 9 or {x['id'] for x in letters} != mail_ids:
        raise ValueError('请核对邮件示例的章节引用')
    for letter in letters:
        if not letter['text'].startswith('主题：' + letter['title'] + '\n\n'):
            raise ValueError(f"邮件主题不匹配 {letter['kind']}")
    page = load('index.html').replace('{{COUNT}}', str(len(lessons)))
    content = {
        'STYLE': load('style.css'),
        'BOOK': f'const lessons={inline_json(lessons)};\nconst letters={inline_json(letters)};',
        'SETUP_PROMPT': inline_json((ROOT / 'AI自习室' / '配置提示词.txt').read_text(encoding='utf-8').strip()),
        'READER': load('reader.js'),
        'SHARE': load('share.js'),
    }
    for key, value in content.items():
        marker = '{{' + key + '}}'
        if page.count(marker) != 1:
            raise ValueError(f'模板插槽异常 {marker}')
        page = page.replace(marker, value)
    return page.encode('utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='核对已生成的网页是否与源文件一致')
    args = parser.parse_args()
    result = build()
    if args.check:
        if not OUTPUT.exists() or result != OUTPUT.read_bytes():
            parser.error('请执行 python3 build.py 更新 docs/index.html')
    else:
        OUTPUT.parent.mkdir(exist_ok=True)
        OUTPUT.write_bytes(result)
    print(f'{OUTPUT.name} · 8 篇 58 章 · {len(result):,} bytes')
