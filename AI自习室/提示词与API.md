# 模拟对话接口

在本机启动服务后，可直接查看 [第 1 章聊天提示词](http://127.0.0.1:43871/api/practice/1)、[第 23 章回信提示词](http://127.0.0.1:43871/api/practice/23) 和 [第 23 章首次索取资料提示词](http://127.0.0.1:43871/api/practice/23/example?student=2)。

## 如何改提示词

| 文件 | 作用 |
| --- | --- |
| [prompts/base.txt](prompts/base.txt) | 角色、情境、上一条消息、沟通重点和边界 |
| [prompts/chat.txt](prompts/chat.txt) | 聊天和现场对话的语气。遇到明显甩活时可用一句无奈的反问，正常请教和求助时直接回应 |
| [prompts/mail.txt](prompts/mail.txt) | 读信、称呼、分段和落款 |
| [prompts/conference.txt](prompts/conference.txt) | 第 24 章会务组回信，区分点餐偏好、饮食限制和混合请求 |
| [prompts/english.txt](prompts/english.txt) | 第 30 章英文回信，确认对方提议的时段或追问缺失信息，避免重复换算时区 |
| [prompts/scenes.json](prompts/scenes.json) | 按固定链接编号 linkId 补充事实。字符串追加背景，对象用 context 和 guide 单独指定情境和沟通重点 |
| [engine.py](engine.py) | 从 HTML 的 lessons 读取背景与题目，拼装模型消息，校验每轮输入 |
| [model.py](model.py) | 离线 MLX 推理，关闭思考输出，逐段返回文本 |
| [server.py](server.py) | 本机 HTTP 入口 |

每次请求重新读取 prompts 文件。保留 `{role}`、`{room}`、`{context}`、`{opening}` 和 `{guide}` 占位符。文字中出现的单个花括号需写成双花括号。修改 HTML 章节内容或 Python 后，重启服务。模型只扮演当前对方。题目开场由服务器放入上下文，客户端无需重复提交。

## 快速调用

下面两条命令均使用本地虚构练习内容，在终端执行即可。**读取提示词使用链接中的固定编号 linkId，提交时用返回的 id，即 linkId 减一。** 例如[会务组](http://127.0.0.1:43871/api/practice/24)的 id 是 23。第 30 章英文约会的 linkId 是 58，id 是 57。

```sh
curl -sS http://127.0.0.1:43871/api/teacher \
  -H 'Origin: http://127.0.0.1:43871' -H 'X-Guide: practice' \
  -H 'Content-Type: application/json' \
  -d '{"id":0,"turns":["老师，我试讲用了十分钟。把两页文献挪到备用页，保留量表和结果，可以吗？"]}'
```

```sh
curl -sS -N http://127.0.0.1:43871/api/teacher \
  -H 'Origin: http://127.0.0.1:43871' -H 'X-Guide: practice' \
  -H 'Content-Type: application/json' \
  -d '{"id":22,"mode":"quiz","student":0,"stream":true,"turns":[{"to":"赵老师 <zhao@uni.example>","cc":"","subject":"Re: 请教表 2 的分类依据","body":"赵老师您好！\n\n理解编码表暂时不能公开。请问有可引用的公开定义吗？如果没有，我会注明尚未核实。\n\n许小满"}]}'
```

## 接口约定

| 方法与路径 | 用途 |
| --- | --- |
| `GET /api/status` | 查看服务、章节数和模型是否就绪 |
| `GET /api/practice/23/quiz?student=0` | 返回 id、角色、渠道、完整 system 提示词和默认信头。末尾的模式和学生编号可省略 |
| `POST /api/warm` | 和上面相同的三个请求头，正文为 `{}`。提前加载模型，首次聚焦 D 输入行时自动调用 |
| `POST /api/teacher` | 生成一次回复。请求须来自指定的本机地址，并带上示例中的请求头 |

- `mode` 默认为 `quiz`，对应接着答题。`example` 对应改写本章示例。`student` 可选 0 许小满、1 叶南、2 顾子言，默认 0。
- `turns` 必须只含一条读者输入。提交对话历史或空列表会返回 400。聊天输入最多 240 字符、5 行。邮件可传正文字符串或包含 `body` 的对象，正文最多 600 字符、16 行。可选 `to`、`cc`、`subject` 的上限依次是 140、240、140 字符，均为单行。未填字段沿用本题默认值，默认无抄送。
- 默认返回 `{"reply":"…"}`。`stream:true` 时返回逐行 JSON。聊天的 `partial` 是当前完整文本，替换上一次显示。邮件只在本机模型接收任务后返回 `{"sent":true}`，随后整封返回 `{"reply":"…"}`，不发送半封回信。发送确认仅表示模拟状态。出现 `error` 或连接中断时，保留草稿重试。
- 输入不合法返回 400，来源或请求头不符返回 403，模型正忙返回 429，模型不可用返回 503。流式响应已开始后的错误通过最后一行 `error` 通知。单个模型一次只处理一段对话。
