var DEMO=true;
var STRIPE_LINKS={p5:'',p10:'',p15:'',p20:'',p25:'',p35:'',p50:'',p75:'',p100:'',p150:'',p200:'',p250:'',p300:'',p400:'',p500:'',plus3:'',plus12:''};
var CAT=[
{id:'p5',n:'Carte PSN 5 €',p:4.79,old:5.00,t:'a',w:'PSN',tag:null},
{id:'p10',n:'Carte PSN 10 €',p:9.49,old:10.00,t:'a',w:'PSN',tag:null},
{id:'p15',n:'Carte PSN 15 €',p:14.25,old:15.00,t:'a',w:'PSN',tag:null},
{id:'p20',n:'Carte PSN 20 €',p:18.99,old:20.00,t:'b',w:'PSN',tag:null},
{id:'p25',n:'Carte PSN 25 €',p:23.75,old:25.00,t:'b',w:'PSN',tag:null},
{id:'p35',n:'Carte PSN 35 €',p:33.25,old:35.00,t:'b',w:'PSN',tag:'Populaire'},
{id:'p50',n:'Carte PSN 50 €',p:47.50,old:50.00,t:'c',w:'PSN',tag:null},
{id:'p75',n:'Carte PSN 75 €',p:71.25,old:75.00,t:'c',w:'PSN',tag:null},
{id:'p100',n:'Carte PSN 100 €',p:94.90,old:100.00,t:'c',w:'PSN',tag:'Top'},
{id:'p150',n:'Carte PSN 150 €',p:141.00,old:150.00,t:'d',w:'PSN',tag:null},
{id:'p200',n:'Carte PSN 200 €',p:188.00,old:200.00,t:'d',w:'PSN',tag:null},
{id:'p250',n:'Carte PSN 250 €',p:235.00,old:250.00,t:'d',w:'PSN',tag:null},
{id:'p300',n:'Carte PSN 300 €',p:279.00,old:300.00,t:'e',w:'PSN',tag:null},
{id:'p400',n:'Carte PSN 400 €',p:372.00,old:400.00,t:'e',w:'PSN',tag:null},
{id:'p500',n:'Carte PSN 500 €',p:465.00,old:500.00,t:'e',w:'PSN',tag:'Max'},
{id:'plus3',n:'PS Plus 3 mois',p:24.90,old:27.99,t:'p',w:'PS+',tag:null},
{id:'plus12',n:'PS Plus 12 mois',p:57.90,old:71.99,t:'p',w:'PS+',tag:'-14 €'}
];
function euro(n){return n.toFixed(2).replace('.',',')+' €';}
function $(id){return document.getElementById(id);}
function find(k){for(var i=0;i<CAT.length;i++){if(CAT[i].id===k)return CAT[i];}return null;}
var cart={};
try{cart=JSON.parse(localStorage.getItem('sc_v6')||'{}');}catch(e){cart={};}
var promo=0,method='Carte bancaire';
var badge=$('badge'),itemsEl=$('items'),cartEl=$('cart'),linesEl=$('lines'),payBtn=$('payBtn'),toast=$('toast'),err=$('err');

$('grid').innerHTML=CAT.map(function(c,i){
  return '<article class="p reveal tier-'+c.t+'" style="transition-delay:'+(i*20)+'ms">'
  +'<div class="vis"><div class="art"></div><span class="wm">'+c.w+'</span>'
  +(c.tag?'<span class="tag">'+c.tag+'</span>':'')
  +'<span class="val">'+(c.w==='PS+'?(c.id==='plus3'?'3 mois':'12 mois'):euro(c.old).replace(',00',''))+'</span></div>'
  +'<h3>'+c.n+'</h3>'
  +'<div class="row"><div class="price">'+euro(c.p)+'<small>'+euro(c.old)+'</small></div>'
  +'<button class="add" data-add="'+c.id+'" aria-label="Ajouter">+</button></div></article>';
}).join('');

function save(){try{localStorage.setItem('sc_v6',JSON.stringify(cart));}catch(e){}}
function total(){return Object.keys(cart).reduce(function(s,k){return s+find(k).p*cart[k];},0);}
function render(){
  var keys=Object.keys(cart).filter(function(k){return cart[k]>0;});
  badge.textContent=keys.reduce(function(s,k){return s+cart[k];},0);
  if(!keys.length){cartEl.classList.add('hide');save();return;}
  cartEl.classList.remove('hide');
  itemsEl.innerHTML=keys.map(function(k){var c=find(k);
    return '<div class="ci"><span class="nm">'+c.n+'</span><span class="qty">'
    +'<button data-dec="'+k+'">−</button>'+cart[k]+'<button data-inc="'+k+'">+</button></span>'
    +'<span style="min-width:58px;text-align:right">'+euro(c.p*cart[k])+'</span></div>';}).join('');
  var s=total(),r=s*promo,t=s-r;
  linesEl.innerHTML='<div><span>Sous-total</span><span>'+euro(s)+'</span></div>'
  +(promo?'<div><span>Code promo −'+(promo*100)+' %</span><span>−'+euro(r)+'</span></div>':'')
  +'<div class="tot"><span>Total TTC</span><span>'+euro(t)+'</span></div>';
  payBtn.textContent='Payer '+euro(t);
  save();
}
function add(id){
  cart[id]=(cart[id]||0)+1;render();
  toast.textContent=find(id).n+' ajouté';toast.classList.add('on');
  clearTimeout(window.tT);window.tT=setTimeout(function(){toast.classList.remove('on');},1400);
}
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-add]'),i=e.target.closest('[data-inc]'),d=e.target.closest('[data-dec]'),m=e.target.closest('.m');
  if(a){add(a.getAttribute('data-add'));}
  else if(i){cart[i.getAttribute('data-inc')]++;render();}
  else if(d){var k=d.getAttribute('data-dec');cart[k]--;if(cart[k]<=0)delete cart[k];render();}
  else if(m){var all=document.querySelectorAll('.m');for(var j=0;j<all.length;j++){all[j].classList.remove('on');}m.classList.add('on');method=m.getAttribute('data-m');}
});
$('openCart').onclick=function(){
  var t=cartEl.classList.contains('hide')?$('catalogue'):cartEl;
  t.scrollIntoView({behavior:'smooth',block:'center'});
};
$('clear').onclick=function(){cart={};promo=0;render();$('ok').classList.remove('on');$('c-promo').value='';};
$('applyPromo').onclick=function(){
  var v=$('c-promo').value.trim().toUpperCase();
  if(v==='SHOPPY10'){promo=.10;render();toast.textContent='Code appliqué : −10 %';}
  else{promo=0;render();toast.textContent=v?'Code invalide':'Saisissez un code';}
  toast.classList.add('on');setTimeout(function(){toast.classList.remove('on');},1600);
};
payBtn.onclick=function(){
  var mail=$('c-mail').value.trim();err.classList.remove('on');
  if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(mail)){err.textContent='E-mail de livraison invalide.';err.classList.add('on');$('c-mail').focus();return;}
  var keys=Object.keys(cart);
  if(!DEMO&&keys.length===1&&STRIPE_LINKS[keys[0]]){location.href=STRIPE_LINKS[keys[0]]+'?prefilled_email='+encodeURIComponent(mail);return;}
  var tot=linesEl.querySelector('.tot span:last-child').textContent;
  var ref='SC-'+new Date().getFullYear()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
  $('ok').innerHTML='<b>Commande confirmée.</b><br>Référence '+ref+' · '+tot+' · '+method+'. Le code part vers '+mail+' dans quelques secondes.<br><span style="opacity:.75">Mode démo : aucun débit réel.</span>';
  $('ok').classList.add('on');
  cart={};promo=0;save();badge.textContent=0;
  itemsEl.innerHTML='<div class="empty">Commande envoyée. Panier vide.</div>';
  linesEl.innerHTML='';$('c-promo').value='';
  payBtn.disabled=true;payBtn.textContent='Commande payée';
  setTimeout(function(){payBtn.disabled=false;render();},1500);
};
$('send').onclick=function(){
  var nom=$('f-nom'),mail=$('f-mail'),msg=$('f-msg'),s=$('sent');
  if(!nom.value||!mail.value.includes('@')||msg.value.length<5){s.textContent='Nom, e-mail valide et message requis.';s.style.color='#b4342c';s.classList.add('on');return;}
  s.textContent='Message envoyé, merci '+nom.value.split(' ')[0]+'. Réponse sous 2 h en journée.';
  s.style.color='#0a5f54';s.classList.add('on');
  nom.value='';mail.value='';msg.value='';
};
$('news').onclick=function(){
  var m=$('mail');if(!m.value.includes('@')){m.focus();return;}
  m.value='';toast.textContent='Inscription confirmée.';toast.classList.add('on');
  setTimeout(function(){toast.classList.remove('on');},1700);
};
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.05});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  setTimeout(function(){document.querySelectorAll('.reveal:not(.in)').forEach(function(el){el.classList.add('in');});},400);
}
render();
