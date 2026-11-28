/* Presentation only: existing controllers own authentication, permissions and API actions. */
(()=>{'use strict';
const $=s=>document.querySelector(s),nav=$('#tabs'),dashboard=$('#dashboard'),workspace=$('#workspace'),menu=$('#menu-toggle');
const icons={
 brand:'<path d="M7 4c9 0 11 7 4 10-5 2-4 6 3 6M10 4c-5 0-7 5-3 8m10-7c4 5 2 10-4 12"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
 bag:'<path d="M5 8h14l2 12H3L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
 box:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.3l8 4.5"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m19 0v-2a4 4 0 0 0-3-4"/><circle cx="9.5" cy="7" r="4"/><path d="M17 3.3a4 4 0 0 1 0 7.4"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
 chart:'<path d="M4 4v16h16M8 15v-2m4 2V9m4 6V6"/>',
 store:'<path d="M3 9l2-5h14l2 5v2a2 2 0 0 1-4 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2 2 0 0 1-4 0V9ZM5 13v7h14v-7M10 20v-5h4v5"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M10 3h4l1 3 3 .5 2 3-1.5 2.5L20 15l-2 3-3 .5-1 2.5h-4l-1-2.5-3-.5-2-3 1.5-3L4 9.5l2-3L9 6l1-3Z"/>',
 external:'<path d="M13 5h6v6m0-6-9 9M18 13v6H5V6h6"/>',
 search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.3"/><path d="M6 12h.1m11.9 0h.1"/>',
 alert:'<path d="m10 5-7 12a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3L14 5a2 2 0 0 0-4 0Zm2 4v4m0 3h.1"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-4 3 2 5-5 5 5"/>',
};
const iconFor={overview:'grid',orders:'bag',products:'box',customers:'users',inventory:'layers',reports:'chart',homepage:'store',media:'image',leads:'users',settings:'settings',account:'users'};
const mark=key=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[key]||icons.box)+'</svg>';
const brand=document.createElement('a');brand.className='studio-brand';brand.href='/';brand.innerHTML='<img src="/favicon-192.png" alt=""><span>NETO HAIRS<small>MERCHANT STUDIO</small></span>';nav.prepend(brand);
const groups=[['WORKSPACE',['overview','orders','products','customers','inventory','reports','leads']],['STORE',['homepage','media','blog','settings','shipping']],['OPERATIONS',['purchasing','returns','refunds','notifications','audit','users','backup','account']]];
for(const [title,keys]of groups){const heading=document.createElement('div');heading.className='studio-nav-label';heading.textContent=title;heading.dataset.group=keys.join(',');nav.append(heading);for(const key of keys){const b=nav.querySelector('[data-tab="'+key+'"]');if(!b)continue;const icon=document.createElement('span');icon.className='studio-nav-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=mark(iconFor[key]||'box');b.prepend(icon);nav.append(b)}}
const foot=document.createElement('a');foot.href='/';foot.className='studio-store-link';foot.textContent='View storefront';nav.append(foot);
const shade=document.createElement('div');shade.className='studio-shade';shade.hidden=true;document.body.append(shade);
const crumb=document.createElement('b');crumb.className='studio-crumb';document.querySelector('body>header>span').after(crumb);menu.innerHTML=mark('menu');menu.setAttribute('aria-label','Open navigation');
let wasOpen=false;
function sync(){const signedIn=!dashboard.hidden;document.body.classList.toggle('merchant-active',signedIn);const open=signedIn&&nav.classList.contains('is-open');shade.hidden=!open;nav.inert=!open&&matchMedia('(max-width:850px)').matches;document.body.classList.toggle('studio-drawer-open',open);menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');if(open&&!wasOpen)nav.querySelector('button:not([hidden])')?.focus();wasOpen=open;const current=nav.querySelector('[aria-current=true]');crumb.textContent=current?.textContent.replace(/^[^a-zA-Z]+/,'')||'Overview';for(const heading of nav.querySelectorAll('[data-group]')){const hide=!heading.dataset.group.split(',').some(key=>!nav.querySelector('[data-tab="'+key+'"]')?.hidden);if(heading.hidden!==hide)heading.hidden=hide;}}
function close(){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');sync();menu.focus()}
shade.onclick=close;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open'))close();if(e.key==='Tab'&&nav.classList.contains('is-open')){const list=[menu,...nav.querySelectorAll('a,button:not([hidden])')].filter(el=>!el.hidden);if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}}});window.addEventListener('resize',sync);
new MutationObserver(sync).observe(dashboard,{attributes:true,attributeFilter:['hidden']});new MutationObserver(sync).observe(nav,{attributes:true,subtree:true,attributeFilter:['class','aria-current','hidden']});
async function updateBanner(banner){try{const data=await window.NetoDashboard.api('homepage'),media=data.media.find(m=>m.id===data.content.hero.mediaId);if(!media||!banner.isConnected)return;const image=banner.querySelector('img');image.src=media.kind==='video'?media.poster:media.url;image.alt=media.alt||'Storefront hero';}catch{}}

function decorate(){const heading=workspace.querySelector('h1');if(heading)heading.classList.add('studio-page-title');workspace.querySelectorAll('.metrics>div').forEach(card=>{card.classList.add('metric');if(!card.querySelector('.studio-metric-icon')){const icon=document.createElement('span');icon.className='studio-metric-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=mark(['bag','money','money','money','users','users'][[...card.parentNode.children].indexOf(card)]||'chart');card.prepend(icon)}});workspace.querySelectorAll('table').forEach(t=>t.classList.add('studio-table'));if(nav.querySelector('[data-tab=overview][aria-current=true]')&&heading&&!workspace.querySelector('.studio-banner')){const banner=document.createElement('section');banner.className='studio-banner';banner.innerHTML='<div><small>YOUR MERCHANT STUDIO</small><h2>A good day for good hair.</h2><p>Your products, customers and orders, all in one place.</p></div><img src="/assets/owner-closeup.webp" alt="Neto Hairs storefront hero">';heading.after(banner);updateBanner(banner)}sync()}
// Separate observer instance prevents presentation changes from observing themselves.
const observer=new MutationObserver(()=>{observer.disconnect();decorate();observer.observe(workspace,{childList:true,subtree:true})});
observer.observe(workspace,{childList:true,subtree:true});
// Initial updates may have finished before this deferred script runs.
decorate();sync();
})();
