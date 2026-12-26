'use strict';
let uiLanguage='zh';
try{const requested=new URLSearchParams(location.search).get('lang');uiLanguage=['zh','en'].includes(requested)?requested:(localStorage.getItem('pf-lab-language')||'zh');if(!['zh','en'].includes(uiLanguage))uiLanguage='zh';localStorage.setItem('pf-lab-language',uiLanguage);}catch{}
document.documentElement.lang=uiLanguage==='en'?'en':'zh-CN';
document.body.dataset.language=uiLanguage;
const SITE_COPY={
 zh:{feedbackLabel:'反馈建议 · Nichole Ling',sidebarQuote:'把每一个<br><em>为什么</em><br>讲给我听。',coachRole:'辩论教练 · 攀岩爱好者',letterTag:'给我的学生',letterTitle:'你不必一次就找到完整的答案。',letterP1:'把一次追问，当作下一块攀岩点。你不必一开始就看见整条路线，先把眼前这一步讲清楚。',letterP2:'我想听见你解释为什么，而不只是引用谁。遇到追问时，可以停一秒、承认不确定，再把理由讲得更清楚。这里允许犯错，也欢迎你求助。',letterClose:'带着好奇心，再试一次。',footerMotto:'练习表达，也练习独立思考。'},
 en:{feedbackLabel:'Feedback · Nichole Ling',sidebarQuote:'Let me hear<br>your <em>why.</em>',coachRole:'Debate coach · Climber',letterTag:'To my students',letterTitle:'You do not need the whole answer on your first try.',letterP1:'Think of each question as the next hold on a climbing wall. You do not have to see the whole route yet. Start by making this next step clear.',letterP2:'I want to hear why you believe something, not only whose research you cite. When a question catches you off guard, take a breath, acknowledge what is uncertain, and explain your reasoning. There is room to be wrong here, and you are always welcome to ask for help.',letterClose:'Stay curious. Try once more.',footerMotto:'Practise your voice. Think for yourself.'}
};
document.querySelectorAll('[data-copy]').forEach(el=>el.innerHTML=SITE_COPY[uiLanguage][el.dataset.copy]);
const feedbackContact=document.querySelector('.feedback-contact');feedbackContact.title=uiLanguage==='en'?'Have feedback? Email Nichole Ling at zil12@uci.edu':'有任何反馈，欢迎发送给 Nichole Ling：zil12@uci.edu';feedbackContact.setAttribute('aria-label',feedbackContact.title);
document.querySelectorAll('button[data-language]').forEach(el=>{el.setAttribute('aria-pressed',String(el.dataset.language===uiLanguage));el.addEventListener('click',()=>{if(el.dataset.language===uiLanguage)return;try{localStorage.setItem('pf-lab-language',el.dataset.language);}catch{}const url=new URL(location.href);url.searchParams.set('lang',el.dataset.language);location.assign(url.href);});});
if(uiLanguage==='en'){
 document.querySelector('.skip').textContent='Skip to practice';
 document.querySelector('.brand').setAttribute('aria-label','PF Lab home');document.querySelector('.brand small').textContent='THE DEBATE WORKSHOP';
 const names={constructive:['Build an argument','Constructive'],rebuttal:['Meet the challenge','Rebuttal blocks'],peel:['Find your structure','PEEL writing'],defendlink:['Defend the link','Reasoning workshop'],impact:['Make it matter','Impact & weighing'],quiz:['Check your thinking','Knowledge check']};
 document.querySelectorAll('[data-nav]').forEach(el=>{const [name,sub]=names[el.dataset.nav];el.children[1].innerHTML=name+'<small>'+sub+'</small>';});
 document.querySelector('nav').setAttribute('aria-label','Practice modules');
 document.querySelector('.breadcrumb').innerHTML='Your workshop <span>/</span> <strong id="page-crumb">Defend the link</strong>';
 document.getElementById('save-status').textContent='Saved on this device';document.getElementById('export-btn').textContent='Export practice';
 document.querySelector('.sidebar-bottom>span:nth-child(2)').innerHTML='Public practice room<small>Open via this link</small>';
 document.querySelector('meta[name="description"]').content='A debate workshop by Nichole Ling. Build arguments, defend causal links and think independently.';
}
async function loadWorkshop(){const prefix=uiLanguage==='en'?'en/':'';for(const file of ['impact.js','library.js','defend-link.js','life-cases.js','app.js']){await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=(file==='life-cases.js'?'':prefix)+file+'?v=1.6';script.onload=resolve;script.onerror=reject;document.body.append(script);});}}
loadWorkshop().catch(()=>{document.getElementById('main').innerHTML='<p role="alert">'+(uiLanguage==='en'?'The workshop could not load. Please refresh the page.':'练习内容暂时未能加载，请刷新页面。')+'</p>';});
