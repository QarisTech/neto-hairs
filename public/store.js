'use strict';
let products = [
  {
    "id": "muse",
    "name": "Black Deep Wave",
    "type": "wig",
    "texture": "wave",
    "image": "deepwave",
    "colour": "Natural black",
    "price": null,
    "lengths": [
      16,
      18,
      20,
      22
    ],
    "description": "Long, center-part black hair with defined deep waves.",
    "variants": [
      {
        "inches": 16,
        "grams": null,
        "price": null
      },
      {
        "inches": 18,
        "grams": null,
        "price": null
      },
      {
        "inches": 20,
        "grams": null,
        "price": null
      },
      {
        "inches": 22,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "sidecurl",
    "name": "Side-Part Curly Wig",
    "type": "wig",
    "texture": "curly",
    "image": "sidecurl",
    "colour": "Natural black",
    "price": null,
    "lengths": [
      0
    ],
    "description": "A swept side part and rounded black curls with an asymmetric shape.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "brown-deepwave",
    "name": "Brown Deep Wave",
    "type": "wig",
    "texture": "wave",
    "image": "brown-deepwave",
    "colour": "Brown",
    "price": null,
    "lengths": [
      0
    ],
    "description": "Long brown hair with defined waves and a side part.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "brown-curlybob",
    "name": "Brown Curly Bob",
    "type": "wig",
    "texture": "bob",
    "image": "brown-curlybob",
    "colour": "Brown",
    "price": null,
    "lengths": [
      0
    ],
    "description": "Brown shoulder-length curls with a swept side part.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "pixie-curls",
    "name": "Short Pixie Curls",
    "type": "wig",
    "texture": "curly",
    "image": "pixie-curls",
    "colour": "Natural black",
    "price": null,
    "lengths": [
      0
    ],
    "description": "Short black curls shown on two mannequins.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "shop-curlybob",
    "name": "Black Curly Bob",
    "type": "wig",
    "texture": "bob",
    "image": "shop-curlybob",
    "colour": "Natural black",
    "price": null,
    "lengths": [
      0
    ],
    "description": "A center-part black curly bob photographed in the Neto Hairs shop.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "black-waves",
    "name": "Black Defined Waves",
    "type": "wig",
    "texture": "wave",
    "image": "black-waves",
    "colour": "Natural black",
    "price": null,
    "lengths": [
      0
    ],
    "description": "Black defined waves shown from the front and side.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "straight-bob",
    "name": "Brown Straight Bob",
    "type": "wig",
    "texture": "straight",
    "image": "straight-bob",
    "colour": "Brown",
    "price": null,
    "lengths": [
      0
    ],
    "description": "A smooth brown bob with a side part and curved ends.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  },
  {
    "id": "loose-curls",
    "name": "Black Loose Curls",
    "type": "wig",
    "texture": "curly",
    "image": "loose-curls",
    "colour": "Natural black",
    "price": null,
    "lengths": [
      0
    ],
    "description": "Soft black curls shown on a foam mannequin with the Neto Hairs packaging.",
    "variants": [
      {
        "inches": null,
        "grams": null,
        "price": null
      }
    ]
  }
];
const copy=(key,fallback,variables)=>window.NetoCopy?.(key,fallback,variables)??fallback.replace(/\{(\w+)\}/g,(match,key)=>variables?.[key]??match);
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function normalise(p){const variants=p.variants||p.lengths.map(n=>({inches:n||null,grams:null,price:p.price===null?null:p.price+(n-(p.lengths[1]??p.lengths[0]))*5000}));const prices=variants.map(v=>v.price).filter(n=>n!==null);return {...p,variants,lengths:variants.map(v=>v.inches||0),price:prices.length?Math.min(...prices):null,sample:p.sample??true}}
function optionKey(v){return String(v.inches)+':'+String(v.grams)}
function optionFor(p,item){return p.variants.find(v=>item.optionKey?optionKey(v)===item.optionKey:(v.inches||0)===item.length)}
function optionSummary(p){const inches=[...new Set(p.variants.map(v=>v.inches).filter(n=>n!==null))].sort((a,b)=>a-b);const grams=[...new Set(p.variants.map(v=>v.grams).filter(n=>n!==null))].sort((a,b)=>a-b);const range=a=>a.length===1?String(a[0]):a[0]+'–'+a[a.length-1];return [inches.length?range(inches)+' inches':'',grams.length?range(grams)+' g':''].filter(Boolean).join(' / ')}
products=products.map(normalise);
const $=s=>document.querySelector(s);const fullProductPage=location.pathname.endsWith('/product.html');if(fullProductPage)document.body.classList.add('product-route');if(location.pathname.endsWith('/cart.html'))document.body.classList.add('cart-route');if(location.pathname.endsWith('/checkout.html'))document.body.classList.add('checkout-route');
const formatPrice=n=>n===null?copy('priceOnRequest','Price on request'):new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
let category=new URLSearchParams(location.search).get('category')||'',group='all', texture='', query=new URLSearchParams(location.search).get('search')||'', sort=(new URLSearchParams(location.search).get('sort')==='newest'?'newest':'featured'), selected=null, selectedLength=0, selectedOptionKey='', toastTimeout;
let bag=[];
try {
 const saved=JSON.parse(localStorage.getItem('neto-hairs-bag')||'[]');
 if(Array.isArray(saved))bag=saved.filter(item=>item&&typeof item.id==='string'&&(typeof item.optionKey==='string'||typeof item.length==='number'));
} catch {}
function imageClass(p){return 'catalog-'+p.image}
function unitPrice(p,length,key=null){const v=p.variants.find(v=>key?optionKey(v)===key:(v.inches||0)===length);return v?.price??null}
let catalogueReady=false;let homepagePriority=[],cataloguePage=1;const fullShop=location.pathname==='/shop.html';let cataloguePageSize=fullShop?18:(matchMedia('(max-width:600px)').matches?6:12);if(fullShop){document.body.classList.add('full-shop');const initialTexture=new URLSearchParams(location.search).get('texture');if(['wave','curly','bob','straight'].includes(initialTexture))group=initialTexture}window.addEventListener('resize',()=>{const next=fullShop?18:(matchMedia('(max-width:600px)').matches?6:12);if(next!==cataloguePageSize){cataloguePageSize=next;cataloguePage=1;renderProducts()}});
const categoryPicker=$('#shop-category');if(categoryPicker){categoryPicker.value=category;categoryPicker.onchange=()=>{category=categoryPicker.value;group='all';texture='';cataloguePage=1;renderProducts();if(fullShop){const url=new URL(location.href);if(category)url.searchParams.set('category',category);else url.searchParams.delete('category');url.searchParams.delete('texture');history.replaceState(null,'',url)}}}
window.addEventListener('neto:cart-clear',()=>{bag=[];persistBag();renderBag()});
window.addEventListener('neto:copy',()=>{renderProducts();renderBag()});
window.addEventListener('neto:homepage',e=>{homepagePriority=e.detail.collection.priorityProducts;renderProducts()});
window.addEventListener('neto:open-product',e=>{if(document.body.classList.contains('reference-shop')&&!fullProductPage)location.assign('/product.html?id='+encodeURIComponent(e.detail));else openProduct(e.detail)});
$('#sort').value=sort;$('#collection-search').value=query;
function currentProducts(){
 const list=products.filter(p=>(!category||(category==='wigs'?p.category!=='hair-care':(p.category||({straight:'bone-straight',bob:'bob-wigs',wave:'waves',curly:'curls'})[p.texture])===category))&&(group==='all'||(p.category!=='hair-care'&&p.texture===group))&&(!texture||(p.category!=='hair-care'&&p.texture===texture))&&(!query||(p.name+' '+p.sku+' '+p.description+' '+p.category+' '+p.texture+' '+p.type+' '+p.colour).toLowerCase().includes(query)));
 if(sort==='newest')list.sort((a,b)=>(b.catalogueOrder||0)-(a.catalogueOrder||0));
 if(sort==='low'||sort==='high')list.sort((a,b)=>{if(a.price===null)return b.price===null?0:1;if(b.price===null)return -1;return sort==='low'?a.price-b.price:b.price-a.price});
 if(sort==='featured'&&homepagePriority.length)list.sort((a,b)=>(homepagePriority.indexOf(a.id)<0?999:homepagePriority.indexOf(a.id))-(homepagePriority.indexOf(b.id)<0?999:homepagePriority.indexOf(b.id)));
 return list;
}
const plus='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7v14"/></svg>';
// A missing stock count or enquiry-only catalogue entry is not a confirmed sell-out.
function productStockState(p){if(p.active!==true||!Array.isArray(p.variants)||!p.variants.length)return 'unknown';const counts=p.variants.map(v=>v.stock);const known=counts.filter(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0);if(known.length!==counts.length)return 'unknown';if(known.every(n=>n===0))return 'sold-out';return known.some(n=>n===0)?'partial':'in-stock'}
window.NetoStockState=productStockState;
function cardPrice(p){const confirmed=p.variants.map(v=>v.price).filter(value=>value!==null);return (new Set(confirmed).size>1?copy('priceFrom','From')+' ':'')+formatPrice(p.price)}
function renderProducts(){
 if(!catalogueReady){$('#products').replaceChildren();$('#products').setAttribute('aria-busy','true');$('#no-results').hidden=true;return}
 const list=currentProducts();const totalPages=Math.max(1,Math.ceil(list.length/cataloguePageSize));cataloguePage=Math.min(cataloguePage,totalPages);const visible=fullShop?list.slice((cataloguePage-1)*cataloguePageSize,cataloguePage*cataloguePageSize):list.slice(0,cataloguePageSize);
 $('#products').innerHTML=visible.map(p=>`<article class="product-card" data-stock-state="${productStockState(p)}"><button class="product-photo" data-product="${p.id}" aria-label="${productStockState(p)==='sold-out'?escapeHTML(copy('soldOutRibbon','SOLD OUT'))+': ':''}Choose options for ${escapeHTML(p.name)}">${p.coverUrl?`<img class="product-visual cms-cover" src="${escapeHTML(p.coverUrl)}" alt="${escapeHTML(p.name)}" loading="lazy">`:`<span class="product-visual ${imageClass(p)}" role="img" aria-label="${escapeHTML(p.name)}"></span>`}${productStockState(p)==='sold-out'?`<span class="sold-out-ribbon">${escapeHTML(copy('soldOutRibbon','SOLD OUT'))}</span>`:''}<span class="product-add">${plus}</span></button><div class="product-info"><p class="reference-product-category">${escapeHTML((p.category||p.texture||p.type||'Wig').replaceAll('-',' '))}</p><div class="product-price-row"><span class="product-price price-chip">${escapeHTML(cardPrice(p))}</span></div><h3 class="product-name"><button data-product="${p.id}">${escapeHTML(p.name)}</button></h3><p class="product-description">${escapeHTML(p.description)}</p>${optionSummary(p)?`<p class="product-detail">${escapeHTML(optionSummary(p))}</p>`:''}</div><button type="button" class="reference-add button primary" data-product="${p.id}">${escapeHTML(copy('productCardButton','Add to bag'))}</button><button type="button" class="reference-wish" data-wish="${p.id}" aria-label="Save ${escapeHTML(p.name)} to favourites" aria-pressed="false">♡</button></article>`).join('');
 $('#no-results').hidden=list.length>0;const pages=$('#catalogue-pagination');if(pages){pages.hidden=!fullShop||totalPages<=1;pages.innerHTML=fullShop&&totalPages>1?'<button type="button" data-page="'+(cataloguePage-1)+'" '+(cataloguePage===1?'disabled':'')+'>'+escapeHTML(copy('previousPage','Previous'))+'</button>'+Array.from({length:totalPages},(_,i)=>'<button type="button" data-page="'+(i+1)+'" aria-label="Page '+(i+1)+'" '+(cataloguePage===i+1?'aria-current="page"':'')+'>'+(i+1)+'</button>').join('')+'<button type="button" data-page="'+(cataloguePage+1)+'" '+(cataloguePage===totalPages?'disabled':'')+'>'+escapeHTML(copy('nextPage','Next'))+'</button>':'';pages.querySelectorAll('[data-page]').forEach(button=>button.onclick=()=>{cataloguePage=Number(button.dataset.page);renderProducts();$('#products').scrollIntoView?.({behavior:'instant',block:'start'})})}
 document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{if(document.body.classList.contains('reference-shop')&&!fullProductPage)location.assign('/product.html?id='+encodeURIComponent(button.dataset.product));else openProduct(button.dataset.product)}));
 animateNewCards();window.dispatchEvent(new CustomEvent('neto:cards-rendered',{detail:{total:list.length,page:cataloguePage,pageSize:cataloguePageSize,totalPages}}));
 document.querySelectorAll('[data-filter]').forEach(button=>{const active=button.dataset.filter===group;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
}
function setGroup(next){cataloguePage=1;group=next;texture='';renderProducts()}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>setGroup(button.dataset.filter)));
document.querySelectorAll('[data-texture]').forEach(link=>link.addEventListener('click',()=>{cataloguePage=1;group='all';texture=link.dataset.texture;query='';cataloguePage=1;$('#collection-search').value='';renderProducts()}));

$('#sort').addEventListener('change',e=>{sort=e.target.value;cataloguePage=1;renderProducts()});
$('#search-open').addEventListener('click',()=>{$('.search-inline').hidden=false;$('#collection').scrollIntoView({behavior:reducedMotion()?'instant':'smooth'});$('#collection-search').focus({preventScroll:true})});
$('#collection-search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();cataloguePage=1;renderProducts()});
$('#clear-search').addEventListener('click',()=>{query='';cataloguePage=1;$('#collection-search').value='';renderProducts();$('#collection-search').focus()});
$('#reset-filters').addEventListener('click',()=>{cataloguePage=1;category='';if(categoryPicker)categoryPicker.value='';group='all';texture='';query='';cataloguePage=1;$('#collection-search').value='';renderProducts()});
function reducedMotion(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
function openProduct(id){
 selected=products.find(p=>p.id===id);if(!selected)return;try{const recent=JSON.parse(localStorage.getItem('neto-recently-viewed')||'[]');localStorage.setItem('neto-recently-viewed',JSON.stringify([id,...(Array.isArray(recent)?recent:[]).filter(v=>v!==id)].slice(0,12)))}catch{}selectedLength=selected.lengths[0];selectedOptionKey=fullProductPage&&selected.variants.length>1?'':optionKey(selected.variants[0]);
 const photo=$('#dialog-product-image');photo.className='dialog-product-image '+imageClass(selected);photo.setAttribute('aria-label',selected.name);if(selected.coverUrl){const image=document.createElement('img');image.src=selected.coverUrl;image.alt=selected.name;image.className='product-page-cover';photo.replaceChildren(image)}
 $('.chosen-color strong').textContent=selected.colour;$('#product-dialog-title').textContent=selected.name;$('#dialog-description').textContent=selected.description;
 window.dispatchEvent(new CustomEvent('neto:product-detail',{detail:selected}));
 renderLengths();if(fullProductPage){document.title=selected.name+' | Neto Hairs';$('#main').before($('#product-dialog'));$('#product-dialog').setAttribute('open','');}else $('#product-dialog').showModal();
}
function renderLengths(){
 $('#dialog-price').textContent=formatPrice(unitPrice(selected,selectedLength,selectedOptionKey));
 $('#length-options').innerHTML=selected.variants.map((v,i)=>{const label=[v.inches?v.inches+' inches':copy('lengthUnknown','Length to be confirmed'),v.grams?v.grams+' g':''].filter(Boolean).join(' / ');return `<button type="button" data-option="${i}" data-length="${v.inches||0}" class="${optionKey(v)===selectedOptionKey?'selected':''}" aria-pressed="${optionKey(v)===selectedOptionKey}" aria-label="${escapeHTML(label)}">${v.inches?v.inches+'″':escapeHTML(copy('asPictured','As pictured'))}${v.grams?' / '+v.grams+' g':''}</button>`}).join('');
 document.querySelectorAll('[data-option]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.option),v=selected.variants[i];selectedLength=v.inches||0;selectedOptionKey=optionKey(v);renderLengths();document.querySelector(`[data-option="${i}"]`).focus()}));window.NetoProductState={product:selected,optionKey:selectedOptionKey};window.dispatchEvent(new CustomEvent('neto:variants-rendered',{detail:window.NetoProductState}));
}
window.NetoChooseVariant=index=>{if(!selected)return;const v=selected.variants[index];if(!v)return;selectedLength=v.inches||0;selectedOptionKey=optionKey(v);renderLengths()};
window.NetoResetVariant=()=>{if(!selected)return;selectedOptionKey='';renderLengths()};
function toast(message){clearTimeout(toastTimeout);$('#toast').textContent=message;$('#toast').classList.add('visible');toastTimeout=setTimeout(()=>$('#toast').classList.remove('visible'),3500)}
function persistBag(){try{localStorage.setItem('neto-hairs-bag',JSON.stringify(bag));return true}catch{return false}}
function renderBag(){
 if(!catalogueReady){$('#count').textContent=bag.length;$('#bag-items').textContent='Loading your bag…';$('#total').textContent='—';return}
 $('#count').textContent=bag.length;$('#bag-open').setAttribute('aria-label','Open shopping bag, '+bag.length+' items');const grouped=new Map();bag.forEach((item,index)=>{const key=item.id+'|'+item.optionKey;const group=grouped.get(key)||{item,index,quantity:0};group.quantity++;grouped.set(key,group)});
 $('#bag-items').innerHTML=bag.length?[...grouped.values()].map(({item,index,quantity})=>{const p=products.find(p=>p.id===item.id);return `<div class="bag-row"><div class="bag-thumb ${imageClass(p)}" role="img" aria-label="${escapeHTML(p.name)}">${p.coverUrl?`<img src="${escapeHTML(p.coverUrl)}" alt="">`:""}</div><div><h3>${escapeHTML(p.name)}</h3><dl class="bag-option-details">${[['Colour',p.colour],['Closure',p.construction],['Length',optionFor(p,item)?.inches?optionFor(p,item).inches+' inches':'As pictured'],['Weight',optionFor(p,item)?.grams?optionFor(p,item).grams+' g':'']].filter(([,v])=>v).map(([k,v])=>`<div><dt>${k}:</dt><dd>${escapeHTML(v)}</dd></div>`).join('')}</dl><div class="bag-quantity"><button data-qty="${index}" data-change="-1" aria-label="Decrease quantity for ${escapeHTML(p.name)}">−</button><span aria-label="Quantity">${quantity}</span><button data-qty="${index}" data-change="1" ${quantity>=10?'disabled':''} aria-label="Increase quantity for ${escapeHTML(p.name)}">+</button></div><p class="bag-line-price">${formatPrice(unitPrice(p,item.length,item.optionKey)===null?null:unitPrice(p,item.length,item.optionKey)*quantity)}</p></div><button class="remove-item" data-remove="${index}" aria-label="${escapeHTML(copy('removeItem','Remove'))} ${escapeHTML(p.name)} from bag"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 6 12 12M6 18 18 6"/></svg><span class="remove-label">${escapeHTML(copy('removeItem','Remove'))}</span></button></div>`}).join(''):'<p class="bag-empty">Your next favourite is waiting. Explore the collection and make it yours.</p>';
 $('#total').textContent=bag.some(item=>unitPrice(products.find(p=>p.id===item.id),item.length,item.optionKey)===null)?copy('confirmPricing','Confirm pricing'):formatPrice(bag.reduce((total,item)=>total+unitPrice(products.find(p=>p.id===item.id),item.length,item.optionKey),0));
 document.querySelectorAll('[data-remove]').forEach(button=>button.onclick=()=>{const item=bag[Number(button.dataset.remove)];bag=bag.filter(i=>i.id!==item.id||i.optionKey!==item.optionKey);persistBag();renderBag()});document.querySelectorAll('[data-qty]').forEach(button=>button.onclick=()=>{const index=Number(button.dataset.qty),item=bag[index];if(Number(button.dataset.change)>0){const p=products.find(p=>p.id===item.id),v=optionFor(p,item),count=bag.filter(i=>i.id===item.id&&i.optionKey===item.optionKey).length;if(count>=10||(p.active&&v.stock<=count)){toast('No more of this option is available.');return}bag.push({...item})}else bag.splice(index,1);persistBag();renderBag()});
 window.dispatchEvent(new CustomEvent('neto:bag-updated',{detail:bag.map(item=>({...item}))}));
}
$('#add').addEventListener('click',()=>{if(!selected)return;if(!selectedOptionKey){toast('Choose your product options first.');return}if($('#product-quantity')&&!$('#product-quantity').reportValidity())return;const requested=Math.min(10,Math.max(1,Math.floor(Number($('#product-quantity')?.value)||1))),existing=bag.filter(item=>item.id===selected.id&&item.optionKey===selectedOptionKey).length;if(selected.active&&optionFor(selected,{optionKey:selectedOptionKey})?.stock<existing+requested){toast('This option does not have enough available stock.');return}if(existing+requested>10){toast('Choose up to 10 of this option.');return}for(let n=0;n<requested;n++)bag.push({id:selected.id,length:selectedLength,optionKey:selectedOptionKey});const saved=persistBag();renderBag();if(!fullProductPage)$('#product-dialog').close();else $('#bag').showModal();toast(copy('addedToBag','{name} added to your bag.',{name:selected.name})+(saved?'':' '+copy('sessionOnly','Saved for this visit only.')))});
$('#product-close').addEventListener('click',()=>{if(fullProductPage)location.assign('/shop.html');else $('#product-dialog').close()});$('#bag-open').addEventListener('click',()=>$('#bag').showModal());$('#bag-close').addEventListener('click',()=>$('#bag').close());$('#continue').addEventListener('click',()=>{$('#bag').close();if(fullProductPage||document.body.classList.contains('cart-route')){location.assign('/shop.html');return}$('#collection').scrollIntoView({behavior:reducedMotion()?'instant':'smooth'})});
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close()}));
function animateNewCards(){
 if(reducedMotion()||innerWidth<=600||typeof IntersectionObserver==='undefined')return;
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;if(reducedMotion()){observer.unobserve(entry.target);return}entry.target.animate([{opacity:.7,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:Number(entry.target.dataset.motionOrder||0)*70,easing:'cubic-bezier(.16,1,.3,1)',fill:'none'});observer.unobserve(entry.target)})},{threshold:.12});
 document.querySelectorAll('.product-card:not([data-motion-ready])').forEach((card,i)=>{card.dataset.motionReady='true';card.dataset.motionOrder=i%3;observer.observe(card)});
}
document.querySelectorAll('[data-featured-product]').forEach(button=>button.addEventListener('click',()=>openProduct(button.dataset.featuredProduct)));
$('#year').textContent=new Date().getFullYear();renderProducts();renderBag();
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let activeMotion=[];
function animateText(heading){
 if(reducedMotion()||typeof heading.animate!=='function')return;
 if(!heading.matches('.hero h1')){activeMotion.push(heading.animate([{opacity:.7,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:800,easing:'cubic-bezier(.16,1,.3,1)'}));return}
 const label=heading.textContent.trim();heading.setAttribute('aria-label',label);
 const plain=[...heading.childNodes].find(node=>node.nodeType===3&&node.textContent.trim());
 if(plain){const fragment=document.createDocumentFragment();plain.textContent.trim().split(/\s+/).forEach((word,wi)=>{if(wi)fragment.append(document.createTextNode(' '));const wrap=document.createElement('span');wrap.className='motion-word';wrap.setAttribute('aria-hidden','true');[...word].forEach(char=>{const letter=document.createElement('span');letter.className='motion-letter';letter.textContent=char;wrap.append(letter)});fragment.append(wrap)});plain.replaceWith(fragment)}
 heading.querySelectorAll('.motion-letter').forEach((letter,i)=>activeMotion.push(letter.animate([{opacity:.55,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:900,delay:i*24,easing:'cubic-bezier(.16,1,.3,1)',fill:'none'})));
 const scriptLine=[...heading.children].find(el=>!el.classList.contains('motion-word'));if(scriptLine){scriptLine.setAttribute('aria-hidden','true');activeMotion.push(scriptLine.animate([{opacity:.65,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:1100,delay:180,easing:'cubic-bezier(.16,1,.3,1)'}))}
}
if(!reducedMotion()&&typeof IntersectionObserver!=='undefined'){
 animateText(document.querySelector('.hero h1'));
 const entrances=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){if(!reducedMotion())animateText(entry.target);entrances.unobserve(entry.target)}})},{threshold:.18});
 document.querySelectorAll('.section-intro h2,.story-copy h2,.care-heading h2,.closing h2').forEach(el=>entrances.observe(el));
 document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(()=>{if(dialog.open&&!reducedMotion())activeMotion.push(dialog.animate([{opacity:.5,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'cubic-bezier(.16,1,.3,1)'}))}).observe(dialog,{attributes:true,attributeFilter:['open']}));
}
const parallaxHero=document.querySelector('.hero');let parallaxFrame=0;
function updateParallax(){parallaxFrame=0;if(reducedMotion()||innerWidth<=600||!matchMedia('(hover: hover) and (pointer: fine)').matches){parallaxHero.style.removeProperty('--parallax-photo');parallaxHero.style.removeProperty('--parallax-copy');return}const bounds=parallaxHero.getBoundingClientRect();if(bounds.bottom<=0||bounds.top>=innerHeight)return;const phone=innerWidth<=600;const travelled=Math.max(0,Math.min(-bounds.top,bounds.height));parallaxHero.style.setProperty('--parallax-photo',Math.min(phone?12:30,travelled*(phone?.035:.075))+'px');parallaxHero.style.setProperty('--parallax-copy',-Math.min(phone?5:12,travelled*.03)+'px')}
function queueParallax(){if(!parallaxFrame)parallaxFrame=requestAnimationFrame(updateParallax)}
if(typeof requestAnimationFrame==='function'){window.addEventListener('scroll',queueParallax,{passive:true});window.addEventListener('resize',queueParallax,{passive:true});queueParallax()}
motionPreference.addEventListener?.('change',()=>{if(reducedMotion()){document.getAnimations?.().forEach(animation=>animation.cancel());activeMotion.forEach(animation=>animation.cancel());activeMotion=[]}if(typeof requestAnimationFrame==='function')queueParallax()});

async function refreshCatalogue(){
 if(typeof fetch!=='function')return;
 $('#products').setAttribute('aria-busy','true');
 try{const response=await fetch('/api/catalogue',{cache:'no-store'});if(!response.ok)throw new Error('Catalogue unavailable');const data=await response.json();products=data.products.map(normalise);catalogueReady=true;bag=bag.filter(item=>products.some(p=>p.id===item.id&&optionFor(p,item)));renderProducts();renderBag();window.NetoCatalogue=products;window.dispatchEvent(new CustomEvent('neto:catalogue-ready',{detail:products}));if(fullProductPage){const id=new URLSearchParams(location.search).get('id');if(products.some(p=>p.id===id))openProduct(id);else{window.NetoMissingProduct=true;window.dispatchEvent(new CustomEvent('neto:product-missing'))}}const error=$('#catalogue-error');if(error)error.hidden=true}catch{const note=$('#catalogue-error');if(note){note.hidden=false;note.textContent='Current product details could not load. Please refresh.'};document.querySelectorAll('[data-product]').forEach(b=>b.disabled=true)}finally{$('#products').setAttribute('aria-busy','false')}
}
refreshCatalogue();
