'use strict';
const routeData={tech:{title:'把实现能力，补成产品判断。',body:'选一个亲自完成的技术项目，补上用户原来的做法、你比较过的方案和不做的理由。让代码出现在解释约束的地方。',output:'今天交付：一页取舍说明 + 一条可核实的项目表述。'},business:{title:'把分析结论，落到可执行方案。',body:'从一个具体用户任务开始，补齐关键流程、字段与错误状态。用小数据样例计算指标，再说明如何验证。',output:'今天交付：一条完整任务原型 + 指标分子与分母。'},experienced:{title:'把参与经历，讲清自己的贡献。',body:'从真实项目选一个重要决定，写清你拥有的权限、原始依据、协作者和最终结果。保留保密边界与归因限制。',output:'今天交付：一页贡献证据 + 一个可承受追问的案例。'}};
document.querySelectorAll('[data-route]').forEach(button=>button.addEventListener('click',()=>{const data=routeData[button.dataset.route];document.querySelectorAll('[data-route]').forEach(x=>x.setAttribute('aria-selected',String(x===button)));const box=document.getElementById('route-answer');box.querySelector('h3').textContent=data.title;box.querySelector('.route-body').textContent=data.body;box.querySelector('.route-output').textContent=data.output;}));
const search=document.getElementById('chapter-search');if(search)search.addEventListener('input',()=>{const term=search.value.trim().toLowerCase();let visible=0;document.querySelectorAll('.chapter-card').forEach(card=>{const match=!term||card.dataset.search.toLowerCase().includes(term);card.hidden=!match;if(match)visible++;});document.getElementById('search-count').textContent=visible?'找到 '+visible+' 个章节':'没有匹配章节。试试“毕业”“研究”“AI”或“面试”。';});
document.querySelectorAll('[data-copy-wechat]').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('AIPMAndy');button.textContent='已复制';}catch(e){button.textContent='微信：AIPMAndy';}}));

// Reading companion
// Bilingual reading guide. Keep the original article, citations and downloads intact.
(() => {
  'use strict';
  const $ = (sel, scope=document) => scope.querySelector(sel);
  const all = (sel, scope=document) => Array.from(scope.querySelectorAll(sel));
  const main = $('main');
  if (!main || $('.front') || $('.reading-tools')) return;
  const records = {
  "00-start-here": [
    "One application, one chain of evidence",
    "Select one real posting and match a requirement to your own work. Save the artifact, decision and evidence you would use in an interview.",
    "01-role-evidence.html",
    "Review role requirements"
  ],
  "01-role-evidence": [
    "What product teams ask for",
    "Choose two listings. Compare who the user is, which decisions you would own and how success is measured.",
    "../sources-workbench.html",
    "Inspect the source records"
  ],
  "02-route-and-gap": [
    "Match your background to a role",
    "Start with a decision you made in a course, job or personal project. Explain the user problem, two options you considered and how you checked the result. Label simulated work clearly.",
    "03-user-research.html",
    "Define the user problem"
  ],
  "03-user-research": [
    "Talk to users",
    "Turn one assumption into an open question. Record observations separately from your interpretation, and note what would change your mind.",
    "",
    ""
  ],
  "04-product-judgment": [
    "Compare solutions",
    "Outline two credible choices and the cost of each. Explain what you would test first and what evidence would make you switch.",
    "",
    ""
  ],
  "05-regions": [
    "Check the market",
    "Compare two current postings for the same role. Record the location, intake dates, required documents and unanswered questions.",
    "",
    ""
  ],
  "06-end-to-end-case": [
    "OfferTrail case study",
    "Try a fictional application with an ambiguous deadline. Decide what can be verified and leave uncertain fields open. Compare your choices with the documented trade-offs.",
    "../prototype.html",
    "Try OfferTrail"
  ],
  "07-application-materials": [
    "CV and portfolio",
    "Write one concrete claim and attach one artifact that helps the reader verify it. Use the same evidence in both languages.",
    "../resources.html",
    "Find the CV templates"
  ],
  "08-ai-product-lab": [
    "Test an AI product idea",
    "Choose one user task and define a baseline. Write examples for routine inputs, ambiguous requests and failures. Compare accuracy, time and cost, then specify when a person should take over.",
    "../resources.html",
    "Choose a worksheet"
  ],
  "09-interview-lab": [
    "Practise the interview",
    "Present the problem in one sentence. Defend your choice against a reasonable alternative and explain what the evidence cannot establish.",
    "",
    ""
  ],
  "10-application-operations": [
    "Track your applications",
    "Record the version sent, date, receipt and next follow-up. Check that the start date fits your actual availability.",
    "",
    ""
  ],
  "11-action-plan": [
    "Plan the next week",
    "Choose a listing and one missing piece of evidence. Set a deadline to create it, then ask someone to review the result.",
    "",
    ""
  ],
  "12-sources": [
    "Sources and limitations",
    "Trace each requirement back to a dated source. Treat past job descriptions as examples and check current listings separately.",
    "../sources-workbench.html",
    "Open the source review"
  ],
  "prototype": [
    "Review a fictional application",
    "Pick a case. Check the deadline and time zone, identify missing documents and leave uncertain details open. The example sends no applications. Reset restores the sample records.",
    "chapters/06-end-to-end-case.html",
    "Read the case study"
  ],
  "templates-resume-en": [
    "English CV worksheet",
    "For each bullet, state what you personally did, the scale of the task and the evidence behind the outcome. Replace all sample information with your own verified facts.",
    "",
    ""
  ],
  "resources": [
    "Examples and editable files",
    "Read the completed OfferTrail example, then make your own copy of a worksheet. Most files use Chinese. The English CV example is marked separately.",
    "read/templates-resume-en.html",
    "Open the English CV template"
  ],
  "sources-workbench": [
    "Check the evidence",
    "Choose a source type and search for an employer such as Bosch. Each entry is a dated snapshot. Export the filtered records as a Chinese TXT checklist.",
    "chapters/01-role-evidence.html",
    "Return to the role guide"
  ]
};
  const labels = {
  "跳到正文": "Skip to content",
  "跳转到正文": "Skip to content",
  "主导航": "Navigation",
  "主要导航": "Navigation",
  "菜单": "Menu",
  "目录": "Menu",
  "首页": "Home",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "搜索": "Search",
  "清空筛选": "Clear filters",
  "全部类型": "All types",
  "核验来源": "Sources",
  "验证记录": "Verification notes",
  "复制微信号": "Copy WeChat ID",
  "微信 AIPMAndy": "WeChat AIPMAndy",
  "可编辑模板": "Editable templates",
  "下载 PDF ↗": "PDF ↗",
  "下载 PDF ↓": "PDF ↓",
  "下载": "Download",
  "打开章节导航": "Browse chapters",
  "章节导航": "Chapters",
  "阅读目录": "Contents",
  "复制": "Copy",
  "上一步": "Previous",
  "下一步": "Next",
  "标记已读": "Mark as read",
  "已读 · 取消标记": "Mark as unread",
  "已读": "Read",
  "下载可编辑源文件": "Download editable source",
  "搜索关键词": "Search terms",
  "示例": "Example",
  "产品求职攻略首页": "Product careers home",
  "留学生产品求职": "Product careers",
  "完整攻略": "Chapters",
  "体验原型": "Prototype",
  "模板": "Templates",
  "章节目录与当前阅读": "Browse chapters",
  "FIELD GUIDE / 完整目录": "FIELD GUIDE / CHAPTERS",
  "完整样例与模板": "Examples and templates",
  "下载完整素材包": "Download the full kit",
  "样例阅读顺序": "Example reading order",
  "岗位 JD 样本": "Job descriptions",
  "项目 / 岗位族说明": "Programs and role families",
  "面试流程参考": "Interviews",
  "技术方法参考": "Methods",
  "下载当前核验清单 TXT": "Export Chinese checklist · TXT",
  "例如：Amazon、AI、德国、APM": "Try Amazon, AI or APM",
  "返回攻略": "Back to the guide",
  "跳到核对表": "Skip to checklist",
  "教学模拟 · 不发送申请": "Practice only · no submission",
  "重置演示": "Reset demo",
  "提交前，再核对一次。": "One more check before you apply.",
  "搜索机构、岗位、地区、核验要点": "Employer, role, location or topic",
  "来源类型": "Source type"
};
  const siteKey = 'chinese-international-student-product-jobs';
  const file = location.pathname.split('/').pop().replace(/\.html$/, '');
  const note = records[file];
  const back = $('header a[href*="index.html"]');
  const base = back ? back.getAttribute('href').split('#')[0] : 'index.html';
  const target = '#chapters';
  const languageKey = siteKey + ':locale';
  const shared = new URLSearchParams(location.search).get('lang');
  let preference;
  try { preference = sessionStorage.getItem(languageKey+':visit') || localStorage.getItem(languageKey); } catch {}
  let english = (['en','zh'].includes(shared) ? shared : preference || (/^zh/i.test(navigator.language)?'zh':'en')) === 'en';
  function node(tag, cls, text) {
    const e=document.createElement(tag);
    if (cls) e.className=cls;
    if (text) e.textContent=text;
    return e;
  }
  const words=[], attrs=[];
  // The brand name, byline and filter text already supply the visible control names.
  for(const el of all('header a.brand[aria-label],header a.wordmark[aria-label],button#filter-reset[aria-label]')){
    if (el.textContent.trim()) el.removeAttribute('aria-label');
  }
  const edit = (n, text) => { if (n && text && n.data.trim()!==text) words.push([n,n.data,n.data.replace(n.data.trim(),()=>text)]); };
  const translated = new Map();
  const save = (n,text) => {if (n) translated.set(n,text);};
  const firstText = el => el && Array.from(el.childNodes).find(n=>n.nodeType===3 && n.data.trim());
  function collect(scope) {
    const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n=walk.currentNode, label=n.data.trim();
      if(!label || n.parentElement.closest('script,style,code,pre,.reading-tools,[data-source-text]'))continue;
      if(n.parentElement.closest('article.prose,.reading-main .prose,article.article,article.reader') &&
         !n.parentElement.closest('nav,summary,.page-tools,.mobile-contents,.mobile-chapters,.chapter-nav,.page-links,.reader-next,button,label,select,.audit-controls'))continue;
      if(Object.hasOwn(labels,label)) save(n,labels[label]);
    }
  }
  collect(document.body);
  for(const el of all('[placeholder],[aria-label],button[title],a[title]')){
    for (const key of ['aria-label','placeholder','title']) {
      const zh=el.getAttribute(key);
      if (zh && Object.hasOwn(labels,zh)) attrs.push([el,key,zh,labels[zh]]);
    }
  }
  const chapterLinks = 'aside a,.mobile-chapters a,.mobile-contents a,.chapter-nav a,.chapter-list a,.pager a,.page-links a,.chapter-pagination a,.reader-next a';
  for (const link of all(chapterLinks)){
    if(!link.hasAttribute('href') || link.origin!==location.origin)continue;
    const slug=link.pathname.split('/').pop().replace(/\.html$/, '');
    const title=records[slug]?.[0];
    if(!title)continue;
    const n=firstText($('strong',link)||link);
    if(!n)continue;
    const num=n.data.trim().match(/^\d{2}/)?.[0];
    const marker=n.data.includes('←')?'← ':'';
    save(n,marker+(num?num+' · ':'')+title+(n.data.includes('→')?' →':''));
  }
  const extra = [];
  function summary(title,action,href,cta) {
    const card=node('section','reading-task');
    card.lang='en';
    card.append(node('div','reading-title',title), node('p','',action));
    if(href && cta){
      const next=node('a','reading-next',cta+' →');
      next.setAttribute('href',href);card.append(next);
    }
    return card;
  }
  const home = node('a','reading-home');
  home.setAttribute('href',base+target);
  const tools=node('div','reading-tools');
  const bar=node('div','reading-bar');
  const language=node('button','reading-switch');
  language.type='button';
  bar.append(home,language);
  const source=node('span','reading-source','Chinese source material follows. English files are marked separately.');
  source.lang='en';
  const intro=note && !file.startsWith('stage-') && summary(...note);
  tools.append(bar);
  if(intro)tools.append(intro);
  tools.append(source);
  const parent=main;
  parent.prepend(tools);
  for (const article of all('article.prose,.reading-main .prose,.article,#reading,.prose .content')) article.lang='zh-CN';

  for(const block of all('.table-wrap')){
    if(!block.querySelector('table'))continue;
    block.tabIndex=0;
    block.setAttribute('role','region');
    const title=block.previousElementSibling;
    if(title?.matches('h2[id],h3[id],h4[id]'))block.setAttribute('aria-labelledby',title.id);
    else extra.push(on=>block.setAttribute('aria-label',on?'Table · use the arrow keys to scroll':'表格，可用方向键水平滚动'));
  }
  for(const [n,text] of translated)edit(n,text);
  const show=()=>{
    tools.lang=english?'en':'zh-CN';
    home.textContent=english?'← All chapters':'← 返回章节目录';
    language.lang=english?'zh-CN':'en';
    language.textContent=english?'中文':'EN · English';
    source.hidden=!english || !source.textContent;
    if(intro)intro.hidden=!english;
    for(const [n,zh,en] of words) {
      n.data=english?en:zh;
    }
    for(const [el,key,zh,en] of attrs)el.setAttribute(key,english?en:zh);
    for(const part of extra)part(english);
    for(const el of all('header,aside,nav,.mobile-chapters,.mobile-contents,.step,.page-heading,.page-head,.chapter-list,.reading-top,.reading-tools,.mobile-cta,.reader-next,.reading-banner,form:not([method="dialog"])'))el.lang=english?'en':'zh-CN';
    for(const el of all('a[download],a[href$=".pdf"],a[href$=".zip"],a[href$=".xlsx"],a[href$=".csv"],a[href$=".md"]')){
      if(!el.href || el.origin!==location.origin || el.classList.contains('reading-next') || el.closest('header') && el.textContent.includes('PDF') && !el.hasAttribute('download')) continue;
      const hint=$('.file-language',el);
      if(hint){hint.hidden=!english;continue;}
      const ext=el.pathname.toLowerCase();
      if(!/\.(pdf|zip|xlsx|csv|md)$/.test(ext)) continue;
      const info=node('span','file-language', /resume-en\.md/.test(ext)?'English':/source|src\.zip/.test(ext)?'Code + Chinese docs':/\.zip/.test(ext)?'Includes Chinese files':'Chinese');
      info.lang='en';info.hidden=!english;
      el.append(info);
    }
  };
  language.addEventListener('click',()=>{
    english=!english;
    try {
      localStorage.setItem(languageKey, english?'en':'zh');
      sessionStorage.setItem(languageKey+':visit',english?'en':'zh');
    } catch {}
    if(shared){
      const url=new URL(location.href);url.searchParams.delete('lang');history.replaceState(history.state,'',url);
    }
    show();
  });
  show();
})();
