const parts=[
 ['课题组生存实录','从第一条“在吗”开始，练习把意图说清、把时间问明、把决定留给有权做决定的人。','#cbb9fa','M12 14h35q6 0 6 6v20q0 5-6 5H30L16 54l2-9h-6q-5 0-5-5V20q0-6 5-6Z','M20 27v3m20-3v3m-16 5q6 6 12 0'],
 ['教我怎么问问题','卡住的时候，从最后一步还能讲清楚的地方开始。新人可以带着不完整的想法来求助。','#ffdc64','M24 9a17 17 0 1 0 0 34a17 17 0 1 0 0-34M35 39l14 16 7-7-16-14Z','M18 22c1-8 14-7 13 0q0 4-6 6v2m0 5h.2'],
 ['任务、进度与交付','把一次“你研究一下”跟到底，直到你和接手人都知道，手上这份到底能不能用。','#ffb094','M11 9h39v47H11Z','M23 6h15v8H23ZM18 26l4 4 9-10m4 7h8M18 42l4 4 9-10m4 7h8'],
 ['给老师写封好邮件','从第一封自我介绍，到请老师写推荐信、婉拒报告邀请、跨时区约讨论。每章都附能动手改的完整邮件。','#adceff','M5 15h53v36H5Z','M6 17l25 20 26-20M7 49l17-17m32 17L39 32'],
 ['AI 参与，谁来负责','一条被润色过的承诺、一份待核实的文献表、一场被提前派活的会议。把最后的判断拿回来。','#cfbcfe','M12 17h38q6 0 6 6v24q0 6-6 6H12q-6 0-6-6V23q0-6 6-6Z','M31 17V9m-4-4h8v5h-8ZM19 29v5m24-5v5M24 41q7 6 14 0M2 30v9m58-9v9'],
 ['走进办公室和组会','敲门、发言、讲图、被追问。练到手上没有投影笔也能说清楚，自己想让听众带走哪句话。','#ffd565','M11 7h41v36H11Z','M8 7h47M31 43v14M19 58l12-15 12 15M18 34l9-11 8 5 10-13'],
 ['有分歧，也有边界','当你需要拒绝、纠错、保护自己时，先辨别这件事能否靠协商解决。安全始终排在场面之前。','#ffab98','M31 5Q19 13 8 13v17q2 17 23 27 21-10 23-27V13Q43 13 31 5Z','M19 30l8 8 16-17'],
 ['从新生到带新生','从加第一位同行的好友，到把资料交给下一届。希望下一位刚进门的人，比你当时少猜一点。','#b8dfd4','M4 10Q20 6 31 15 43 6 58 10v40q-16-4-27 5-11-9-27-5Z','M31 15v40M12 21l11 3M12 31l11 3M39 25l11-4M39 36l11-4']
];
const partName=i=>'第'+'一二三四五六七八'[i]+'篇';
const partArt=i=>'<svg class="partArt" viewBox="0 0 64 64" fill="none" stroke="#211f1e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path fill="'+parts[i][2]+'" d="'+parts[i][3]+'"/><path d="'+parts[i][4]+'"/></svg>';
const byPart=parts.map((_,i)=>lessons.flatMap((l,k)=>l.part===i?[k]:[]));
const count=lessons.length;
// 链接和书签沿用初版标识，界面章号按目录顺序计算。
const byLink=new Map(lessons.map((lesson,i)=>[lesson.linkId,i]));
const sceneHash=(i,m,p)=>'#scene-'+lessons[i].linkId+'-'+m+'-'+p;
const readingList=[
 [0,'V2EX · 只发一句“在吗”','https://www.v2ex.com/t/964776','对方不知道回完以后要投入多少时间。'],
 [1,'V2EX · 带教者的困扰','https://www.v2ex.com/t/825849','这是带教者的单方讲述。读时也想想，哪些要求新人第一次可能没听明白？'],
 [2,'V2EX · 节前被催进度','https://www.v2ex.com/t/1190819','追问完成时间之前，先看设计稿等前置条件是否齐备。'],
 [3,'Purdue OWL · Email Etiquette','https://owl.purdue.edu/owl/general_writing/academic_writing/email_etiquette.html','英文邮件的主题、称呼、段落和署名。中文场景可以借鉴它对收件人时间的考虑。'],
 [4,'哈佛商业评论 · AI 正在规模生产“工作垃圾”','https://m.36kr.com/p/3615864539956228','研究团队讨论了未经核实的产出如何增加接收方工作量。调查来自美国职场，不能直接代表国内课题组。'],
 [5,'V2EX · 总被导师说表达不清楚','https://www.v2ex.com/t/508347','一个很短的提问。试着把“没抓住重点”转成下一次汇报能练习的动作。'],
 [6,'CRediT · 贡献角色分类','https://credit.niso.org/','用于记录研究贡献。署名资格、作者顺序和审批请另查目标期刊与所在机构的现行要求。'],
 [7,'V2EX · 带新人心累，怎么办','https://www.v2ex.com/t/868776','当同一句反馈在带教双方听来完全不同，谁能先说出期待的具体动作？']
];
const notes=[
 '留下一条能直接回复的消息。','说清自己走到了哪一步。','让交付时间对应具体成果。','主题写来意，正文给选择。','谁交出去，谁先核一遍。','让听众尽早听见关键问题。','礼貌也包括保护自己的边界。','让下一位新人少猜一点。'
];
const foreword='<div class="front"><h3>给刚进组的你</h3><p>第一次进组，我在聊天框里把“老师好”改成“老师您好”，再改回“老师好”。斟酌半小时，终于按了发送。紧接着我才想起来，自己还没告诉老师我是谁。</p><p>这本书里有三位同门，做的都是睡眠与专注力研究。下面用的是化名。每章给他们同一道题，点头像就能换人，看看同一条消息还能怎么回。</p>{{CAST}}<p>读完记得换到另一头看看。导师也会表达含糊，师姐也会忙中出错。</p><p>三段对话是平行版本，章节可以跳读。你可以从第一章开始，也可以搜一件眼下最急的事。练习里的判断只适用于题目给出的条件，称呼、时间和做法都可以调整。</p><p>人物、组织经历、数字、论文题名和邮件均为教学虚构。真实讨论与参考指南单列在延伸阅读里。涉及授权、申诉和署名时，请结合所在机构和项目的实际规定。</p><p class="sign">愿你既敢开口，也听得见别人。<br>—— 写在第一次组会之前</p></div>';
const afterword='<div class="front"><h3>回到那句「在吗」</h3><p>那天下午两点，阿南把自己做的入组表情包发到群里。子言在共享盘里建了个“从这里开始”。小满把手机调到静音，给新同学留了二十分钟。对方打开电脑，桌面上是四个“最终版”。他忽然想起自己当年那份只有五个字的笔记——“这里很重要”。</p><p>两个人一起把第一版放进历史目录。临走前，新同学问，下次还可以来问吗？</p><p>“当然。发消息时带上文件名就行，这样我走到楼下，也知道该不该折回来拿电脑。”</p><p>你未必记得这本书里的每句话。能让下一个人少猜一句，已经很好了。</p></div>';

const $=q=>document.querySelector(q),n=i=>String(i+1).padStart(2,'0'),icon=k=>'<svg class="ico" aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const panel=$('#panel'),root=document.documentElement,saveKey='lab-guide-2026-v1';
const get=()=>{try{return JSON.parse(localStorage.getItem(saveKey))}catch{return null}};
let state={last:0,read:[],saved:[],size:0,theme:'paper',...get()},disk=true;
// 旧版 localStorage 存储从零开始的序号，继续使用该格式。
const restore=i=>Number.isInteger(i)?byLink.get(i+1):undefined;
const storeIndex=i=>lessons[i].linkId-1;
state.last=restore(state.last)??0;
for(const key of ['saved','read']){
 const ids=Array.isArray(state[key])?state[key]:[];
 state[key]=[...new Set(ids.map(restore).filter(i=>i!==undefined))];
}
function remember(){
 const data={...state,last:storeIndex(state.last),saved:state.saved.map(storeIndex),read:state.read.map(storeIndex)};
 try{localStorage.setItem(saveKey,JSON.stringify(data))}catch{disk=false}
}
// 00 是首页序言，保留上次读到的正文章节供「继续阅读」使用。
const FRONT=-1;
const canResume=()=>state.started||state.last>0||state.read.length>0;
let current=FRONT,views={},timer;
const students=[
 {name:'小满',tagline:'刚出厂的 i 人，开口先打草稿',full:'许小满',face:0,email:'xiaoman@lab.example',bio:'手机备忘录里躺着六个版本的“老师好”。他最怕打扰别人，偏偏常常把正事留到最后。'},
 {name:'阿南',tagline:'这是零零后来整顿职场了！',full:'叶南',face:'nan',email:'ye.nan@lab.example',bio:'刚进组就当上了群里的表情包供应商。发言太快，常常刚按下发送，才发现导师也在群里。'},
 {name:'子言',tagline:'专业救火队员！',full:'顾子言',face:'yan',email:'ziyan@lab.example',bio:'带过不少新人。第一次催稿时也连发过三个问号。现在他先想一件事，“对方读完，能直接回我哪句话？”'}
];
function portrait(key){
 const cap=key==='nan';
 return '<svg class="avatar" viewBox="0 0 64 64" fill="none" stroke="#242121" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
 (cap?
 '<circle cx="32" cy="32" r="30" fill="#ffa07e"/><path fill="#342626" d="M11 38Q4 27 14 16L48 13Q58 20 54 35L51 43 15 45Z"/>'+
 '<path fill="#ffdcc1" d="M13 32Q5 30 9 39L14 42Q18 55 33 55Q49 54 51 39Q60 36 55 30H51L46 19 16 22Z"/>'+
 '<path fill="#342626" d="M13 34 12 22 42 14 51 24 52 34 46 25 37 29 39 24 27 30 27 26 18 31 17 27Z"/>'+
 '<path fill="#527ade" d="M12 24Q12 8 29 7Q46 5 52 20L53 23Q37 18 12 27Z"/><path d="M27 7q8 3 9 13"/>'+
 '<path fill="#98bcff" d="M12 22Q33 16 54 21Q58 22 55 25Q33 22 9 31Q4 31 7 26Z"/><path d="M23 35v2" stroke-width="3.9"/><path d="M37 35q3-4 7-1"/>'+
 '<path d="M27 42 39 41Q34 51 27 42Z" fill="#fff"/><path d="M17 41h4m22-2h4" stroke="#ec8b69" stroke-width="3"/>'
 :
 '<circle cx="32" cy="32" r="30" fill="#8ad6c6"/><path d="M14 55Q21 48 32 48Q43 48 50 55Q32 68 14 55Z" fill="#344461"/>'+
 '<path fill="#fff" d="m22 50 6 8 4-5 4 5 6-8"/><path fill="#ffe0c3" d="M13 31Q7 29 10 37Q11 40 15 40Q19 50 32 53Q47 50 49 40Q55 40 55 34Q55 29 51 31L48 16 16 15Z"/>'+
 '<path fill="#33313c" d="M13 34Q8 27 12 19L8 20Q12 11 22 11Q30 3 41 10Q53 11 53 25L51 33 47 24Q42 21 40 16Q35 22 19 24L15 33Z"/>'+
 '<path d="M19 18Q28 18 34 12" stroke="#716977" stroke-width="2"/><path d="M17 27l9-1m12 0 8 1" stroke-width="1.8"/>'+
 '<rect x="15" y="30" width="15" height="10" rx="4" fill="#f9fbff"/><rect x="34" y="30" width="15" height="10" rx="4" fill="#f9fbff"/><path d="M30 34h4m-12 0v2m20-2v2M28 45q4 3 8-1"/>')+'</svg>';
}
function castTabs(active){
 return students.map((s,i)=>'<button data-act="'+modes[i]+'" aria-pressed="'+(i===active)+'">'+
 avatar(s.face)+'<span class="castLabel">'+(i===1?icon('bolt'):'')+labels[i]+'</span><span class="castName">'+s.name+'</span></button>').join('')
}
function castIntro(){
 return '<div class="castIntro">'+students.map(s=>'<div>'+avatar(s.face)+'<div><b>'+s.name+'（'+s.full+'）</b><span>'+s.tagline+'</span><p>'+s.bio+'</p></div></div>').join('')+'</div>'
}

const avatar=(person)=>{if(person==='nan'||person==='yan')return portrait(person);let hair=['<path d="M9 30Q1 21 10 17Q5 8 19 9Q23 0 34 8Q46 1 49 14Q60 13 55 29L49 35L46 22Q34 27 32 18Q26 27 20 20L12 32Z" fill="#222"/>','<path fill="#222" d="M10 31Q4 9 26 9Q44 1 53 18V34L48 26Q31 25 24 16Q20 24 14 25Z"/><g fill="white"><circle cx="23" cy="33" r="8"/><circle cx="41" cy="33" r="8"/></g><path d="M31 33h2"/>','<path fill="#222" d="M13 42Q2 40 8 20Q10 4 31 7Q55 6 56 31Q61 44 49 47L47 25L35 17L34 26L29 17L15 26Z"/><circle cx="48" cy="10" r="7" fill="#222"/>','<path fill="#222" d="M11 35Q1 23 16 14L15 9L22 10Q47 -4 54 23L50 34L46 22Q34 27 24 20L15 26Z"/>'];return '<svg class="avatar" viewBox="0 0 64 64" fill="none" stroke="#21201f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="'+['#ffdb56','#cbbbfd','#ffc2ae','#b8dafe'][person]+'"/><rect x="11" y="12" rx="21" width="42" height="42" fill="#ffe0c8"/>'+hair[person]+'<path d="M23 32v3m17-3v3" stroke-width="3.6"/><path d="M29 43q4 3 8 -1"/></svg>'};
function notify(str){clearTimeout(timer);$('#toast').textContent=str;timer=setTimeout(()=>$('#toast').textContent='',2300)}
function prefs(){
 root.dataset.theme=state.theme;
 if(state.size)root.style.setProperty('--fs',state.size+'px');else root.style.removeProperty('--fs');
 const meta=document.querySelector('meta[name="theme-color"]');
 if(meta)meta.content=state.theme==='dark'?'#181716':state.theme==='white'?'#ffffff':'#faf8f1';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const allIDs=lessons.map((_,i)=>i);
function menu(ids=allIDs,full=false){
 return '<div class="menu">'+ids.map(i=>{
  const title=i===FRONT?'写在前面':full?lessons[i].title:lessons[i].short;
  const action=i===FRONT?'data-act="front"':'data-act="jump" data-to="'+i+'"';
  return '<button '+action+(current===i?' aria-current="page" class="active"':'')+'><span class="idx">'+n(i)+'</span><span>'+title+'</span>'+(state.read.includes(i)?icon('check'):current===i?icon('next'):'')+'</button>'
 }).join('')+'</div>'
}
function progress(){return '<div class="progress"><div class="row"><span>全书进度</span><span>'+state.read.length+' / '+count+' 章</span></div><div class="bar"><i style="width:'+state.read.length/count*100+'%"></i></div></div>'}
function contents(){
 const i=current===FRONT?0:lessons[current].part,ids=byPart[i];
 const front=i===0?'<div class="frontNav">'+menu([FRONT])+'</div>':'';
 return front+'<div class="tocHeader"><button data-act="toc" class="ui">'+icon('book')+partName(i)+' ﹀</button><span class="mono">'+n(ids[0])+' — '+n(ids.at(-1))+'</span></div><h3>'+parts[i][0]+'</h3>'+menu(ids)+'<div class="partmove">'+(i?'<button data-act="jump" data-to="'+byPart[i-1][0]+'">← 上一篇</button>':'')+'<button data-act="toc">全书目录</button>'+(i<7?'<button data-act="jump" data-to="'+byPart[i+1][0]+'">下一篇 →</button>':'<button data-act="done">后记 →</button>')+'</div>'+progress()
}
function updateNav(){
 $('#aside').innerHTML=contents();$('#start').textContent=canResume()?'继续阅读':'开始阅读';
 const bar=$('#readBarFill');if(bar)bar.style.width=(state.read.length/count*100)+'%';
 if(current!==FRONT){
  const saved=state.saved.includes(current);$('#fav').classList.toggle('saved',saved);$('#fav').setAttribute('aria-pressed',saved);$('#fav').title=saved?'取消收藏':'收藏本章';$('#fav').setAttribute('aria-label',$('#fav').title);
  const doneBtn=$('#markRead');
  if(doneBtn){
   const isRead=state.read.includes(current);
   doneBtn.classList.toggle('done',isRead);doneBtn.setAttribute('aria-pressed',isRead);
   doneBtn.title=isRead?'取消已读标记':'标记本章已读';doneBtn.setAttribute('aria-label',doneBtn.title);
  }
 }
 $('#readcount').textContent=state.read.length+' / '+count+' 章已读';
 const b=$('#aside .active'),el=$('#aside');
 if(current===FRONT)el.scrollTop=0;
 else if(b&&b.offsetTop+b.offsetHeight>el.clientHeight-42)el.scrollTop=b.offsetTop-el.clientHeight/2;
 syncBackTop();
}
function syncBackTop(){
 const btn=$('#backTop');
 if(btn)btn.hidden=!(current!==FRONT&&scrollY>480);
}
const sideLinks=()=>'<div class="sideLinks"><button data-act="tools">话术与邮件</button><button data-act="refs">延伸阅读</button><button data-act="done">后记</button></div>';
const plain=v=>v.replace(/<[^>]+>/g,'');
const catalog=lessons.map((l,i)=>[n(i),l.title,l.short,l.tag,...(l.subjects||[]),...l.altLeads,...(l.context?.items||[]).flatMap(row=>row.slice(1,4).map(s=>s.replace(/\{(?:学生|全名)\}/g,''))),l.setting,...l.people,...students.flatMap(s=>[s.name,s.full]),l.take,plain(l.body),...l.how.flat(),...l.thoughts.flat(),...l.result.flat(),...['raw','wild','fixed'].flatMap(k=>l[k].map(x=>x[2])),l.quiz,...l.choices.flatMap(x=>x.slice(0,2)),l.tool,...l.fields.flat(),...letters.filter(x=>x.id===i).map(x=>x.kind+' '+x.text)]);
function searchInput(id,placeholder){return '<input type="search" class="findBox" id="'+id+'" autocomplete="off" placeholder="'+placeholder+'" aria-label="'+placeholder+'">'}
function toc(){
 return sideLinks()+menu([FRONT])+parts.map(([title],i)=>{
  const ids=byPart[i];
  const heading='<button class="partJump" data-act="jump" data-to="'+ids[0]+'">'+partArt(i)+'<span>'+partName(i)+'</span><b>'+title+'</b>'+icon('next')+'</button>';
  return '<section class="tocPart">'+heading+menu(ids,true)+'</section>'
 }).join('')
}
const topics=['请教','催稿','进度','邮件','AI','组会','署名','拒绝'];
function suggestions(){
 return '<div class="topics"><b>常用关键词</b><div>'+topics.map(t=>'<button data-topic="'+t+'">'+t+'</button>').join('')+'</div></div>'
}
let lastTocScroll=0;
function showIndex(name){
 const find=name==='search',from=panel.open?panel.dataset.name:'';
 if(find)lastTocScroll=from==='toc'?$('#indexBody').scrollTop:0;
 const switcher=find?'<button class="ui navToggle" data-act="toc">'+icon('prev')+'返回目录</button>':'<button class="ui navToggle" data-act="search">'+icon('lookup')+'搜索</button>';
 const title=find?'全书搜索':'全书目录 <small>8 篇 '+count+' 章</small>';
 const field=find?'<div class="searchLine">'+icon('lookup')+searchInput('find','搜章节、对话或邮件')+'</div>':'';
 const body=find?'<div id="found">'+suggestions()+'</div>':toc();
 panel.dataset.name=name;
 panel.innerHTML='<div class="panelTitle"><div class="row"><h2 id="panelTitle">'+title+'</h2>'+switcher+'<button class="iconbtn" data-act="close" aria-label="关闭">'+icon('x')+'</button></div>'+field+'</div><div id="indexBody">'+body+'</div>';
 if(!panel.open)panel.showModal();
 $('#indexBody').scrollTop=(!find&&from==='search')?lastTocScroll:0;
 if(find)$('#find').focus({preventScroll:true});
 else panel.querySelector('[data-act=close]').focus({preventScroll:true});
}
panel.addEventListener('click',e=>{
 const button=e.target.closest('[data-topic]');if(!button)return;
 const field=$('#find');field.value=button.dataset.topic;search();field.focus({preventScroll:true})
});
function search(){
 const terms=$('#find').value.trim().toLowerCase().split(/\s+/).filter(Boolean),box=$('#found');
 document.getElementById('indexBody').scrollTop=0;
 if(!terms.length){box.innerHTML=suggestions();return}
 const matches=allIDs.filter(i=>terms.every(w=>catalog[i].some(f=>f.toLowerCase().includes(w))));
 box.innerHTML='<p class="fine hitCount">'+(matches.length?'找到 '+matches.length+' 章':'没找到。试试短一点的词，比如“改稿”或“借用”。')+'</p>'+matches.map(i=>{
 const phrase=catalog[i].find(x=>x.toLowerCase().includes(terms[0])),at=phrase.toLowerCase().indexOf(terms[0]),start=Math.max(0,at-20);
 return '<button class="hit" data-act="jump" data-to="'+i+'"><b>'+n(i)+'　'+lessons[i].title+'</b><span>'+(start?'…':'')+esc(phrase.slice(start,at))+'<mark>'+esc(phrase.slice(at,at+terms[0].length))+'</mark>'+esc(phrase.slice(at+terms[0].length,at+terms[0].length+38))+(phrase.length>at+terms[0].length+38?'…':'')+'</span></button>'}).join('')
}
const reference=i=>{const [_,title,url,what]=readingList[i];return '<a target="_blank" rel="noreferrer" href="'+url+'">'+title+' ↗</a><p>'+what+'</p>'};
function refs(){return '<p class="fine">社区帖子提供当事人的一个视角，不代表整个群体。案例为原创模拟，外部原文需联网打开。</p>'+parts.map((part,i)=>'<div class="refline">'+partArt(i)+'<div>'+reference(i)+'</div></div>').join('')}
const templates=lessons.map((l,id)=>({id,kind:l.tag,title:l.title,text:l.fields.map(x=>x[1]).join('\n')}));
const drills=lessons.map((l,id)=>({id,kind:l.tag,title:l.quiz,text:l.choices.find(x=>x[2]===2)[0]}));
const books=[templates,drills,letters];
const checklist=['对方能认出我和这件事吗？','我希望对方回答哪个具体问题？','我区分了事实、推测和待确认项吗？','时间要求是客观截止，还是我的期望？','我能兑现自己写下的承诺吗？','我给对方留了不同意或改期的空间吗？','收件人、抄送和历史邮件都核对了吗？','附件是对的版本吗？收件人能打开吗？','截图里有私人信息或未公开内容吗？','对方回复后，下一步由谁做？'];
let toolTab=0;
function mailRows(id){
 return '<div class="mailList"><b>打开范文，动手改写</b>'+letters.map((x,k)=>x.id===id?'<button class="row" data-act="letter" data-to="'+k+'">'+x.kind+icon('next')+'</button>':'').join('')+'</div>'
}
function toolsView(){
 return '<div class="tooltabs">'+['消息 '+count,'接招 '+count,'邮件 '+letters.length,'自查'].map((name,k)=>'<button data-act="tooltab" data-to="'+k+'" aria-pressed="'+(toolTab===k)+'">'+name+'</button>').join('')+'</div><div id="toolList"></div>'
}
function toolItems(){
 let el=$('#toolList');
 if(toolTab===3){el.innerHTML='<h3>发出之前，三十秒自查</h3>'+checklist.map(x=>'<label><input type="checkbox">'+x+'</label>').join('')+'<div class="row"><span class="fine" id="checkStatus">已核对 0 / 10</span><button class="simple" data-act="clearList">重新检查</button></div>';return}
 el.innerHTML=searchInput('findExample',['搜场景或消息，例如 借用、进度','搜练习或参考回应','搜邮件，例如 英文、开题、附件'][toolTab])+'<div id="toolResults"></div>';filterTools()
}
function filterTools(){
 const q=$('#findExample').value.trim().toLowerCase();
 $('#toolResults').innerHTML=books[toolTab].map((x,i)=>[x.kind,x.title,x.text,n(x.id)].join(' ').toLowerCase().includes(q)?'<button class="hit" data-act="openExample" data-to="'+i+'"><b>'+n(x.id)+'　'+esc(x.kind)+'</b><span>'+esc(x.title)+'</span></button>':'').join('')||'<p class="fine">没有匹配项，试试“老师”。</p>'
}
function fillMailExample(x){
 const [subject,...rest]=x.text.split('\n');
 $('#sampleTitle').value=subject.replace(/^主题：/,'');
 $('#sample').value=rest.join('\n').trimStart();
}
function mailExample(x,i){
 openPanel(x.kind,'<div class="fine">邮件草稿 · 示例中的姓名和附件请自行核实，关闭后不保存。</div><div class="ml-draft"><div class="ml-caption">'+mg('envelope')+' 新邮件</div><label class="ml-field">主题<textarea id="sampleTitle" rows="2" aria-label="邮件主题"></textarea></label><textarea id="sample" class="ml-text" aria-label="邮件正文"></textarea><div class="ml-actions row"><button class="simple" data-act="restoreExample" data-to="'+i+'">恢复示例</button><button class="ui" id="copyLetter" data-act="copyExample">'+icon('copy')+'复制邮件</button></div></div><p class="fine" id="exampleNote" role="status"></p><div class="partmove"><button data-act="backTools">← 返回列表</button><button data-act="jump" data-to="'+x.id+'">去第 '+n(x.id)+' 章 →</button></div>','mailExample');
 fillMailExample(x);
 const el=$('#sample');el.style.height=Math.min(el.scrollHeight+10,innerHeight*.42)+'px'
}
function viewExample(i){
 const x=books[toolTab][i];const isMail=toolTab===2;
 if(isMail||toolTab===0&&lessons[x.id].part===3)return mailExample(x,i);
 openPanel(x.kind,'<div class="example"><div class="fine">'+(isMail?'邮件主题与正文 · 示例中的人名、题名和附件请自行核实':toolTab===1?esc(x.title):'来自第 '+n(x.id)+' 章 · '+esc(x.title))+'</div><textarea aria-label="修改范例" id="sample"></textarea><div class="row"><button class="simple" data-act="restoreExample" data-to="'+i+'">恢复示例</button><button class="outline ui" data-act="copyExample">'+icon('copy')+'复制'+(isMail?'邮件':'文字')+'</button></div><p id="exampleNote" role="status" class="fine">仅在当前窗口编辑，关闭后不保存。</p><div class="partmove"><button data-act="backTools">← 返回列表</button><button data-act="jump" data-to="'+x.id+'">去第 '+n(x.id)+' 章 →</button></div></div>','example');
 const sample=$('#sample');sample.value=x.text;sample.style.height=Math.min(Math.max(sample.scrollHeight+12,175),innerHeight*.46)+'px'
}
function openPanel(title,content,name){
 panel.dataset.name=name;
 panel.innerHTML='<div class="row panelTitle"><h2 id="panelTitle">'+title+'</h2><button class="iconbtn" aria-label="关闭" data-act="close">'+icon('x')+'</button></div>'+content;
 if(!panel.open)panel.showModal();panel.scrollTop=0;
}
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='find')search();
 if(el.id==='findExample')filterTools();
 if(el.matches('#toolList input[type=checkbox]'))$('#checkStatus').textContent='已核对 '+document.querySelectorAll('#toolList :checked').length+' / 10';
});
async function copyExample(){
 const el=$('#sample'),status=$('#exampleNote');if(!el.value.trim()){status.textContent='请先填写内容。';return}
 const title=$('#sampleTitle');
 if(title&&!title.value.trim()){status.textContent='请填写邮件主题。';return}
 const payload=title?'主题：'+title.value.trim()+'\n\n'+el.value:el.value;
 try{await navigator.clipboard.writeText(payload);status.textContent='已复制。发出前请核对姓名、时间和附件。'}
 catch{
  const f=document.createElement('textarea');f.value=payload;f.readOnly=true;f.style.cssText='position:fixed;left:-9999px';panel.append(f);f.select();let ok=false;try{ok=document.execCommand('copy')}catch{}f.remove();
  if(!ok){const x=panel.querySelector('.copyText')||document.createElement('textarea');x.className='copyText';x.value=payload;panel.append(x);x.select()}
  status.textContent=ok?'已复制。':'已选中文字，可手动复制。'
 }
}
const modes=['raw','wild','fixed'],labels=['常见迷惑行为','整顿示例','专业救场'];
const mailGlyphs={
 envelope:'M3 4h18v16H3z M3 5l9 8 9-8',
 inbox:'M2 13l4-9h12l4 9v7H2z M2 13h6l2 3h4l2-3h6',
 sent:'M2 10 22 2l-8 20-3-9z M11 13 22 2',
 down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',
 clip:'M20 11l-9.5 9.5a5.5 5.5 0 0 1-7.8-7.8L13 2.4a4 4 0 0 1 5.7 5.7L9 17.8a2.3 2.3 0 0 1-3.2-3.2l9-9',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6'
};
const mg=k=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="'+mailGlyphs[k]+'"/></svg>';
const pup='<svg class="avatar" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="#29231f" stroke-width="2.5" stroke-linecap="round"><circle cx="32" cy="32" r="30" fill="#ffdc76"/><path d="M12 31Q11 13 32 13Q53 13 52 31L51 41Q49 53 32 53Q15 53 13 41Z" fill="#fff5dc"/><path d="M23 15Q6 9 6 32Q8 43 15 35ZM41 15Q58 9 58 32Q56 43 49 35Z" fill="#af6d44"/><path d="M22 29v3m20-3v3" stroke-width="4"/><path d="M28 37Q32 35 36 37Q32 44 28 37" fill="#28231f"/><path d="M26 42q3 5 6-2 3 7 6 2"/></svg>';
function mailInfo(id,m,p){
 const l=lessons[id],anon=l.linkId===22&&m===0;
 const names=[anon?'这周一定早睡':students[m].full,l.people[1]];
 const emails=[anon?'zzz@campus.example':students[m].email,l.address];
 const cc=l.linkId===24&&m!==2?['赵老师','周师兄',...Array.from({length:15},(_,i)=>'项目成员 '+(i+1)),...(m===1?['院长']:[])]:[];
 const subject=l.subjects[m],file=m===2?l.file:'';
 const rows=l[modes[m]].map(([time,who,body],i)=>{
  const multi=!i&&cc.length>0;
  return {who,body,time,from:names[who],addr:emails[who],to:names[1-who],dest:emails[1-who],cc:multi?cc:[],file:i?'':file,face:who?l.face:anon?-1:students[m].face,subject:i&&!subject.startsWith('Re:')?'Re: '+subject:subject};
 });
 return {subject,names,rows,folder:p?'收件箱':'已发送'}
}
const mailAvatar=a=>a===-1?pup:avatar(a);
function mailThread(id,m,p,tabs){
 const l=lessons[id],{subject,rows,folder,names}=mailInfo(id,m,p);
 const item=(r,i)=>{
  const cc=r.cc.length;
  const line=cc?'<span class="ml-cc">抄送 '+(m===1?'院长等 ':'')+cc+' 人</span>':'';
  return `<article class="ml-note">
  <div class="ml-head">${mailAvatar(r.face)}<div class="ml-by">
   <div class="ml-sender"><b>${r.from}</b>${r.who===p?'<small>我</small>':''}<span>&lt;${r.addr}&gt;</span></div>
   <button class="ml-to" data-mail="meta" aria-expanded="false" aria-label="查看收件人与抄送详情">发给 ${r.to}${line}${mg('down')}</button>
  </div><button class="ml-fold" aria-expanded="true" aria-label="折叠第 ${i+1} 封邮件" data-mail="fold"><time>${r.time}</time>${mg('down')}</button></div>
  <div class="ml-meta" hidden>
    <div>发件人　${r.from} &lt;${r.addr}&gt;</div><div>收件人　${r.to} &lt;${r.dest}&gt;</div>
    <div>抄　送　${cc?r.cc.join('、')+'（共 '+cc+' 人）':'无'}</div>
    <div>主　题　${r.subject}</div>
  </div>
  <div class="ml-content"><div class="ml-body">${r.body}</div>
  ${r.file?'<button class="ml-file" data-mail="file">'+mg('clip')+r.file+'<span>预览</span></button>':''}</div>
  <div class="ml-snippet" hidden>${r.body.replace(/\s+/g,' ')}</div>
  </article>`
 };
 return `<div class="casebar"><b>${mg('envelope')}校园邮箱</b><div class="switch modes" role="group" aria-label="三种应对方式">${tabs}</div></div>
 <div class="ml-app">
  <div class="ml-tools">
   <button class="ui ml-folder" data-mail="folder" title="查看${folder}">${mg(p?'inbox':'sent')}${folder}${mg('down')}</button>
   <span class="ml-account">${names[p]}</span>
   <button class="ui ml-write" data-mail="write" aria-label="以${students[m].name}的身份写邮件" title="以${students[m].name}的身份写邮件">${icon('edit')}<span>写邮件</span></button>
   <button class="ui" data-act="swap">${icon('swap')}看${l.roles[1-p]}视角</button>
  </div>
  ${sceneContext(l,m,p)}
  <div class="ml-subject"><b>${subject}</b><span>${rows.length} 封</span></div>
  ${rows.map(item).join('')}
 </div>`
}
const inboxExtras=[
 ['林可','申请表的签字页放在附件了，麻烦您查收。','10:15'],
 ['一只小熊','请问这周还开组会吗？','10:03'],
 ['周明','我是周明。读书会场地已经订好了。','09:53'],
 ['小叶','您方便时能否帮我看一下第三页的图？','09:41'],
 ['秦禾','感谢您昨天的建议，已改好图注。','09:30'],
 ['早点毕业','我想申请旁听本学期的研究方法课。','08:47']
];
function mailFolder(query=''){
 const {mode:m,pov:p}=views[current],l=lessons[current],box=mailInfo(current,m,p);
 const hunt=l.linkId===22&&p===1;
 const entries=hunt?inboxExtras.map(([name,body,time],i)=>({name,body,time,subject:'老师您好',face:i%3+1,addr:'reader'+(i+1)+'@campus.example'})):[];
 for(const k of hunt?[m]:[0,1,2]){
  const first=mailInfo(current,k,p).rows[0];
  entries.splice(hunt?5:k,0,{...first,name:p?first.from:first.to,addr:p?first.addr:first.dest,face:p?first.face:l.face,k})
 }
 openPanel(box.folder+' · '+box.names[p],'<p class="fine">'+(hunt?'搜“开题”，再切换写法，看看谁的预约信能被找到。':'同一场景的三种写法，点开一封查看往来。')+'</p>'+(hunt?'<div class="ml-variants">'+labels.map((t,i)=>'<button aria-pressed="'+(i===m)+'" data-variant="'+i+'">'+t+'</button>').join('')+'</div>':'')+'<div class="ml-search">'+mg('search')+searchInput('mlQuery','搜索发件人、收件人、主题或正文')+'</div><div id="mlList"></div>','mailbox');
 const input=$('#mlQuery'),list=$('#mlList');
 function filter(){
  const q=input.value.trim().toLowerCase();
  list.replaceChildren();
  for(const entry of entries){
   const {name,body,time,subject,k,face,addr}=entry;
   if(![name,body,subject,addr,k===undefined?'陈老师':entry.from+' '+entry.to].join(' ').toLowerCase().includes(q))continue;
   const btn=document.createElement('button');btn.className='ml-listitem';
   btn.innerHTML=mailAvatar(face)+'<span><b>'+name+'</b><span>'+subject+'</span><small>'+body.replace(/\s+/g,' ')+'</small></span><time>'+(hunt?time:labels[k])+'</time>';
   btn.onclick=()=>{
    if(k===undefined){openPanel(subject,'<p class="fine">'+name+' &lt;'+addr+'&gt;　'+time+'</p><p class="ml-other">'+body+'</p><button class="ui outline" data-mail="folder">返回收件箱</button>','othermail');return}
    panel.close();views[current].mode=k;chat();syncAddress();$('#scene').scrollIntoView({block:'start'})
   };
   list.append(btn)
  }
  if(!list.childElementCount)list.innerHTML='<p class="ml-other">没有找到邮件。'+(hunt&&m===0?'小满用了小狗头像，邮件里连“开题”两个字也没写。':'换一个关键词试试。')+'</p>';
 }
 input.value=query;input.oninput=filter;filter();
 for(const btn of panel.querySelectorAll('[data-variant]'))btn.onclick=()=>{
  const q=input.value;views[current].mode=Number(btn.dataset.variant);chat();syncAddress();mailFolder(q)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-mail]');if(!b)return;
 const a=b.dataset.mail,article=b.closest('.ml-note');
 if(a==='folder')return mailFolder();
 if(a==='write'){
  return practice.open(false)
 }
 if(a==='file')return openPanel('附件预览','<div class="front"><p class="fine">睡眠项目_选题说明.pdf　·　模拟附件　1 / 1</p><h3>睡眠与专注力研究 · 选题说明</h3><p>开题时，是否只讨论自评睡眠和自评专注力的关系？</p><p>我的建议是先聚焦自评量表。目前的问卷里没有设备记录，无法直接比较两种测量方法。</p><p>面谈希望确认研究范围，以及是否把设备测量的文献放在背景部分。</p><p class="sign">顾子言</p></div>','file');
 if(a==='meta'){
  const meta=article.querySelector('.ml-meta');meta.hidden=!meta.hidden;b.setAttribute('aria-expanded',!meta.hidden)
 }
 if(a==='fold'){
  const body=article.querySelector('.ml-content');body.hidden=!body.hidden;article.querySelector('.ml-snippet').hidden=!body.hidden;
  b.setAttribute('aria-expanded',!body.hidden);b.setAttribute('aria-label',b.getAttribute('aria-label').replace(/展开|折叠/,body.hidden?'展开':'折叠'))
 }
});

// 阅读页与分享图使用同一个思绪云标记。
const thoughtCloud='M8 20C.5 19 0 9 7 8Q9 1 15 4Q21 -1 25 6C33 7 33 18 25 19Q21 24 15 20Q12 22 8 20ZM9 24a1.8 1.8 0 1 1-3.6 0a1.8 1.8 0 1 1 3.6 0Z';
const thoughtDots=[11,16.5,22].map(x=>'M'+x+' 12a1.25 1.25 0 1 0 0 .01Z').join('');
// 对方先开口时，在前情中引用原对话首句，分隔线下从学生的第一句开始。
function sceneMessage(l,m,p,[time,who,text],receipt=''){
 const student=students[m],name=who?l.people[1]:student.name;
 return `<div class="msg${p===who?' self':''}">${avatar(who?l.face:student.face)}<div>
  <span class="who">${esc(name)}　${esc(time)}</span><div class="talk">${esc(text)}</div>
  ${receipt?'<small class="receipt">'+esc(receipt)+'</small>':''}</div></div>`
}
function sceneContext(l,m,p){
 const ctx=l.context;
 if(!ctx)return '';
 const student=students[m],mode=modes[m];
 const personal=s=>s.replaceAll('{学生}',student.name).replaceAll('{全名}',student.full);
 const rows=ctx.items.filter(row=>!row[4]||row[4]===mode);
 if(!rows.length)return '';
 const cards=rows.map(([kind,heading,text,note])=>{
  if(kind==='opening')return sceneMessage(l,m,p,l[mode][0]);
  if(kind==='student'||kind==='other')return sceneMessage(l,m,p,[heading,Number(kind==='other'),personal(text)],note);
  const glyph=kind==='file'?mg('clip'):kind==='mail'?mg('envelope'):kind==='quote'?icon('chat'):
   kind==='cat'?'<span class="catPic" aria-hidden="true">🐈</span>':
   kind==='photo'?'<span class="errorPic" aria-hidden="true">×</span>':icon('book');
  return `<div class="sceneItem" data-kind="${kind}">${glyph}<div>
    <small>${esc(personal(heading))}</small><div>${esc(personal(text))}</div>
    ${note?'<small>'+esc(personal(note))+'</small>':''}</div></div>`
 }).join('');
 const next=ctx.return||student.name+(l.part===3?'的邮件':l[mode][0][1]?'的回复':'的消息');
 return `<section class="sceneContext" aria-label="场景前情">${cards}<div class="sceneBoundary">${esc(next)}</div></section>`
}
function chat(){
 const l=lessons[current],v=views[current]??={mode:0,pov:0},p=v.pov,m=v.mode;
 const student=students[m],people=[student.name,l.people[1]];
 $('.lead').textContent=l.altLeads[m];
 const studio=$('#studio');
 if(studio.dataset.student!==undefined&&studio.dataset.student!==String(m))practice.paint();
 const lines=l[modes[m]];
 const firstStudent=lines[0][1]===1?1:0;
 const body=l.part===3?null:sceneContext(l,m,p)+lines.slice(firstStudent).map(row=>sceneMessage(l,m,p,row)).join('');
 const tabs=castTabs(m);
 const [headline,analysis]=l.result[m],next=(m+1)%3;
 $('#scene').dataset.mode=m;
 $('#scene').setAttribute('aria-label',l.part===3?'模拟邮件往来':'模拟对话');
 $('#scene').innerHTML=(l.part===3?mailThread(current,m,p,tabs):'<div class="casebar"><b>'+icon('chat')+([3,27,31,34].includes(l.linkId)?'组会现场':[15,29,32,33,39].includes(l.linkId)?'现场对话':l.part===3?'邮件往来':'聊天现场')+'</b><div class="switch modes" role="group" aria-label="三种应对方式">'+tabs+'</div></div>'+
 '<div class="chat"><div class="chatHead"><span>'+l.setting+'<span class="povText"> · '+l.roles[p]+'视角</span></span><button class="ui" data-act="swap">'+icon('swap')+'看'+l.roles[1-p]+'视角</button></div>'+
 body+'</div>')+
 '<div class="thought" role="note"><b><svg viewBox="0 0 32 28" aria-hidden="true"><path d="'+thoughtCloud+'" fill="#ffda43" stroke="currentColor" stroke-width="1.7"/><path d="'+thoughtDots+'" fill="currentColor"/></svg>'+people[p]+'的内心OS</b><p>'+l.thoughts[m][p]+'</p></div>'+
 '<div class="verdict"><b>'+headline+'</b><p>'+analysis+'</p><div class="verdictActions"><button class="ui" data-act="compare">再看'+labels[next]+icon('next')+'</button><button class="ui gen" data-act="poster">'+icon('share')+'生成分享图</button></div></div>';
}
const practice=(()=>{
 const sessions=new Map(),examples=new Set();
 const local=document.documentElement.dataset.practiceApi==='local';
 const aiOrigin='http://127.0.0.1:43871';
 const setupKey='z-guide-agent-setup-seen-v1';
 let setupSeen=false;
 try{setupSeen=localStorage.getItem(setupKey)==='1'}catch{}
 const setupPanel=`<details id="aiSetup">
  <summary>用 Agent 配置 AI 回复</summary>
  <p>${local?'本页已接入本机服务。换电脑时，可把提示词发给新电脑上的 Agent。':'把提示词发给这台电脑上的 Codex、Claude Code 等 Agent。配置完成后，点击下方「打开本机自习室」。'}</p>
  <div class="setupSteps" aria-label="配置步骤">
   <span><b>1</b>复制下方提示词</span>
   <span><b>2</b>粘贴给本地 Agent</span>
   <span><b>3</b>回本页打开自习室</span>
  </div>
  <div class="setupActions">
   <button type="button" class="ui primary" id="copySetup">${icon('copy')}复制配置提示词</button>
   <button type="button" id="showSetup" aria-controls="setupText" aria-expanded="false">查看全文</button>
  </div>
  <textarea id="setupText" aria-label="Agent 配置提示词" readonly hidden rows="6" spellcheck="false"></textarea>
  <p id="setupStatus" role="status">只复制配置说明，不含你的草稿或密钥。</p>
 </details>`;
 let aiState='sleep',aiProbed=false;
 function paintAiBadge(){
  const el=$('#aiBadge');if(!el||!local)return;
  const map={ready:['ready','本机 AI 就绪'],sleep:['sleep','发送后唤醒模型'],off:['off','未连接本机服务']};
  const [st,text]=map[aiState]||map.sleep;
  el.dataset.state=st;
  el.lastChild.textContent=text;
 }
 function probeStatus(){
  if(!local||aiProbed)return;
  aiProbed=true;
  fetch('/api/status',{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(data=>{
   aiState=data?.ready?'ready':'sleep';paintAiBadge();
  }).catch(()=>{aiState='off';paintAiBadge()});
 }
 function coachChecks(s,l){
  const text=s.draft.trim(),mail=s.mail,checks=[];
  const vague=/^(在吗|你好|您好|老师好|老师您好|收到|好的|好|嗯|嗯嗯|谢谢|麻烦了|帮我看下|看一下)[。！!？?~～\s]*$/;
  checks.push([text.length>=8&&!vague.test(text),text?'已写清具体内容（非纯客套或“在吗”）':'先写清你要说哪件事，避免只发“收到/在吗”']);
  const hasAction=/(\d|今天|明天|后天|周[一二三四五六日天]|上午|下午|晚上|明早|几点|时|分钟|小时|页|版|表|图|附件|链接|可以吗|可行吗|方便吗|如何|哪个|哪些|还是|建议|请先|先给|能否|要不要|暂定|确认|核对|修改|补充|停用|\?|？)/.test(text);
  checks.push([hasAction,'包含时间、位置、动作或可回答的问题']);
  if(mail){
   const subj=(s.meta?.subject||'').trim();
   const goodSubj=subj.length>=4&&!/^(老师您好|您好|咨询|请教|回复|邮件|Re:\s*)$/i.test(subj);
   checks.push([goodSubj,'邮件主题明确（方便老师检索）']);
   checks.push([!!(s.meta?.to||'').trim(),'已填写收件人']);
  }else{
   const cap=240;
   checks.push([text.length>0&&text.length<=120,text.length>120?'目前偏长（'+text.length+' / '+cap+'），可以再精简一点':'篇幅适中，对方一眼能读完']);
  }
  return checks;
 }
 function renderCoach(s,l){
  const box=$('#dCoach');if(!box)return;
  const tags=l.fields.map(([k])=>'<span>'+esc(k)+'</span>').join('');
  const checks=coachChecks(s,l).map(([ok,msg])=>'<li class="'+(ok?'ok':'')+'"><span class="ck" aria-hidden="true">'+(ok?'✓':'○')+'</span><span>'+esc(msg)+'</span></li>').join('');
  box.innerHTML='<div class="coachHead"><b>写作思路 · 本机自检</b><small>仅在当前页实时检查，不保存也不发送</small></div>'+
   '<div class="coachTags"><span>核心：'+esc(l.take)+'</span>'+tags+'</div>'+
   '<ul class="coachChecks">'+checks+'</ul>';
 }
 function bindSetup(input){
  const panel=$('#aiSetup'),text=$('#setupText'),toggle=$('#showSetup'),status=$('#setupStatus');
  text.value=setupPrompt;
  function rememberSetup(){
   setupSeen=true;
   try{localStorage.setItem(setupKey,'1')}catch{}
  }
  panel.ontoggle=()=>{if(panel.open&&!setupSeen)rememberSetup()};
  function introduce(){
   if(setupSeen)return;
   panel.open=true;
   rememberSetup();
   const top=input.getBoundingClientRect().top,bottom=panel.getBoundingClientRect().bottom;
   if(bottom>innerHeight&&bottom-top<innerHeight-110)panel.scrollIntoView({block:'nearest'});
  }
  input.addEventListener('focus',introduce,{once:true});
  function reveal(open){
   text.hidden=!open;
   toggle.setAttribute('aria-expanded',String(open));
   toggle.textContent=open?'收起全文':'查看全文';
  }
  toggle.onclick=()=>reveal(text.hidden);
  $('#copySetup').onclick=async()=>{
   try{
    await navigator.clipboard.writeText(setupPrompt);
   }catch{
    if(!panel.isConnected)return;
    reveal(true);text.focus();text.select();
    let copied=false;
    try{copied=document.execCommand('copy')}catch{}
    if(!copied){status.textContent='浏览器未允许自动复制。请复制上方已选中的提示词。';return}
   }
   status.textContent='已复制。请粘贴到电脑上的 Agent 对话框中。';
  };
 }
 const stamp=()=>new Date().toTimeString().slice(0,5);
 const headers={'Content-Type':'application/json','X-Guide':'practice'};
 function session(id){
  const quiz=!examples.has(id),mode=views[id]?.mode||0,student=students[mode],key=id+':'+quiz+':'+mode;
  const personal=t=>t.replace(/Xiaoman Xu|Ziyan Gu/g,['Xiaoman Xu','Nan Ye','Ziyan Gu'][mode]).replaceAll('许小满',student.full).replaceAll('小满',student.name).replaceAll('顾子言',student.full);
  if(!sessions.has(key)){
   const l=lessons[id],d=l.practice,mail=l.part===3;
   const role=quiz?d.name:l.people[1],face=quiz?d.face:l.face,room=quiz?d.room:'';
   const example=quiz?(d.sample||l.choices.find(c=>c[2]===2)[0]):mail?l.fields[1][1]:l.fields.map(f=>f[1]).join('\n');
   const envelope=mail?{to:role+' <'+(quiz?d.addr:l.address)+'>',cc:'',subject:personal(quiz?d.subject:l.fields[0][1])}:null;
   const opening=quiz?[[d.outgoing?'上封邮件':'刚才',d.outgoing?0:1,personal(d.opening),mail?{...envelope,subject:d.original||envelope.subject.replace(/^Re:\s*/, '')}:null]]:[];
   sessions.set(key,{key,id,quiz,role,face,room,mode,student,example:personal(example),mail,opening,envelope,meta:{...envelope},lines:[],draft:quiz?'':personal(example)});
  }
  return sessions.get(key)
 }
 function warm(){
  if(local)fetch('/api/warm',{method:'POST',headers,body:'{}',redirect:'error'}).catch(()=>{});
 }
 // Only pass a draft to the tab the reader just opened. No text in URLs or storage.
 function openAI(s,notice){
  const route='#practice-'+lessons[s.id].linkId+'-'+s.mode+'-'+(s.quiz?'quiz':'example');
  const draft={body:s.draft,...s.meta};
  const tab=window.open(aiOrigin+'/'+route,'_blank');
  if(!tab){notice.textContent='浏览器拦截了新窗口。请允许打开本机自习室后重试。';return}
  const timeout=setTimeout(()=>{
   window.removeEventListener('message',ready);
   notice.textContent='未连接到本机 AI 版。草稿已保留，请启动自习室后重试。'
  },8000);
  function ready(e){
   if(e.source!==tab||e.origin!==aiOrigin||e.data!=='guide-ready'+route)return;
   clearTimeout(timeout);
   window.removeEventListener('message',ready);
   tab.postMessage({type:'guide-draft',draft},aiOrigin)
  }
  window.addEventListener('message',ready)
 }
 function importDraft(s,route){
  const source=window.opener,input=$('#dInput');
  if(!local||!source||!input)return;
  window.opener=null;
  const stop=()=>window.removeEventListener('message',receive);
  function receive(e){
   if(e.source!==source||e.data?.type!=='guide-draft')return;
   stop();
   const draft=e.data.draft;
   if(!input.isConnected||!draft)return;
   const fields={body:input};
   if(s.mail)Object.assign(fields,{to:$('#mlRecipient'),cc:$('#mlCopy'),subject:$('#dSubject')});
   for(const [key,el] of Object.entries(fields)){
    if(typeof draft[key]!=='string'||draft[key].length>el.maxLength)return
   }
   for(const [key,el] of Object.entries(fields))el.value=draft[key];
   input.dispatchEvent(new Event('input'));
   input.focus({preventScroll:true})
  }
  $('#studio').addEventListener('input',stop,{once:true});
  window.addEventListener('message',receive);
  setTimeout(stop,8000);
  // The readiness signal contains only the public chapter and selected activity.
  source.postMessage('guide-ready'+route,'*')
 }
 function drawLog(s){
  const log=$('.dLog'),rows=s.opening.concat(s.lines);
  if(s.busy){
   rows.push(s.message);
   if(!s.mail)rows.push([stamp(),1,s.partial||'正在输入…'])
  }
  log.hidden=!rows.length;
  for(const [time,who,msg,meta] of rows){
   const el=document.createElement('div'),name=who?s.role:s.mail?s.student.full:'我';
   el.className=s.mail?'threadMail':'msg'+(who?'':' self');
   el.innerHTML=avatar(who?s.face:s.student.face)+'<div><span class="who"></span>'+(s.mail?'<div class="threadSubject"></div><div class="threadTo"></div>':'')+'<div class="talk"></div></div>';
   el.querySelector('.who').textContent=name+'　'+time;
   if(s.mail){
    el.querySelector('.threadSubject').textContent=(who&&time!=='刚才'?'Re: ':'')+(who?meta.subject.replace(/^Re:\s*/i,''):meta.subject);
    el.querySelector('.threadTo').textContent='收件人　'+(who?s.student.full:meta.to)+(who||!meta.cc?'':'　抄送　'+meta.cc)
   }
   el.querySelector('.talk').textContent=msg;
   if(s.busy&&!s.mail&&who===1&&!s.partial&&msg==='正在输入…')el.querySelector('.talk').classList.add('typing');
   log.append(el)
  }
  log.scrollTop=log.scrollHeight
 }
 function choose(index){
  const s=session(current);
  if(s.busy||s.lines.length||!s.quiz)return;
  const l=lessons[current],feedback=$('.feedback');
  s.choice=index;
  for(const el of document.querySelectorAll('#studio [data-act=answer]')){
   el.setAttribute('aria-pressed',String(Number(el.dataset.to)===index))
  }
  if(index===undefined){feedback.replaceChildren();return}
  const [text,reason,kind]=l.choices[index];
  feedback.innerHTML=`<div class="msg self">${avatar(s.student.face)}<div><span class="who">我的选择 · ${'ABC'[index]}</span><div class="talk">${esc(text)}</div></div></div>
   <div class="dReason"><b>${labels[kind]}</b><span>${esc(reason)}</span></div>`;
 }
 function paint(){
  const box=$('#studio');
  if(!box)return;
  const s=session(current),l=lessons[current];
  const {mail,role,quiz,room}=s,done=!!s.lines.length,locked=s.busy||done;
  const cap=mail?600:240,maxLines=mail?16:5;
  box.dataset.student=String(s.mode);
  box.className='tryout dWindow'+(mail?' ml-compose':'');
  const title=mail?'校园邮箱':room||'私聊';
  const fields=mail?`<div class="mailFields">
   <div class="ml-field">发件人<span id="draftSender">${s.student.full} &lt;${s.student.email}&gt;</span></div>
   <label class="ml-field">收件人<input id="mlRecipient" autocomplete="off" maxlength="140"></label>
   <label class="ml-field">抄送<input id="mlCopy" autocomplete="off" maxlength="240" placeholder="可选"></label>
   <label class="ml-field">主题<textarea id="dSubject" rows="1" maxlength="140" aria-label="邮件主题"></textarea></label></div>`:'';
  const choices=quiz?l.choices.map(([text],i)=>`<button type="button" class="choice" data-act="answer" data-to="${i}" aria-pressed="false"><b>${'ABC'[i]}</b><span>${esc(text)}</span></button>`).join(''):'';
  const sendLabel=mail?'模拟发送':'发送';
  const copyButton=`<button type="button" id="copy" data-act="copy" class="ui ${local?'':'primary'}">${icon('copy')}复制</button>`;
  const draft=`<div class="dWriter" role="group" aria-label="选择回应或自己写">
   ${choices}${fields}
   <div class="dEntry">
    <label for="dInput">${quiz?'D':icon('edit')}</label>
    <textarea id="dInput" aria-label="${mail?'邮件正文':'写下你的回复'}" rows="${mail?3:1}" maxlength="${cap}" placeholder="${mail?'我自己写回信…':'我自己回…'}" spellcheck="false" autocomplete="off"></textarea>
    ${local?`<button type="button" class="primary ui" id="dSend">${s.error?'重试':sendLabel}${icon('next')}</button>`:copyButton}
   </div>
   ${mail&&!quiz&&l.file?'<div class="ml-remind">'+mg('clip')+' 范例附件　'+l.file+'（仅示意）</div>':''}
   <div id="dNotice" role="status"></div>
   <div class="editTools">
    <span id="dCount"></span>
    <button type="button" id="dSample">${quiz?'带入示例':'恢复示例'}</button>
    ${local?copyButton:''}
    <button type="button" id="dPreview" aria-controls="preview" aria-expanded="false">预览</button>
    <button type="button" id="dCoachBtn" aria-controls="dCoach" aria-expanded="false">思路与自检</button>
    <button type="button" id="${quiz?'dExample':'dQuiz'}">${quiz?'改写本章示例':'返回接招'}</button>
   </div>
   <p id="preview" hidden></p>
   <div id="dCoach" class="dCoach" hidden></div>
   </div>`;
  const status=mail&&locked?`<span class="dStatus" role="status">${s.sent?icon('check')+'已发送':'发送中…'}</span>`:'';
  const badge=local&&!mail?`<span class="aiBadge" id="aiBadge" data-state="${aiState}"><i></i><span></span></span>`:local&&!locked?`<span class="aiBadge" id="aiBadge" data-state="${aiState}"><i></i><span></span></span>`:'';
  const review=done?`<details class="dReview"><summary>对照参考回法与本章要点</summary><div class="dReviewBody">
   <div class="dReviewTake">核心原则：${esc(l.take)}</div>
   <div class="dReviewSample"><small>参考回法</small><p>${esc(s.example)}</p><button type="button" id="dCopySample">复制参考句</button></div>
   <ul class="dReviewList">${l.how.map(([a,b])=>'<li><b>'+esc(a)+'</b>：'+esc(b)+'</li>').join('')}</ul>
  </div></details>`:'';
  box.innerHTML=`<div class="dTop"><h3 id="practiceTitle">${icon('quiz')}${quiz?'换你接招':'改写示例'}</h3>
    <span>${title} · ${esc(role)}</span>${badge}${status}</div>
   <div class="dHistory">
    <p class="dSetup">${esc(quiz?l.practice.setup:l.altLeads[s.mode])}</p>
    <div class="dLog" role="log" aria-label="本题往来"></div>
    ${locked?'':'<div class="feedback" role="status"></div>'}
   </div>
   ${locked?'':draft}
   ${locked?'':setupPanel}
   ${done?`<div class="dBar"><button id="dReset" class="simple">重新练习</button>${quiz?'':'<button id="dQuiz" class="simple">返回接招</button>'}<button id="dShare" data-act="dialogPoster" class="ui outline">${icon('share')}${mail?'分享邮件往来':'分享整段对话'}</button></div>${review}`:''}
   <div class="dPrivacy">${local?'本机 AI 模拟 · 单轮练习，按 ⌘/Ctrl + Enter 发送，请勿输入隐私信息。':'<button type="button" id="dLocal">打开本机自习室</button> · 带上草稿，在新标签页发送。'}</div>`;
  drawLog(s);
  paintAiBadge();
  probeStatus();
  if(done){
   if(!quiz)$('#dQuiz').onclick=()=>show(true);
   $('#dReset').onclick=()=>{sessions.delete(s.key);paint();$('#dInput').focus({preventScroll:true})};
   const cs=$('#dCopySample');
   if(cs)cs.onclick=async()=>{
    try{await navigator.clipboard.writeText(s.example);notify('已复制参考句')}catch{notify('请长按或手动选中复制')}
   };
  }
  if(locked)return;
  if(quiz)choose(s.choice);
  $('#'+(quiz?'dExample':'dQuiz')).onclick=()=>show(!quiz);
  const input=$('#dInput'),send=$('#dSend'),sample=$('#dSample'),notice=$('#dNotice');
  bindSetup(input);
  if(!local)$('#dLocal').onclick=()=>openAI(s,notice);
  const metaFields=mail?{to:$('#mlRecipient'),cc:$('#mlCopy'),subject:$('#dSubject')}:{};
  function resize(el){
   el.style.height='auto';el.style.height=(el.scrollHeight+2)+'px'
  }
  function update(){
   s.draft=input.value;
   resize(input);
   let text=s.draft.trim(),err='';
   if(mail){
    for(const [k,el] of Object.entries(metaFields))s.meta[k]=el.value.trim();
    const {to,cc,subject}=s.meta;
    resize(metaFields.subject);
    if(!to||!subject||subject.length>140||subject.includes('\n'))err='请填写收件人和单行主题。';
    text=text&&'收件人：'+to+'\n'+(cc?'抄送：'+cc+'\n':'')+'主题：'+subject+'\n\n'+text
   }
   if(s.draft.split('\n').length>maxLines||s.draft.length>cap)err='每次最多写 '+cap+' 个字符、'+maxLines+' 行。';
   if(/<\||\|>/.test(text))err='请去掉模型控制标记。';
   $('#preview').textContent=text||'写好后，在这里预览。';
   $('#copy').disabled=!text||!!err;
   $('#dCount').textContent=s.draft.length+' / '+cap;
   notice.textContent=err||s.error||'';
   if(send)send.disabled=!text||!!err;
   if(!$('#dCoach').hidden)renderCoach(s,l);
  }
  function edit(){
   if(s.choice!==undefined)choose(undefined);
   s.error='';if(send)send.firstChild.textContent=sendLabel;update()
  }
  $('#dPreview').onclick=()=>{
   const preview=$('#preview');
   preview.hidden=!preview.hidden;
   $('#dPreview').setAttribute('aria-expanded',String(!preview.hidden));
  };
  $('#dCoachBtn').onclick=()=>{
   const coach=$('#dCoach');
   coach.hidden=!coach.hidden;
   $('#dCoachBtn').setAttribute('aria-expanded',String(!coach.hidden));
   if(!coach.hidden)renderCoach(s,l);
  };
  input.addEventListener('focus',warm,{once:true});
  for(const [k,el] of Object.entries(metaFields)){el.value=s.meta[k];el.disabled=!!s.busy;el.oninput=edit}
  input.value=s.draft;input.disabled=sample.disabled=!!s.busy;input.oninput=edit;

  sample.onclick=()=>{
   if(input.value.trim()&&input.value!==s.example&&sample.textContent!=='确认替换'){
    const old=sample.textContent;sample.textContent='确认替换';setTimeout(()=>sample.textContent=old,3500);return
   }
   input.value=s.example;sample.textContent='恢复示例';
   for(const [k,el] of Object.entries(metaFields))el.value=s.envelope[k];
   edit();input.focus({preventScroll:true})
  };
  update();
  if(send){
   send.onclick=()=>{if(!send.disabled)request(s)};
   input.onkeydown=e=>{if(!e.isComposing&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();send.click()}}
  }
 }
 async function request(s){
  if(s.busy||!s.draft.trim()||s.lines.length)return;
  const visible=()=>current===s.id&&session(current)===s;
  const message=[stamp(),0,s.draft.trim(),{...s.meta}];
  const turns=[s.mail?{...s.meta,body:message[2]}:message[2]];
  s.choice=undefined;s.busy=true;s.error='';s.message=message;s.partial='';s.sent=false;paint();
  $('.dLog').lastElementChild.scrollIntoView({block:'nearest'});
  const started=performance.now();
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),155000);
  try{
   const res=await fetch('/api/teacher',{method:'POST',redirect:'error',signal:ac.signal,headers,body:JSON.stringify({id:lessons[s.id].linkId-1,student:s.mode,mode:s.quiz?'quiz':'example',turns,stream:true})});
   let value;
   if(res.headers.get('Content-Type')?.includes('ndjson')){
    const reader=res.body.getReader(),decoder=new TextDecoder();
    let buf='';
    for(;;){
     const {done,value:chunk}=await reader.read();if(done)break;
     buf+=decoder.decode(chunk,{stream:true});
     const parts=buf.split('\n');buf=parts.pop();
     for(const line of parts){
      value=JSON.parse(line);
      if(value.sent&&s.mail){
       // Allow a quick local acknowledgement to remain legible before switching states.
       const delay=450-(performance.now()-started);
       if(delay>0)await new Promise(resolve=>setTimeout(resolve,delay));
       s.sent=true;
       if(visible())paint()
      }
      if(value.partial&&!s.mail){
       s.partial=value.partial;
       if(visible()){
        const log=$('.dLog');log.lastElementChild.querySelector('.talk').textContent=s.partial;log.scrollTop=log.scrollHeight
       }
      }
     }
    }
   }else value=await res.json();
   if(res.ok&&typeof value?.reply==='string'&&value.reply.trim()){
    s.lines.push(message,[stamp(),1,value.reply.trim(),message[3]]);s.draft='';
    s.sent=true;aiState='ready';
   }else s.error=value?.error||'回复中断，草稿已保留，请重试。'
  }catch(e){s.error=ac.signal.aborted?'等待超时，草稿已保留，请重试。':'无法连接本机自习室，请检查服务后重试。'}
  finally{
   clearTimeout(timer);s.busy=false;
   if(visible()){
    const rect=$('.dWindow').getBoundingClientRect();
    paint();
    if(rect.top<innerHeight&&rect.bottom>90){
     const target=s.error?$('#dNotice'):$('.dLog').lastElementChild;
     target.scrollIntoView({block:'nearest'})
    }
   }
  }
 }
 function show(quiz=true){
  if(quiz)examples.delete(current);else examples.add(current);
  paint();
  $('#studio').scrollIntoView({block:'start'});$('#dInput')?.focus({preventScroll:true})
 }
 function anchor(){
  const route=location.hash;
  const m=route.match(/^#(practice|quiz)-(\d+)(?:-([012])-(quiz|example))?$/);if(!m)return;
  const id=byLink.get(Number(m[2]));if(!lessons[id])return;
  if($('#sharePanel')?.open)$('#sharePanel').close();
  const open=m[1]==='practice';
  if(m[3])views[id]={mode:Number(m[3]),pov:0};
  if(open&&m[4]==='example')examples.add(id);else examples.delete(id);
  go(id);
  history.replaceState(null,'','#'+m[1]+'-'+lessons[id].linkId);
  if(open&&m[3])importDraft(session(id),route);
  $('#studio').scrollIntoView({behavior:'instant',block:'start'})
 }
 function snapshot(){
  const s=session(current);
  return Object.assign(s.opening.concat(s.lines),{activity:s.quiz?'quiz':'example',role:s.role,face:s.face,student:s.student,question:s.quiz?lessons[current].practice.setup:lessons[current].altLeads[s.mode]})
 }
 return {paint,open:show,choose,snapshot,anchor};
})();

function render(){
 if(current===FRONT){
  $('#chapter').style.setProperty('--accent','var(--yellow)');
  $('#chapter').innerHTML='<div class="mobile"><button class="ui" data-act="toc">'+icon('book')+'全书目录 ﹀</button><span id="readcount"></span></div>'+
   '<div class="sectionTitle"><span class="bigNumber">'+n(FRONT)+'</span><h2>写在前面</h2></div>'+
   foreword.replace('{{CAST}}',castIntro())+
   '<div class="row end"><button class="ui simple" data-act="home">'+icon('prev')+'封面</button><button class="primary ui" data-act="jump" data-to="0">从第一章开始'+icon('next')+'</button></div>';
  return updateNav()
 }
 const l=lessons[current],last=current===count-1,part=l.part;
 $('#chapter').style.setProperty('--accent',l.color);
 $('#chapter').innerHTML='<div class="mobile"><button class="ui" data-act="toc">'+icon('book')+'' +partName(part)+' · '+l.tag+' ﹀</button><span id="readcount"></span></div>'+
 '<div class="sectionTitle"><span class="bigNumber">'+n(current)+'</span><h2>'+l.title+'</h2><div class="titleBtns"><button class="iconbtn" id="markRead" data-act="toggleRead" aria-pressed="false" title="标记本章已读" aria-label="标记本章已读">'+icon('check')+'</button><button class="iconbtn" id="fav" data-act="save">'+icon('bookmark')+'</button></div></div><p class="lead">'+l.lead+'</p><section class="scene" id="scene" aria-label="模拟对话" aria-live="polite"></section>'+
 '<h3>'+l.take+'</h3><p>'+l.body+'</p><ul class="tips">'+l.how.map(([a,b],i)=>'<li><span class="tipNo">'+(i+1)+'</span><div><b>'+a+'</b><p>'+b+'</p></div></li>').join('')+'</ul>'+
 (part===3?mailRows(current):'')+
 '<section id="studio" class="tryout" aria-labelledby="practiceTitle"></section>'+
 '<details><summary>本章取材与说明</summary><p>人物、对话与内心独白均为原创模拟，方便从两边理解同一件事。'+(l.source?'延伸阅读　<a href="'+l.source[1]+'" target="_blank" rel="noopener noreferrer">'+l.source[0]+' ↗</a>。'+l.source[2]+'</p>':'研究项目及数据均为虚构。</p>'+reference(part))+'</details>'+
 (byPart[part].at(-1)===current?'<div class="bookend">'+partArt(part)+'<div><p class="fine">'+partName(part)+' · 留一句给自己</p><b>'+notes[part]+'</b></div></div>':'')+
 '<div class="row end"><button class="ui simple" data-act="prev">'+icon('prev')+(current?'上一章':'写在前面')+'</button><button data-act="next" class="ui primary">'+(last?'读完本章 · 后记':'读完本章 · 下一章')+icon(last?'check':'next')+'</button></div>';
 updateNav();chat();practice.paint()
}
function switcher(label,key,values){return '<div class="row setting"><b>'+label+'</b><div class="switch">'+values.map(([value,title])=>'<button data-act="pref" data-key="'+key+'" data-value="'+value+'" aria-pressed="'+(state[key]===value)+'">'+title+'</button>').join('')+'</div></div>'}
function popup(name){
 let title='',content='';
 if(name==='toc'||name==='search')return showIndex(name);
 if(name==='tools'){title='实用工具箱';content=toolsView()}
 if(name==='refs'){title='延伸阅读';content=refs()}
 if(name==='favorites'){title='我的收藏';content=state.saved.length?menu(state.saved):'<div class="empty">'+icon('bookmark')+'点章节标题旁的书签，把想再读的章节留在这里。</div>'}
 if(name==='settings'){title='阅读设置';content=switcher('正文字号','size',[[16,'小'],[0,'默认'],[20,'大'],[22,'特大']])+switcher('页面底色','theme',[['paper','暖纸'],['white','纯白'],['dark','墨夜']])+'<p class="fine">'+(disk?'阅读进度、收藏和偏好保存在当前浏览器中。':'当前浏览器限制本地存储，进度仅在本次阅读期间有效。')+'改写的消息不会存入浏览器。<br>可用 ← / → 翻章，1–3 换人，V 换视角，T 开目录，/ 搜索。</p>'}
 if(name==='done'){
  title=state.read.length===count?'全书读完啦！':'后记';
  const missing=allIDs.filter(x=>!state.read.includes(x));
  content=afterword+progress()+'<div class="toolJump">'+(missing.length?'<button data-act="jump" data-to="'+missing[0]+'">接着读第 '+n(missing[0])+' 章</button>':'')+'<button data-act="favorites">我的收藏</button><button data-act="tools">工具箱</button><button data-act="home">返回封面 ↑</button></div>'
 }
 openPanel(title,content,name);if(name==='tools')toolItems()
}
function syncAddress(){
 if(current===FRONT){try{history.replaceState(null,'','#front')}catch{}return}
 const v=views[current];if(!v)return;
 try{history.replaceState(null,'',sceneHash(current,v.mode,v.pov))}catch{}
}
function go(i){
 if(i<FRONT||i>=count)return;
 if(panel.open)panel.close();
 current=i;
 if(i!==FRONT){state.last=i;state.started=true;remember()}
 render();$('#chapter').focus({preventScroll:true});
 $('#book').scrollIntoView({behavior:'instant',block:'start'});syncAddress()
}
async function copy(){
 const text=$('#preview').textContent;
 const preview=$('#preview');
 try{await navigator.clipboard.writeText(text);notify('已复制，请核对后再发送')}catch{
 preview.hidden=false;$('#dPreview').setAttribute('aria-expanded','true');const s=getSelection(),r=document.createRange();r.selectNodeContents($('#preview'));s.removeAllRanges();s.addRange(r);let ok=false;try{ok=document.execCommand('copy')}catch{}
 if(ok)s.removeAllRanges();notify(ok?'已复制，请核对后再发送':'已选中消息，请手动复制')
 }}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const {act,key,value,to}=b.dataset;
 if(act==='tooltab'){toolTab=Number(to);return popup('tools')}
 if(act==='letter'){toolTab=2;return viewExample(Number(to))}
 if(act==='openExample')return viewExample(Number(to))
 if(act==='restoreExample'){const x=books[toolTab][Number(to)];if($('#sampleTitle'))fillMailExample(x);else $('#sample').value=x.text;$('#exampleNote').textContent='已恢复示例。';return}
 if(act==='copyExample')return copyExample();
 if(act==='clearList')return toolItems();
 if(act==='backTools')return popup('tools');
 if(['toc','search','settings','favorites','refs','done','tools'].includes(act))return popup(act);
 if(act==='close')return panel.close();
 if(act==='front')return go(FRONT);
 if(act==='home'){panel.close();location.hash='top';return window.scrollTo({top:0})}
 if(act==='pref'){state[key]=key==='size'?Number(value):value;remember();prefs();b.parentElement.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));return}
 if(act==='start'&&!canResume())return go(FRONT);
 if(act==='start'||act==='chaos'){views[state.last]={mode:act==='chaos'?1:0,pov:0};return go(state.last)}
 if(act==='jump')return go(Number(to));
 if(act==='prev')return go(current-1);
 if(act==='next'){if(!state.read.includes(current))state.read.push(current);remember();updateNav();return current===count-1?popup('done'):go(current+1)}
 if(act==='save'){let existing=state.saved.includes(current);state.saved=existing?state.saved.filter(i=>i!==current):[...state.saved,current];remember();updateNav();notify(existing?'已取消收藏':'已收藏第 '+n(current)+' 章');return}
 if(act==='toggleRead'){let existing=state.read.includes(current);state.read=existing?state.read.filter(i=>i!==current):[...state.read,current];remember();updateNav();notify(existing?'已取消已读标记':'已标为已读');return}
 if([...modes,'swap','compare'].includes(act)){
   const v=views[current];
   if(act==='swap')v.pov^=1;
   else v.mode=act==='compare'?(v.mode+1)%3:modes.indexOf(act);
   chat();syncAddress();
   const target=act==='swap'?'swap':modes[v.mode];
   document.querySelector('[data-act="'+target+'"]').focus({preventScroll:true});
   if(act==='compare')$('#scene').scrollIntoView({block:'start'});
   return
 }
 if(act==='answer')return practice.choose(Number(to));
 if(act==='copy')return copy();

});
panel.addEventListener('click',e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}});
document.addEventListener('keydown',e=>{
 if(panel.open||$('#sharePanel').open||e.target.matches('textarea,input')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='/'){e.preventDefault();popup('search');return}
 if(e.key==='t'||e.key==='T'){e.preventDefault();popup('toc');return}
 if(e.key==='ArrowRight')return go(current+1);
 if(e.key==='ArrowLeft')return go(current-1);
 if(current!==FRONT&&['1','2','3'].includes(e.key)){
  const v=views[current]??={mode:0,pov:0};
  v.mode=Number(e.key)-1;chat();syncAddress();notify('已切换为'+labels[v.mode]);return;
 }
 if(current!==FRONT&&(e.key==='v'||e.key==='V')){
  const v=views[current]??={mode:0,pov:0};
  v.pov^=1;chat();syncAddress();notify('已切换为'+lessons[current].roles[v.pov]+'视角');return;
 }
});
window.addEventListener('scroll',syncBackTop,{passive:true});
$('#backTop')?.addEventListener('click',()=>$('#book').scrollIntoView({behavior:'smooth',block:'start'}));
prefs();remember();render();
