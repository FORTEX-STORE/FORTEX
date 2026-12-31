(function(){
"use strict";
var F=window.FORTEX||{wa:"",productos:[]};
var S={wa:F.wa||"",products:F.productos||[]};
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var okUrl=function(u){return /^fotos\/[\w.\-]+$/.test(u||"")?u:""};
var okHex=function(h){return /^#[0-9a-fA-F]{6}$/.test(h||"")?h:"#cccccc"};
var catIcon=function(c){var k=norm(c),p;
  if(/zapat|tenis|calzado/.test(k))p='<path d="M3 16c3 0 4-4 6-4l2 2c2 1 5 1 8 3v2H3z"/><path d="M3 20h18"/>';
  else if(/peluch|oso|muneco|juguet/.test(k))p='<circle cx="12" cy="13" r="6"/><circle cx="7" cy="6.5" r="2.4"/><circle cx="17" cy="6.5" r="2.4"/><circle cx="10" cy="12" r=".6"/><circle cx="14" cy="12" r=".6"/><path d="M11 15h2"/>';
  else if(/accesor|reloj|joya|gafa/.test(k))p='<circle cx="12" cy="12" r="5"/><path d="M12 9.5V12l1.8 1.2M9.5 7l.8-4h3.4l.8 4M9.5 17l.8 4h3.4l.8-4"/>';
  else if(/music|audio|sonido/.test(k))p='<path d="M9 17V6l10-2v11"/><circle cx="7" cy="17" r="2.4"/><circle cx="17" cy="15" r="2.4"/>';
  else p='<path d="m12 3 8 4v10l-8 4-8-4V7z"/><path d="m4 7 8 4 8-4M12 11v10"/>';
  return '<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
var ORD=(F.cats||[]).slice();S.products.forEach(function(p){if(p.c&&ORD.indexOf(p.c)<0)ORD.push(p.c)});
var CATS=["Todos"].concat(ORD.filter(function(c){return S.products.some(function(p){return p.c==c})}));
var cur="Todos",query="",sel={};
var norm=function(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")};
var ref=function(p){return "Ref. "+String(p.id).padStart(2,"0")};
var money=function(n){return n>0?"$"+Math.round(n).toLocaleString("es-CO"):""};
var waNum=function(){return String(S.wa||"").replace(/\D/g,"")};
var waGen=function(){return "https://wa.me/"+waNum()+"?text="+encodeURIComponent("Hola Everything Shop, quiero ver el catálogo y consultar disponibilidad.")};
var waAsk=function(t){return "https://wa.me/"+waNum()+"?text="+encodeURIComponent("Buen día, Everything Shop. No encontré en el catálogo el producto que busco"+(t?" ("+t+")":"")+". Quisiera solicitarles que lo consigan. Indico a continuación el producto y los detalles que necesito (color, talla o cantidad): ")};
var waLink=function(p,c){
  var t="Hola Everything Shop, me interesa el "+p.n+" ("+ref(p)+(p.colors.length>1&&c?", color "+c.n:"")+"). ¿Tienen disponibilidad?";
  var f=c&&c.imgs&&c.imgs[0]?okUrl(c.imgs[0]):"";
  if(f){try{t+="\n\nFoto: "+new URL(f,location.href).href}catch(e){}}
  return "https://wa.me/"+waNum()+"?text="+encodeURIComponent(t);
};
var bg=function(h){return h.length>1?"linear-gradient(135deg,"+okHex(h[0])+" 50%,"+okHex(h[1])+" 50%)":okHex(h[0])};
var dots=function(p,i0){return p.colors.map(function(c,i){return '<button type="button" class="dot" data-i="'+i+'" aria-pressed="'+(i==i0)+'" aria-label="'+esc(c.n)+'" title="'+esc(c.n)+'" style="background:'+bg(c.h)+'"></button>'}).join("")};
var img0=function(c){return okUrl((c.imgs&&c.imgs[0])||"")};
var LOGO="fotos/logo.png";

function renderAll(){
  var ps=S.products;
  var hero=[11,9,3].map(function(i){return ps[i]}).filter(Boolean);
  var mos=(hero.length==3?hero:ps.slice(0,3)).map(function(p){return '<div><img src="'+img0(p.colors[0])+'" alt="" loading="lazy"></div>'}).join("");
  var wa=waNum();
  $("root").innerHTML=
   '<header class="top"><div class="w"><a class="brand" href="#inicio" aria-label="Everything Shop"><img class="logo" src="'+LOGO+'" alt=""><span><b>EVERYTHING</b><i>SHOP</i></span></a><nav><a href="#catalogo">Catálogo</a><a href="#solicitar">Solicitar producto</a><a href="#pedir">Cómo pedir</a></nav><a class="cta" href="'+waGen()+'" target="_blank" rel="noopener">WhatsApp</a></div></header>'+
   '<section class="hero" id="inicio"><div class="w"><div class="copy"><p class="eyebrow">Envíos a todo el país</p><h1>Todo lo que buscas, <em>en un solo lugar.</em></h1><p class="lead">Zapatos, peluches, accesorios, música y mucho más. Elige lo que te gusta y pídelo por WhatsApp.</p><div class="btns"><a class="cta" href="#catalogo">Ver catálogo</a><a class="btn2" href="#pedir">Cómo pedir</a></div><ul class="trust"><li><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>Compra segura</li><li><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7.5" cy="17.5" r="1.7"/><circle cx="17.5" cy="17.5" r="1.7"/></svg>Envíos nacionales</li><li><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1" transform="rotate(45 17 7)"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>Variedad ilimitada</li></ul></div><div class="art"><img src="fotos/portada.jpg" alt="Caja abierta con productos variados: celulares, audífonos, reloj, gafas y más" width="689" height="756"></div></div></section>'+
   '<section class="cats" id="categorias" '+(ORD.length>1?'':'hidden')+'><div class="w"><h2>Compra por categoría</h2><div class="tiles" id="tl"></div></div></section>'+
   '<section class="strip"><div class="w"><svg class="ic" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><p><b>¿No ve el producto que busca?</b> Lo conseguimos para usted.</p><a class="cta2" href="'+waAsk("")+'" target="_blank" rel="noopener">Solicitar por WhatsApp</a></div></section>'+
   '<section class="cat" id="catalogo"><div class="w"><h2>Catálogo</h2><p class="sub">Toca un producto para ver todos sus colores.</p><div class="bar"><div class="filters" id="f" role="group" aria-label="Filtrar por categoría"></div><input type="search" id="q" class="search" placeholder="Buscar producto o color" aria-label="Buscar producto o color"></div><div class="grid" id="g"></div></div></section>'+
   '<section class="ask-sec" id="solicitar"><div class="w"><div class="ask-box"><svg class="ic" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><div><h2>¿No encontró el producto que busca?</h2><p>Contamos con una amplia red de proveedores y podemos conseguirlo para usted. Indíquenos qué producto necesita y los detalles que desee (color, talla o cantidad), y le confirmaremos la disponibilidad y el precio a la brevedad.</p></div><a class="cta2" href="'+waAsk("")+'" target="_blank" rel="noopener">Solicitar un producto</a></div></div></section>'+
   '<section class="how" id="pedir"><div class="w"><h2>Pedir es fácil</h2><ol class="steps"><li><b>Elige tu producto</b><span>Mira los colores disponibles y anota la referencia.</span></li><li><b>Escríbenos por WhatsApp</b><span>El botón de cada producto abre el chat con tu elección ya escrita. Solo agrega los detalles que necesites.</span></li><li><b>Coordinamos pago y entrega</b><span>Te confirmamos disponibilidad, precio y envío por el mismo chat.</span></li></ol><a class="cta" href="'+waGen()+'" target="_blank" rel="noopener">Escribir por WhatsApp</a></div></section>'+
   '<footer class="ft"><div class="w"><a class="brand" href="#inicio"><img class="logo" src="'+LOGO+'" alt=""><span><b>EVERYTHING</b><i>SHOP</i></span></a><span>'+(wa?"WhatsApp: +"+esc(wa)+" · ":"")+'Envíos a todo el país. Las fotos son de referencia; consulta disponibilidad.</span></div></footer>';
  $("q").addEventListener("input",function(e){query=norm(e.target.value);renderGrid()});
  renderGrid();
}
function match(p){
  if(cur!="Todos"&&p.c!=cur)return false;
  if(!query)return true;
  return norm(p.n+" "+p.colors.map(function(c){return c.n}).join(" ")).indexOf(query)>=0;
}
function renderGrid(){
  var ps=S.products;
  $("f").innerHTML=CATS.map(function(c){return '<button type="button" aria-pressed="'+(c==cur)+'" data-c="'+c+'">'+c+'<span>'+(c=="Todos"?ps.length:ps.filter(function(p){return p.c==c}).length)+'</span></button>'}).join("");
  $("f").hidden=CATS.length<3;
  var tl=$("tl");if(tl)tl.innerHTML=ORD.map(function(c){var pr=ps.filter(function(p){return p.c==c});if(!pr.length)return '<div class="tile soon"><div class="ic">'+catIcon(c)+'</div><span><b>'+esc(c)+'</b><i>Muy pronto</i></span></div>';var f=pr[0].colors[0];return '<button type="button" class="tile" data-c="'+esc(c)+'"><img src="'+img0(f)+'" alt="" loading="lazy"><span><b>'+esc(c)+'</b><i>'+pr.length+(pr.length==1?" producto":" productos")+'</i></span></button>'}).join("");
  var list=ps.filter(match);
  $("g").innerHTML=list.length?list.map(function(p){
    var i=sel[p.id]||0,c=p.colors[i]||p.colors[0],n=p.colors.length;
    return '<article class="card" data-id="'+p.id+'"><button type="button" class="ph" data-open="1" aria-label="Ver '+esc(p.n)+' en grande"><img src="'+img0(c)+'" alt="'+esc(p.n+" "+c.n)+'" loading="lazy">'+(n>1?'<span class="badge">'+n+' colores</span>':"")+'</button>'+
      '<div class="info"><div class="tag">'+esc(p.c)+'</div><div class="name">'+esc(p.n)+'</div><div class="ref">'+ref(p)+(n>1?" · "+esc(c.n):"")+'</div>'+
      (p.price>0?'<div class="price">'+money(p.price)+'</div>':'<div class="price none">Consulta el precio</div>')+
      (n>1?'<div class="sw">'+dots(p,i)+'</div><div class="more">Disponible en '+n+' colores</div>':"")+
      '<div class="sp"></div><a class="ask" href="'+waLink(p,c)+'" target="_blank" rel="noopener">Pedir por WhatsApp</a></div></article>';
  }).join(""):'<div class="empty"><p>No encontramos ese producto en el catálogo.</p><a class="cta" href="'+waAsk(query)+'" target="_blank" rel="noopener">Solicitarlo por WhatsApp</a></div>';
}
function openLb(p,ci,pi){
  var c=p.colors[ci],n=p.colors.length;
  $("lb").innerHTML='<div class="in"><img class="big" src="'+okUrl(c.imgs[pi])+'" alt="'+esc(p.n+" "+c.n)+'"><div class="cap"><b>'+esc(p.n)+'</b><span>'+ref(p)+(p.price>0?" · "+money(p.price):"")+'</span></div>'+
   (n>1?'<div class="cn">Color: <b>'+esc(c.n)+'</b></div><div class="ch">'+dots(p,ci)+'</div>':"")+
   (c.imgs.length>1?'<div class="th">'+c.imgs.map(function(m,j){return '<button type="button" data-p="'+j+'" aria-pressed="'+(j==pi)+'" aria-label="Foto '+(j+1)+'"><img src="'+okUrl(m)+'" alt=""></button>'}).join("")+'</div>':"")+
   '<div class="row"><a class="cta" href="'+waLink(p,c)+'" target="_blank" rel="noopener">Pedir por WhatsApp</a><button type="button" id="x">Cerrar</button></div></div>';
  $("lb").dataset.id=p.id;$("lb").dataset.c=ci;$("lb").hidden=false;$("x").focus();
}
function closeLb(){$("lb").hidden=true;renderGrid()}
document.addEventListener("click",function(e){
  var t=e.target;
  var fb=t.closest("#f button");if(fb){cur=fb.dataset.c;renderGrid();return}
  var tb=t.closest(".tile");if(tb){cur=tb.dataset.c;renderGrid();var cs=$("catalogo");if(cs)cs.scrollIntoView({behavior:"smooth"});return}
  var card=t.closest(".card");
  if(card&&!t.closest("#lb")){
    var p=S.products.find(function(x){return x.id==card.dataset.id});if(!p)return;
    var dot=t.closest(".dot");
    if(dot){sel[p.id]=+dot.dataset.i;renderGrid();return}
    if(t.closest("[data-open]"))openLb(p,sel[p.id]||0,0);
    return;
  }
  if(t.closest("#lb")){
    var q=S.products.find(function(x){return x.id==$("lb").dataset.id});
    if(t.id=="x"||t.classList.contains("in")||t.id=="lb"){closeLb();return}
    var d=t.closest(".dot");if(d&&q){sel[q.id]=+d.dataset.i;openLb(q,sel[q.id],0);return}
    var th=t.closest("[data-p]");if(th&&q)openLb(q,+$("lb").dataset.c,+th.dataset.p);
  }
});
addEventListener("keydown",function(e){if(e.key=="Escape"&&!$("lb").hidden)closeLb()});
renderAll();
})();
