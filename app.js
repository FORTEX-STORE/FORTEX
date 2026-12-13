(function(){
"use strict";
var F=window.FORTEX||{wa:"",productos:[]};
var S={wa:F.wa||"",products:F.productos||[]};
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var okUrl=function(u){return /^fotos\/[\w.\-]+$/.test(u||"")?u:""};
var okHex=function(h){return /^#[0-9a-fA-F]{6}$/.test(h||"")?h:"#cccccc"};
var CATS=["Todos"].concat(["Mujer","Hombre","Unisex"].filter(function(c){return S.products.some(function(p){return p.c==c})}));
var cur="Todos",query="",sel={};
var norm=function(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")};
var ref=function(p){return "Ref. "+String(p.id).padStart(2,"0")};
var money=function(n){return n>0?"$"+Math.round(n).toLocaleString("es-CO"):""};
var waNum=function(){return String(S.wa||"").replace(/\D/g,"")};
var waGen=function(){return "https://wa.me/"+waNum()+"?text="+encodeURIComponent("Hola Fortex, quiero ver el catálogo y consultar tallas.")};
var waAsk=function(t){return "https://wa.me/"+waNum()+"?text="+encodeURIComponent("Buen día, Fortex. No encontré en el catálogo el modelo que busco"+(t?" ("+t+")":"")+". Quisiera solicitarles que lo consigan. Indico a continuación modelo, color y talla: ")};
var waLink=function(p,c){
  var t="Hola Fortex, me interesa el "+p.n+" ("+ref(p)+(p.colors.length>1&&c?", color "+c.n:"")+"). ¿Qué tallas tienen?";
  return "https://wa.me/"+waNum()+"?text="+encodeURIComponent(t);
};
var bg=function(h){return h.length>1?"linear-gradient(135deg,"+okHex(h[0])+" 50%,"+okHex(h[1])+" 50%)":okHex(h[0])};
var dots=function(p,i0){return p.colors.map(function(c,i){return '<button type="button" class="dot" data-i="'+i+'" aria-pressed="'+(i==i0)+'" aria-label="'+esc(c.n)+'" title="'+esc(c.n)+'" style="background:'+bg(c.h)+'"></button>'}).join("")};
var img0=function(c){return okUrl((c.imgs&&c.imgs[0])||"")};
var LOGO="fotos/logo.jpg";

function renderAll(){
  var ps=S.products;
  var hero=[11,9,3].map(function(i){return ps[i]}).filter(Boolean);
  var mos=(hero.length==3?hero:ps.slice(0,3)).map(function(p){return '<div><img src="'+img0(p.colors[0])+'" alt="" loading="lazy"></div>'}).join("");
  var wa=waNum();
  $("root").innerHTML=
   '<header class="top"><div class="w"><a href="#inicio" aria-label="Fortex"><img class="logo" src="'+LOGO+'" alt="Fortex"></a><nav><a href="#catalogo">Catálogo</a><a href="#solicitar">Solicitar modelo</a><a href="#pedir">Cómo pedir</a></nav><a class="cta" href="'+waGen()+'" target="_blank" rel="noopener">WhatsApp</a></div></header>'+
   '<section class="hero" id="inicio"><div class="w"><div><p class="eyebrow">Calzado deportivo y casual</p><h1>Pisa <em>fuerte</em> con Fortex.</h1><p class="lead">Tenis deportivos y casuales, cada modelo en varios colores. Elige el tuyo y pídelo por WhatsApp con tu talla.</p><div class="btns"><a class="cta" href="#catalogo">Ver catálogo</a><a class="btn2" href="#pedir">Cómo pedir</a></div></div><div class="mosaic">'+mos+'</div></div></section>'+
   '<section class="strip"><div class="w"><svg class="ic" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><p><b>¿No ve el modelo que busca?</b> Lo conseguimos para usted.</p><a class="cta2" href="'+waAsk("")+'" target="_blank" rel="noopener">Solicitar por WhatsApp</a></div></section>'+
   '<section class="cat" id="catalogo"><div class="w"><h2>Catálogo</h2><p class="sub">Toca un zapato para ver todos sus colores.</p><div class="bar"><div class="filters" id="f" role="group" aria-label="Filtrar por categoría"></div><input type="search" id="q" class="search" placeholder="Buscar zapato o color" aria-label="Buscar zapato o color"></div><div class="grid" id="g"></div></div></section>'+
   '<section class="ask-sec" id="solicitar"><div class="w"><div class="ask-box"><svg class="ic" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><div><h2>¿No encontró el modelo que busca?</h2><p>Contamos con una amplia red de proveedores y podemos conseguirlo para usted. Indíquenos el modelo, el color y la talla, y le confirmaremos la disponibilidad y el precio a la brevedad.</p></div><a class="cta2" href="'+waAsk("")+'" target="_blank" rel="noopener">Solicitar un modelo</a></div></div></section>'+
   '<section class="how" id="pedir"><div class="w"><h2>Pedir es fácil</h2><ol class="steps"><li><b>Elige tu modelo</b><span>Mira los colores disponibles y anota la referencia.</span></li><li><b>Escríbenos por WhatsApp</b><span>El botón de cada zapato abre el chat con tu elección ya escrita. Solo agrega tu talla.</span></li><li><b>Coordinamos pago y entrega</b><span>Te confirmamos disponibilidad y precio por el mismo chat.</span></li></ol><a class="cta" href="'+waGen()+'" target="_blank" rel="noopener">Escribir por WhatsApp</a></div></section>'+
   '<footer class="ft"><div class="w"><img class="logo" src="'+LOGO+'" alt="Fortex"><span>'+(wa?"WhatsApp: +"+esc(wa)+" · ":"")+'Las fotos son de referencia. Consulta tallas y colores disponibles.</span></div></footer>';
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
  var list=ps.filter(match);
  $("g").innerHTML=list.length?list.map(function(p){
    var i=sel[p.id]||0,c=p.colors[i]||p.colors[0],n=p.colors.length;
    return '<article class="card" data-id="'+p.id+'"><button type="button" class="ph" data-open="1" aria-label="Ver '+esc(p.n)+' en grande"><img src="'+img0(c)+'" alt="'+esc(p.n+" "+c.n)+'" loading="lazy">'+(n>1?'<span class="badge">'+n+' colores</span>':"")+'</button>'+
      '<div class="info"><div class="tag">'+esc(p.c)+'</div><div class="name">'+esc(p.n)+'</div><div class="ref">'+ref(p)+(n>1?" · "+esc(c.n):"")+'</div>'+
      (p.price>0?'<div class="price">'+money(p.price)+'</div>':'<div class="price none">Consulta el precio</div>')+
      (n>1?'<div class="sw">'+dots(p,i)+'</div><div class="more">Disponible en '+n+' colores</div>':"")+
      '<div class="sp"></div><a class="ask" href="'+waLink(p,c)+'" target="_blank" rel="noopener">Pedir por WhatsApp</a></div></article>';
  }).join(""):'<div class="empty"><p>No encontramos ese modelo en el catálogo.</p><a class="cta" href="'+waAsk(query)+'" target="_blank" rel="noopener">Solicitarlo por WhatsApp</a></div>';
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
