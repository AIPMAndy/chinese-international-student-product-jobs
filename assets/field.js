(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const bar = $('#deskbar'), drawer = $('.drawer'), nav = $('#deskbar nav');
  const locale = $('[data-locale]'), key = 'chinese-international-student-product-jobs:locale';
  const params = new URLSearchParams(location.search);
  let pref;
  try { pref = sessionStorage.getItem(key+':visit') || localStorage.getItem(key); } catch {}
  let en = (['zh','en'].includes(params.get('lang')) ? params.get('lang') :
    pref || (/^zh/i.test(navigator.language) ? 'zh' : 'en')) === 'en';
  const t = (zh,english) => en ? english : zh;
  const lexicon = {
  "跳到主要内容": "Skip to content",
  "主导航": "Navigation",
  "菜单": "Menu",
  "岗位方向": "Role",
  "产品经理 / APM": "Product manager / APM",
  "AI 产品经理": "AI product manager",
  "目标市场": "Market",
  "请选择地区": "Choose a market",
  "中国内地 / 回国求职": "Mainland China",
  "美国": "United States",
  "英国": "United Kingdom",
  "加拿大": "Canada",
  "澳大利亚": "Australia",
  "新加坡": "Singapore",
  "中国香港": "Hong Kong",
  "其他覆盖市场": "Other markets",
  "示例路径": "Sample plan",
  "技术背景 → 产品经理": "Technical → Product manager",
  "从你已经完成的技术项目中，抽出真实用户问题，补齐当时比较过的方案和取舍，而不是只展示代码。": "Turn an engineering project into a story about users and trade-offs.",
  "选一份真实 JD，检查毕业时间与资格": "Check a real listing and its requirements",
  "选一个已有技术项目，写清用户与取舍": "Describe your users and choices",
  "把过程整理为可追问的产品案例": "Build a case you can defend",
  "进入背景与能力诊断": "Review skill gaps",
  "下载我的求职行动清单（TXT） ↓": "Download my action plan (TXT) ↓",
  "仅在本机生成，不上传所选背景或地区；清单是教学建议，不代表岗位资格或工作许可结论。": "Generated locally. Verify eligibility with official sources.",
  "四个阶段，一条完整证据链。": "Four steps to a portfolio.",
  "每一步有输入、有动作、有交付物。做不出结果时，也有明确的下一步。": "Each step has an action, a deliverable and a way to check your work.",
  "看懂岗位": "Understand the role",
  "从真实招聘要求区分职责、资格与优先能力。": "Identify responsibilities, requirements and priorities in the listing.",
  "岗位拆解表 + 能力差距表": "Role breakdown + skills matrix",
  "找到真问题": "Find a user problem",
  "厘清用户任务、原始证据、反例与不确定性。": "Separate observation, exceptions and assumptions.",
  "用户研究记录 + 问题定义": "Research notes + problem statement",
  "做出取舍": "Compare options",
  "比较多个方案，交付关键原型、指标与验证计划。": "Explain your choice with a prototype, metrics and a test plan.",
  "产品案例 + 原型 + 指标树": "Case study + prototype + metrics",
  "讲清贡献": "Explain your contribution",
  "把项目转成中英文简历、作品集和面试故事。": "Build a bilingual CV, portfolio and interview story.",
  "申请材料 + 模拟面试复盘": "Application materials + interview review",
  "不同的产品岗位，证据不一样。": "Match the evidence to the role.",
  "岗位名称只是入口。专业边界由具体 JD 决定，不能用一套模板投所有岗位。": "Read each listing to decide what belongs in the application.",
  "重点证明：用户理解、优先级判断、跨团队推进、指标意识。": "Show how you understand users, prioritize, collaborate and measure results.",
  "查看真实岗位要求": "Read job requirements",
  "增加证明：能力边界、质量评测、人工接管、成本与风险判断。": "Include model limits, evaluation, escalation, cost and risk.",
  "进入 AI 产品专项训练": "Open AI product lab",
  "算法、模型工程属于 AI 技术求职范畴；商业分析与经营分析通常归商科岗位。交叉职位按实际工作内容判断。": "For algorithms and ML engineering see AI careers. Business analysis is covered in the business guide.",
  "地区不同，申请规则就不同。": "Check each market.",
  "招聘窗口、毕业生项目、工作资格和材料习惯必须逐地区核对，不能把“海外求职”当成一个市场。": "Confirm deadlines, graduate programs, work eligibility and documents for each location.",
  "选择地区": "Choose a region",
  "回国求职": "Return to China",
  "其他地区": "Other markets",
  "英国 · United Kingdom": "United Kingdom",
  "先核实岗位属于 internship、graduate scheme 还是 experienced hire；对照毕业时间窗口、雇主岗位资格和当前适用的工作许可要求。": "Check the hiring route, graduation window and official work requirements.",
  "官方招聘入口": "Employer portal",
  "毕业生项目周期": "Graduate cycle",
  "工作资格核验": "Work eligibility",
  "查看地区申请操作指南": "Read the regional guide",
  "教学导航，不提供签证或法律结论。请以政府、学校和雇主当前官方说明为准。": "Use current government, university and employer sources. This guide cannot determine your legal status.",
  "不要只放一个漂亮原型。": "A prototype is a start.",
  "把判断过程展示出来。": "Show how you decided.",
  "贯穿教学模拟": "Simulated case",
  "：一个留学生申请截止时间与材料核对工具。从六条原始材料开始，经过用户研究、方案比较、原型、指标，再变成中英文简历和面试讲解。": " — a deadline and document tracker for international students. Follow six input records through product decisions and testing.",
  "真实问题格式与证据边界": "User evidence and its limits",
  "方案取舍与关键失败状态": "Trade-offs and failure states",
  "作品集、简历、面试的一致叙事": "One consistent account of your contribution",
  "体验可操作原型 ↗": "Try the prototype ↗",
  "阅读完整案例 →": "Read the complete case →",
  "明确标注教学模拟；不声称真实上线、用户增长、营收或 Offer。": "This teaching example makes no claims of actual launch, growth, revenue or hiring.",
  "OfferTrail 实操项目示意，所有记录均为教学模拟": "OfferTrail simulated project",
  "教学模拟": "Demo",
  "申请前核对": "Before applying",
  "条样例": "examples",
  "日期不清楚，不猜。材料没齐，不把“已核对”当成“已投递”。": "Verify unclear dates and distinguish a review from a submission.",
  "明确截止时间 · 已换算时区": "Confirmed deadline · Time zone converted",
  "已确认": "Confirmed",
  "“Friday end of day” · 缺少官方时区": "Friday end of day · Time zone unknown",
  "待核验": "Verify",
  "作品集待上传 · 还不能完成": "Portfolio upload pending",
  "待补材料": "Missing files",
  "按问题找章节。": "Find the chapter you need.",
  "13 个章节各有独立阅读页面，按任务组织，可以直接操作、下载模板或返回导航。": "13 Chinese chapters with practical tasks and templates.",
  "全部章节": "All chapters",
  "搜索攻略章节": "Search chapters",
  "搜索：岗位、研究、AI、地区、面试...": "Search roles, research, AI, markets…",
  "清空搜索": "Clear",
  "先完成一条能投递的证据链": "Build a complete application",
  "起点、产出与使用顺序": "Deliverables and reading order",
  "看懂真实产品岗位要求": "Understand product roles",
  "实际 JD 与职责差异": "Compare job descriptions",
  "按背景判断申请路线": "Choose a path",
  "缺经历、缺能力还是缺表达": "Skills, experience or communication?",
  "从真实用户问题开始": "Start with a real user",
  "观察、访谈与证据边界": "Research and limits",
  "用方案取舍证明判断": "Explain the trade-offs",
  "原型、指标与验证": "Prototypes, metrics and tests",
  "逐国核对申请路径": "Compare application routes",
  "17 个重点市场与官方来源": "17 markets and original sources",
  "贯穿案例：OfferTrail": "Case study · OfferTrail",
  "从模拟原始材料到作品": "From simulated notes to portfolio",
  "中英文申请材料": "Bilingual applications",
  "如实讲清个人贡献": "State your contribution accurately",
  "AI 产品专项证据": "AI product evidence",
  "评测、成本与人工接管": "Evaluation, cost and human review",
  "产品面试实验室": "Interview lab",
  "设计、执行、指标和行为题": "Design, delivery, metrics and behavior",
  "定向申请与毕业衔接": "Targeted applications",
  "资格核实与申请台账": "Eligibility and application records",
  "三十天交付计划": "30-day plan",
  "四周行动与失败处理": "Four weeks and fallback options",
  "来源与核验边界": "Sources and verification",
  "雇主、政府与学校官方资料": "Employer, government and university sources",
  "未找到匹配章节。可以试试“作品集”“AI”“面试”或“地区”。": "No matching chapters. Try AI, portfolio or interview.",
  "直接编辑这些模板。": "Edit the templates.",
  "模板可以直接下载填写。空白字段不会自动变成真实项目经历；填写前请明确已完成、计划中与教学模拟。": "Download a template and fill it with facts from your own work.",
  "岗位 JD 拆解表": "Job description worksheet",
  "把原文职责、资格与证据一一对齐": "Map tasks and requirements to evidence",
  "能力证据矩阵": "Skills matrix",
  "识别缺失的能力、经历与表达证据": "Identify gaps in skills and experience",
  "用户研究模板": "User research",
  "记录原始观察、反例与不确定性": "Record observations, counterexamples and unknowns",
  "作品集结构模板": "Portfolio structure",
  "呈现背景、取舍、原型、指标与边界": "Show context, trade-offs, metrics and limitations",
  "英文简历模板": "English CV",
  "强调贡献、范围与可验证结果": "State your contribution, scope and results",
  "面试复盘表": "Interview review",
  "记录问题、评分与下次改进": "Capture questions, scores and what to improve",
  "包括以上 6 份在内，共有 15 份可编辑模板。": "15 editable templates, including the six shown.",
  "查看全部模板和填写示例": "All templates and examples",
  "把完整指南，": "Save the guide",
  "放进你的收藏夹。": "for later.",
  "128 页中文成品 PDF，覆盖岗位、地区、案例、作品集、指标和面试。包含可点击目录、图表、来源与版本信息。": "128 pages in Chinese, including markets, cases, portfolios and interviews.",
  "下载 128 页 PDF ↗": "Get the PDF ↗",
  "下载全部模板与案例 ↓": "Download templates and cases ↓",
  "所有实操内容免费开放。": "All practical materials are free.",
  "GitHub 源码与版本记录 ↗": "Source and releases on GitHub ↗",
  "AI酋长Andy": "Andy",
  "流量 AI 联合创始人、星觉 AI 创始人。星觉科技，北京。": "Founder of Xingjue AI · Beijing",
  "需要针对你自己的材料进行诊断？": "Would you like feedback on your application?",
  "岗位定位 · 作品集诊断 · 模拟面试": "Role selection · Portfolio review · Mock interview",
  "可咨询、可练习、可复盘；不承诺录用或涨薪。": "Coaching cannot guarantee a job or a raise.",
  "微信号 AIPMAndy": "WeChat AIPMAndy",
  "复制微信号": "Copy WeChat ID",
  "中国留学生产品求职": "Product careers for international students",
  "快速访问": "Quick links",
  "求职路径": "Plan",
  "完整攻略": "Guide",
  "全部模板": "Templates",
  "岗位来源复核": "Source review",
  "验收记录": "Verification",
  "链接": "Links",
  "GitHub 开源仓库": "GitHub repository",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "咨询与陪跑": "Coaching",
  "关联攻略": "Related guides",
  "留学生求职全局攻略": "Student career guide",
  "AI 技术岗位求职": "AI careers",
  "商科岗位求职": "Business careers",
  "作者": "Author",
  "星觉科技 · 北京": "Xingjue · Beijing",
  "本网站为教育用途。就业、招聘与工作许可信息须按当前官方资料再次核验。": "For learning only. Verify current requirements with official sources.",
  "回到顶部 ↑": "Back to top ↑"
};
  const title = document.title;
  const fileLabels = {
  "Download guide PDF": "Chinese PDF",
  "Get the PDF ↗": "Chinese PDF ↗",
  "Download templates and cases ↓": "Templates (Chinese + English) ↓",
  "15 editable templates, including the six shown.": "15 editable files, mostly in Chinese. The CV template is available in English."
};
  const texts = [], attrs = [];
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node = walker.currentNode, el = node.parentElement, cn = node.data.trim();
    if(!cn || el.closest('script,style,[data-source-text]')) continue;
    const label = el.dataset.en || lexicon[cn];
    const value = Object.hasOwn(fileLabels,label) ? fileLabels[label] : label;
    if(value) texts.push([node,node.data,node.data.replace(cn,()=>value)]);
  }
  for(const el of all('[aria-label],[placeholder],[title]')){
    for(const name of ['aria-label','placeholder','title']){
      const cn = el.getAttribute(name);
      if(cn && lexicon[cn]) attrs.push([el,name,cn,lexicon[cn]]);
    }
  }
  function translate(){
    document.documentElement.lang = t('zh-CN','en');
    try { sessionStorage.setItem(key+':visit', t('zh','en')); } catch {}
    if($('.front')) document.title=t(title,'Product Careers · Andy');
    for(const [node,zh,english] of texts) node.data=t(zh,english);
    for(const [el,name,zh,english] of attrs) el.setAttribute(name,t(zh,english));
    locale.textContent=t('EN','中文');
    locale.lang=t('en','zh-CN');
    locale.setAttribute('aria-label',t('EN · English','中文'));
    nav.setAttribute('aria-label',t('主导航','Navigation'));
    drawer.setAttribute('aria-label',nav.classList.contains('shown')?t('关闭菜单','Close menu'):t('菜单','Menu'));
    for(const el of all('.wechat[data-id]')) el.setAttribute('aria-label',t('微信 AIPMAndy，点击复制','WeChat AIPMAndy, copy ID'));
    document.dispatchEvent(new Event('guide-language'));
  }
  function toggle(open){
    nav.classList.toggle('shown',open);
    drawer.setAttribute('aria-expanded',String(open));
    drawer.setAttribute('aria-label',open?t('关闭菜单','Close menu'):t('菜单','Menu'));
    drawer.querySelector('path').setAttribute('d',open?'M3 3L17 17M17 3L3 17':'M1 6h18M1 14h18');
  }
  // Keep the drawer and its links adjacent in the keyboard order on small screens.
  const smallScreen=matchMedia('(max-width:1080px)');
  const controls=drawer.parentElement;
  function menuPosition(){
    const inMenu=nav.contains(document.activeElement);
    if(smallScreen.matches) controls.after(nav);
    else controls.before(nav);
    toggle(false);
    if(inMenu)(smallScreen.matches ? drawer : nav.querySelector('a')).focus();
  }
  smallScreen.addEventListener('change',menuPosition);
  menuPosition();
  drawer.addEventListener('click',()=>toggle(!nav.classList.contains('shown')));
  nav.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('shown')){toggle(false);drawer.focus();}
  });
  for(const evt of ['focusin','pointerdown']) document.addEventListener(evt,e=>{
    if(!bar.contains(e.target)) toggle(false);
  });
  locale.addEventListener('click',()=>{
    en=!en;
    try { localStorage.setItem(key,t('zh','en')); } catch {}
    if(params.has('lang')){
      const url=new URL(location.href);
      url.searchParams.delete('lang');
      try { history.replaceState(null,'',url); } catch {}
    }
    translate();
  });
  let timeout;
  async function copy(value,message){
    try {
      await navigator.clipboard.writeText(value);
      const line=$('#notice-line');
      line.textContent=message;
      clearTimeout(timeout);
      timeout=setTimeout(()=>{line.textContent='';},2700);
    } catch {
      const modal=$('#manual'), input=modal.querySelector('input');
      modal.querySelector('span').textContent=t('请长按或选中后手动复制','Select the text and copy it manually');
      input.value=value;
      modal.showModal(); input.focus(); input.select();
    }
  }
  for(const btn of all('[data-id]')) btn.addEventListener('click',()=>copy('AIPMAndy',t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy')));
  const shareState = {};
  for(const btn of all('[data-pass]')) btn.addEventListener('click',()=>{
    const url=new URL('chinese-international-student-product-jobs/', 'https://aipmandy.github.io/');
    for(const [k,v] of Object.entries(shareState)) if(v) url.searchParams.set(k,v);
    url.searchParams.set('lang',t('zh','en'));
    url.searchParams.set('via','example');
    copy(url.href,t('已复制当前选择的链接','Link to this selection copied'));
  });
  translate();

  $('#plan-result').tabIndex=-1;
  for(const [id,key] of [['#plan-region','market'],['#plan-role','role']]){
    const control=$(id);
    if([...control.options].some(o=>o.value===params.get(key))) control.value=params.get(key);
    const sync=()=>{shareState[key]=control.value;};
    control.addEventListener('change',sync);
    sync();
  }
  const bg=all('[data-background]');
  for(const button of bg) button.addEventListener('click',()=>{shareState.background=button.dataset.background;});
  (bg.find(b=>b.dataset.background===params.get('background'))||bg[0]).click();


  // The exercise uses only the built-in demo settings. Drafts stay in the dialog.
  if (!$('#rehearsal')) return;
  const [englishTitle, englishDesc, topic, siteName] = ["A product portfolio exercise", "Build a plan for your background, target role and market. Practise one portfolio question and download the next steps. Chapters are in Chinese.", ["从项目经历中提炼产品决策", "Explaining a product decision in a case study"], "chinese-international-student-product-jobs"];
  const entry=$('#rehearsal');
  const choices=all('[data-answer]');
  const sheet=$('#coaching');
  const draft=$('#brief-question');
  const preview=$('#brief-preview');
  const goal=$('#brief-goal');
  const initialMeta=all('meta[name=description],meta[property="og:description"],meta[name="twitter:description"],meta[property="og:title"],meta[name="twitter:title"],meta[property="og:locale"]').map(el=>[el,el.content]);
  const channel=['exercise','example'].includes(params.get('via'))?'shared':params.has('utm_source')?'campaign':document.referrer?'referral':'direct';
  // Non-identifying, per-tab counts only. No network calls, raw query strings, answers or text.
  const brokenLink=channel==='shared' && Object.entries(shareState).some(([k,v])=>
    (params.get(k)||'')!==String(v??'') || params.getAll(k).length>1);
  const counted=new Set();
  function observe(kind,once=false){
    if(once && counted.has(kind))return;
    counted.add(kind);
    const detail={event:kind,site:siteName,source:channel,language:en?'en':'zh'};
    try {
      const key=siteName+':practice:'+channel+':'+kind;
      sessionStorage.setItem(key,String(1+Number(sessionStorage.getItem(key)||0)));
    }catch{}
    document.dispatchEvent(new CustomEvent('freekit:activity',{detail}));
  }
  const anchor=$('.practice-jump');
  const caseInput=$('#case-context');
  const cue=$('#case-cue');
  const promptZh='选一项查看理由，免费保存复盘。';
  let exercise, selected=-1;
  function getExercise(){
    
    const label=$('#plan-title').textContent.trim();
    const ai=$('#plan-role').value==='aipm';
    const action={
      tech:t('挑一个技术限制，写清它排除了哪种方案，以及用户受到的影响。','Name a technical constraint, the option it ruled out and how users were affected.'),
      business:t('选一个业务指标，补上用户行为、可选方案和验证方法。','Connect a business metric to user behavior, alternatives and a validation plan.'),
      experienced:t('用一次真实取舍写清你的责任边界和未解决的问题。','Describe your own contribution to a real trade-off and what remains unresolved.')
    };
    return [label,
      ai?t('面试官追问，为什么让 AI 参与这一步？','Why use AI at this step?'):t('作品集只能放一页，保留哪一页？','You have room for one portfolio page. Which one stays?'),
      ai?t('模型名称和功能清单','Model names and a feature list'):t('所有页面的最终截图','Every final screen'),
      ai?t('对比人工基线、出错代价和接管条件','A manual baseline, cost of errors and handoff criteria'):t('用户问题、备选方案和取舍证据','The user problem, alternatives and evidence for the decision'),1,
      t('说明你排除了哪个方案、依据是什么、下一次怎么验证。没有实测结果时把指标标为目标。','Explain what you ruled out, the evidence behind that choice and your next test. Label unmeasured metrics as targets.'),
      action[shareState.background]||action.tech];

  }
  function meta(){
    for(const [el,original] of initialMeta){
      const name=el.name||el.getAttribute('property')||'';
      el.content=!en?original:name.includes('description')?englishDesc:name.includes('locale')?'en_US':englishTitle+' · Andy';
    }
    $('#case-received').hidden=channel!=='shared'||brokenLink;
    $('#case-invalid').hidden=!brokenLink;
  }
  function renderFeedback(){
    const right=selected===exercise[4];
    const good=exercise[2+exercise[4]];
    $('#case-mark').textContent=right?t('判断正确','Correct'):t('再看一眼依据','Check the evidence');
    $('#case-why').textContent=(right?'':good+'。 ').replace('。 ',en?'. ':'。 ')+exercise[5];
    $('#case-next').textContent=exercise[6];
    $('#case-outcome').hidden=false;
    $('#case-outcome').dataset.state=right?'pass':'revise';
    cue.hidden=true;
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(selected===j)));
  }
  function renderTask(translateOnly=false){
    const next=getExercise();
    if(!translateOnly && exercise && JSON.stringify(next)===JSON.stringify(exercise))return;
    exercise=next;
    if(!translateOnly||!exercise)selected=-1;
    $('#case-outcome').hidden=true;
    $('#case-choices').hidden=!exercise;
    $('#case-status').textContent='';
    cue.hidden=false;
    cue.textContent=exercise?t(promptZh,'Pick an answer for an explanation and a free debrief.'):t('请先输入 0 至 999999 的金额，最多两位小数。','Enter a subtotal from 0 to 999999 with up to two decimals first.');
    caseInput.textContent=exercise?exercise[0]:t('金额待修正','Check the subtotal');
    $('#case-question').textContent=exercise?exercise[1]:t('输入有效金额后继续','Correct the amount to continue');
    if(!exercise)return;
    choices.forEach((b,j)=>{
      b.setAttribute('aria-pressed',String(selected===j));
      b.querySelector('span').textContent=exercise[2+j];
    });
    if(selected>=0)renderFeedback();
  }
  function actionURL(){
    // Never pass along an incoming query, employer name, answer or coaching note.
    if(location.protocol==='file:')return '';
    const url=new URL('./',location.href);
    for(const [key,val] of Object.entries(shareState))if(val)url.searchParams.set(key,val);
    url.searchParams.set('lang',en?'en':'zh');
    url.searchParams.set('via','exercise');
    url.hash='rehearsal';
    return url.href;
  }
  choices.forEach((button,j)=>button.addEventListener('click',()=>{
    if(!exercise)return;
    selected=j;
    renderFeedback();
    observe('exercise_completed',true);
    if(channel==='shared' && !brokenLink)observe('shared_activation',true);
    $('#review-detail').focus({preventScroll:true});
    if($('#review-detail').getBoundingClientRect().bottom>innerHeight-16)$('#review-detail').scrollIntoView({block:'center'});
  }));
  $('#save-review').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    const note=[
      t('求职练习复盘 · Andy','Career practice notes · Andy'),exercise[0],exercise[1],
      t('我的选择','My choice')+' — '+exercise[selected+2],
      t('参考判断','Suggested answer')+' — '+exercise[exercise[4]+2],
      exercise[5],t('下一步','Next step')+' — '+exercise[6],
      t('教学练习，请用自己的真实材料替换示例。','Practice example. Use your own evidence in applications.'),
      actionURL()
    ].join('\n\n');
    const blob=URL.createObjectURL(new Blob(['\ufeff',note],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=blob;a.download=siteName+'-practice.txt';
    entry.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(blob),3000);
    $('#case-status').textContent=t('已请求下载。请查看浏览器的下载记录。','Download requested. Check your browser’s downloads.');
    observe('notes_requested');
  });
  $('#send-review').addEventListener('click',async()=>{
    if(!exercise||selected<0)return;
    const url=actionURL();
    if(!url){
      $('#case-status').textContent=t('本地文件不能生成分享链接，请打开网站版练习。','Open the web version to share. Local files cannot be shared by link.');
      return;
    }
    try{
      await navigator.clipboard.writeText(url);
      $('#case-status').textContent=t('已复制练习链接，对方可独立作答。','Exercise link copied. Anyone with it can try independently.');
      observe('exercise_link_copied');
    }catch{
      const manual=$('#manual'),input=manual.querySelector('input');
      manual.querySelector('span').textContent=t('请选择下方链接并手动复制。','Select and copy this link manually.');
      input.value=url;manual.showModal();input.focus();input.select();
      observe('manual_share_shown');
    }
  });
  function invalidate(){
    preview.value='';
    $('#brief-output').hidden=true;
    $('#brief-error').textContent='';
    $('#brief-update').textContent='';
    draft.removeAttribute('aria-invalid');
  }
  $('#open-brief').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    sheet.showModal();goal.focus({preventScroll:true});observe('brief_opened');
  });
  $('#close-brief').addEventListener('click',()=>sheet.close());
  sheet.addEventListener('close',()=>{
    invalidate();
    $('#brief-form').reset();
    goal.selectedIndex=0;
    sheet.scrollTop=0;
  });
  window.addEventListener('pagehide',()=>{
    if(sheet.open)sheet.close();
    invalidate();
    $('#brief-form').reset();
  });
  draft.addEventListener('input',invalidate);
  goal.addEventListener('change',invalidate);
  $('#brief-form').addEventListener('submit',event=>{
    event.preventDefault();
    const question=draft.value.trim();
    if(!exercise||question.length<6||question.length>180){
      draft.setAttribute('aria-invalid','true');
      $('#brief-error').textContent=t('请用 6 至 180 个字符写下目标岗位和具体问题。','Enter a target role and one question in 6–180 characters.');
      draft.focus();return;
    }
    preview.value=[
      t('Andy 你好，我想了解求职陪跑。','Hi Andy, I would like to ask about career coaching.'),
      topic[en?1:0],t('练习背景','Practice context')+' — '+exercise[0],
      goal.selectedOptions[0].textContent.trim(),question
    ].join('\n');
    $('#brief-output').hidden=false;
    preview.focus();preview.scrollIntoView({block:'center'});
    observe('brief_prepared',true);
  });
  async function handoff(contact){
    const value=contact?'AIPMAndy':preview.value;
    if(!value)return;
    const status=$('#brief-update');
    try{
      await navigator.clipboard.writeText(value);
      status.textContent=contact?t('已复制微信号。','WeChat ID copied.'):t('提纲已复制，请自行发送。','Brief copied. Send it yourself when ready.');
      observe(contact?'coaching_contact_copied':'brief_copied');
    }catch{
      if(contact){
        const range=document.createRange();
        range.selectNodeContents($('#brief-contact b'));
        const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      }else{preview.focus();preview.select();}
      status.textContent=t('无法自动复制，请长按或手动复制选中内容。','Automatic copy is unavailable. Copy the selection manually.');
    }
    status.scrollIntoView({block:'nearest'});
  }
  $('#copy-brief').addEventListener('click',()=>handoff(false));
  $('#brief-contact').addEventListener('click',()=>handoff(true));
  $('.brief-reach a').addEventListener('click',()=>observe('coaching_info_requested'));
  for(const name of ['click','input','change']){
    $('.front').addEventListener(name,e=>{
      if(e.target.closest('[data-pick],[data-background],input,select,[data-amount],#reset-rate,#build-plan')){
        queueMicrotask(()=>renderTask());
      }
    });
  }
  document.addEventListener('guide-language',()=>{meta();queueMicrotask(()=>renderTask(true));});
  anchor.addEventListener('click',()=>observe('exercise_opened',true));
  if (channel==='shared' && location.hash==='#rehearsal'){
    if(document.activeElement===document.body){
      entry.focus({preventScroll:true});
      entry.scrollIntoView({block:'start'});
    }
  }
  meta();renderTask();observe('visit',true);
  if(brokenLink)observe('invalid_share',true);

})();
