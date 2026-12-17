(function(){
var LANGS=[['ko','한국어','kr'],['en','English','us'],['ja','日本語','jp'],['zh','中文','cn']];
var q=new URLSearchParams(location.search).get('lang');
if(q){try{localStorage.setItem('ym_lang',q)}catch(e){}}
var L=q||(function(){try{return localStorage.getItem('ym_lang')}catch(e){return null}})()||'ko';
if(!LANGS.some(function(x){return x[0]===L}))L='ko';
document.documentElement.lang=L==='zh'?'zh-CN':L;
function flag(c){return 'https://flagcdn.com/w40/'+c+'.png'}
function buildSwitcher(){
  var host=document.querySelector('.hd-cta'); if(!host||document.querySelector('.lang'))return;
  var cur=LANGS.filter(function(x){return x[0]===L})[0];
  var w=document.createElement('div'); w.className='lang';
  w.innerHTML='<button type="button" class="lang-btn" aria-label="Language"><img src="'+flag(cur[2])+'" alt=""><span>'+cur[0].toUpperCase()+'</span></button><div class="lang-menu">'+LANGS.map(function(x){return '<a href="#" data-l="'+x[0]+'"'+(x[0]===L?' class="on"':'')+'><img src="'+flag(x[2])+'" alt="">'+x[1]+'</a>'}).join('')+'</div>';
  host.insertBefore(w,host.firstChild);
  w.querySelector('.lang-btn').addEventListener('click',function(e){e.stopPropagation();w.classList.toggle('open')});
  document.addEventListener('click',function(){w.classList.remove('open')});
  w.querySelectorAll('[data-l]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var l=a.getAttribute('data-l');try{localStorage.setItem('ym_lang',l)}catch(_){}
    var u=new URL(location.href);u.searchParams.set('lang',l);location.href=u.toString();});});
}
var D=null;
function norm(s){return s.replace(/\s+/g,' ').trim()}
function tr(node){
  if(node.nodeType===3){var k=norm(node.nodeValue);if(k&&D[k]){var m=node.nodeValue.match(/^\s*/)[0],n=node.nodeValue.match(/\s*$/)[0];node.nodeValue=m+D[k]+n;}return;}
  if(node.nodeType!==1||/^(SCRIPT|STYLE|NOSCRIPT|IFRAME)$/.test(node.tagName))return;
  ['placeholder','title','alt','aria-label'].forEach(function(a){var v=node.getAttribute&&node.getAttribute(a);if(v&&D[norm(v)])node.setAttribute(a,D[norm(v)]);});
  for(var c=node.firstChild;c;c=c.nextSibling)tr(c);
}
function apply(){
  document.body.classList.add('lang-'+L);
  var t=norm(document.title); if(D[t])document.title=D[t];
  tr(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(tr);if(m.type==='characterData')tr(m.target);});}).observe(document.body,{childList:true,subtree:true});
}
function start(){
  buildSwitcher();
  if(L==='ko')return;
  if(L==='ja'||L==='zh'){var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family='+(L==='ja'?'Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@400;500':'Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@400;500')+'&display=swap';document.head.appendChild(f);}
  var s=document.createElement('script');s.src='i18n/'+L+'.js';s.onload=function(){D=window['I18N_'+L]||{};apply();};document.head.appendChild(s);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();