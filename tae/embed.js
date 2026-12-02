/* Toolavio Action embed loader TAE-Build1. No processing engines are included. */
(function () {
  'use strict';
  const script=document.currentScript;
  if(!script)return;
  const edition=''; // The build fixes this value in the Free and Premium entrypoints.
  const langs=['en','de','it','es','fr','pt','nl','pl','tr','ru','ja','zh','ar','hi','id','ko','sq'];
  const tools=['merge-pdf','extract-pdf','remove-pdf','rotate-pdf','reorder-pdf'];
  const siteId=script.dataset.siteId||'';
  const fixedMode=edition==='free'?'free':edition==='premium'?'registered':null;
  const free=(fixedMode||script.dataset.mode)==='free';
  const invalidMode=!!script.dataset.mode&&(!['free','registered'].includes(script.dataset.mode)||(fixedMode&&script.dataset.mode!==fixedMode));
  const lang=langs.includes(script.dataset.lang)?script.dataset.lang:'en';
  const words={"en":["Checking tool availability…","This tool is not available in this installation.","Your tasks, made simple."],"de":["Verfügbarkeit der Werkzeuge wird geprüft…","Dieses Werkzeug ist in dieser Installation nicht verfügbar.","Deine Aufgaben, einfach erledigt."],"it":["Controllo della disponibilità degli strumenti…","Questo strumento non è disponibile in questa installazione.","I tuoi strumenti, senza complicazioni."],"es":["Comprobando la disponibilidad de las herramientas…","Esta herramienta no está disponible en esta instalación.","Tus tareas, más sencillas."],"fr":["Vérification de la disponibilité des outils…","Cet outil n’est pas disponible dans cette installation.","Vos tâches, en toute simplicité."],"pt":["A verificar a disponibilidade das ferramentas…","Esta ferramenta não está disponível nesta instalação.","As tuas tarefas, sem complicações."],"nl":["Beschikbaarheid van hulpmiddelen controleren…","Dit hulpmiddel is niet beschikbaar in deze installatie.","Je taken, eenvoudig uitgevoerd."],"pl":["Sprawdzanie dostępności narzędzi…","To narzędzie jest niedostępne w tej instalacji.","Twoje zadania, bez komplikacji."],"tr":["Araçların kullanılabilirliği kontrol ediliyor…","Bu araç bu kurulumda kullanılamıyor.","İşleriniz, kolayca."],"ru":["Проверка доступности инструментов…","Этот инструмент недоступен в данной установке.","Ваши задачи — без сложностей."],"ja":["ツールの利用可否を確認中…","この設置ではこのツールを利用できません。","作業を、もっと簡単に。"],"zh":["正在检查工具可用性…","此安装中无法使用此工具。","让任务更简单。"],"ar":["جارٍ التحقّق من توفّر الأدوات…","هذه الأداة غير متاحة في هذا التثبيت.","أنجز مهامك بسهولة."],"hi":["टूल की उपलब्धता जाँची जा रही है…","यह टूल इस इंस्टॉलेशन में उपलब्ध नहीं है।","आपके काम, अब आसान।"],"id":["Memeriksa ketersediaan alat…","Alat ini tidak tersedia pada instalasi ini.","Tugas Anda, lebih mudah."],"ko":["도구 사용 가능 여부 확인 중…","이 설치에서는 이 도구를 사용할 수 없습니다.","작업을 더 간단하게."],"sq":["Duke kontrolluar disponueshmërinë e mjeteve…","Ky mjet nuk është i disponueshëm në këtë instalim.","Detyrat e tua, më thjesht."]}[lang];
  let base=new URL('https://toolavio.com/tae/');
  // Localhost is only a development convenience, never a domain-license control.
  const source=new URL(script.src,document.baseURI);
  const isLoopback=u=>['127.0.0.1','localhost','[::1]'].includes(u.hostname)&&['http:','https:'].includes(u.protocol);
  if(!source.username&&!source.password&&(source.protocol==='https:' || (isLoopback(source)&&isLoopback(new URL(location.href)))))base=new URL('/tae/',source.origin);
  function start(){
    const host=document.getElementById(script.dataset.container||'toolavio-action');
    if(!host || host.dataset.taeMounted==='true')return;
    host.dataset.taeMounted='true';
    const notice=document.createElement('p');notice.setAttribute('role','status');notice.textContent=words[0];
    const fallback=document.createElement('a');fallback.href=new URL('/'+lang+'/',base).href;fallback.textContent=words[1];fallback.target='_blank';fallback.rel='noopener noreferrer';fallback.hidden=true;
    if(invalidMode||(free&&siteId)||(!free&&!/^site_[a-f0-9]{32}$/.test(siteId))||(!free&&script.dataset.mode==='free')||!(location.protocol==='https:'||(isLoopback(source)&&isLoopback(new URL(location.href))))){host.append(fallback);fallback.hidden=false;return;}
    const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);
    const channel=Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
    const frame=document.createElement('iframe');frame.title=words[2];frame.setAttribute('width','100%');frame.setAttribute('height','850');frame.setAttribute('frameborder','0');
    frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-downloads allow-forms allow-popups allow-popups-to-escape-sandbox');
    frame.setAttribute('allow','clipboard-write');frame.referrerPolicy='no-referrer';frame.loading='lazy';
    const url=new URL(base);url.searchParams.set('lang',lang);url.searchParams.set('embed','1');if(free)url.searchParams.set('mode','free');
    if(/^site_[a-f0-9]{32}$/.test(siteId))url.searchParams.set('site',siteId);
    if((!free||tools.includes(script.dataset.tool))&&/^[-a-zA-Z0-9_]{2,96}$/.test(script.dataset.tool||''))url.searchParams.set('tool',script.dataset.tool);
    url.hash=new URLSearchParams({channel,parent:location.origin}).toString();frame.src=url.href;
    let timer,ready=false;
    function onMessage(event){
      if(event.origin!==base.origin || event.source!==frame.contentWindow)return;
      const m=event.data;
      if(!m || typeof m!=='object' || m.source!=='toolavio-tae' || m.channel!==channel)return;
      if(m.type==='ready'){ready=true;clearTimeout(timer);notice.hidden=true;fallback.hidden=true;}
      if(m.type==='resize' && Number.isFinite(m.height) && m.height>=300 && m.height<=5000)frame.height=String(Math.ceil(m.height));
    }
    window.addEventListener('message',onMessage);
    function beginTimeout(){clearTimeout(timer);timer=setTimeout(()=>{if(!ready){notice.hidden=true;fallback.hidden=false;}},15000);}
    frame.addEventListener('load',beginTimeout);frame.addEventListener('error',()=>{notice.hidden=true;fallback.hidden=false;});
    host.append(notice,frame,fallback);beginTimeout();
    // Consumers can remove/recreate the container; this event releases listeners explicitly.
    host.addEventListener('tae:destroy',()=>{clearTimeout(timer);window.removeEventListener('message',onMessage);frame.remove();notice.remove();fallback.remove();delete host.dataset.taeMounted;},{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
