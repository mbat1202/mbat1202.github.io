/* MARIART site scripts: the blocks that used to be inlined identically in every page (kept in their original order,
   each wrapped in try/catch so one failing block cannot stop the following ones). */
try{
(function(){var RU=Object.assign({"CRM Platform for Sales Management": "CRM-платформа для управления продажами", "[ about ]": "[ обо мне ]", "[ portfolio ]": "[ портфолио ]", "[ services ]": "[ услуги ]", "[ contacts ]": "[ контакты ]", "contacts": "КОНТАКТЫ", "Hello,": "Привет,", "I’m a": "я", "UI/UX": "UI/UX", "Designer": "дизайнер", "[ about me ]": "[ обо мне ]", "/ I design and build products from": "/ Я РАЗРАБАТЫВАЮ И СОЗДАЮ ПРОДУКТЫ", "start to finish,": "ОТ НАЧАЛА ДО КОНЦА,", "combining content /": "ОБЪЕДИНЯЯ КОНТЕНТ И ДИЗАЙН В ЦЕЛОСТНЫЙ ПОЛЬЗОВАТЕЛЬСКИЙ ОПЫТ /", "My process covers everything from shaping the idea and structuring content to designing interfaces and building fully working digital products ready for launch.": "Мой процесс как веб-дизайнера и UI/UX-специалиста включает всё — от проработки идеи и структуры контента до дизайна интерфейсов и разработки готовых к запуску цифровых продуктов.", "Content Creation": "Создание контента", "I create clear and structured content that supports the design and improves user experience. This includes writing, organizing information, and shaping the message so that it aligns with the visual and functional goals of a digital product.": "Я создаю структурированный контент, который поддерживает дизайн и улучшает пользовательский опыт. Это включает написание текстов, организацию информации и формирование сообщения так, чтобы оно соответствовало визуальным и функциональным целям продукта.", "Web Design": "Веб-дизайн", "The web design process starts with understanding the project goals, target audience, and structure of the product. I create wireframes to define layout and hierarchy, then develop high-fidelity designs tailored to business goals.": "Процесс веб-дизайна начинается с анализа целей проекта, целевой аудитории и структуры продукта. Далее я создаю вайрфреймы для проработки композиции и иерархии, после чего разрабатываю детализированные макеты с учётом бизнес-задач.", "Product Development": "Разработка продукта", "At the development stage, the design becomes a fully working digital product — a website, a web service or an app. I build it myself — responsive layouts, interactions and animations — and make sure it works everywhere.": "На этапе разработки дизайн превращается в работающий цифровой продукт — сайт, веб-сервис или приложение. Я собираю его самостоятельно — адаптивная вёрстка, интерактивность и анимации — и проверяю работу на всех устройствах.", "[ design directions ]": "[ направления дизайна ]", "What I work with": "С ЧЕМ Я РАБОТАЮ", "Posters & print design": "Печатные материалы", "I design posters and print materials with strong visual composition.": "Я создаю постеры и печатные материалы с сильной визуальной композицией.", "Logo design": "Дизайн логотипа", "I design logos that communicate brand personality and stand out visually.": "Я создаю логотипы, которые передают характер бренда и выделяются визуально.", "Web design": "Веб-дизайн", "I create clean and modern layouts for websites, web services and apps, focused on structure and visual clarity.": "Я создаю чистые и современные макеты сайтов, веб-сервисов и приложений, ориентированные на структуру и визуальную ясность.", "Brand identity": "Айдентика бренда", "I develop brand identities with a consistent visual direction, making them memorable.": "Я создаю айдентику брендов с цельной визуальной системой, которая помогает им выделяться и оставаться в памяти аудитории.", "Banners & advertising": "Баннеры и реклама", "I create banners and promotional visuals with a focus on attention and clarity.": "Я создаю баннеры и рекламные визуалы, уделяя особое внимание привлечению внимания и визуальной ясности.", "Product design": "Продуктовый дизайн", "I design digital products and interfaces — from user flows to polished, consistent screens.": "Я проектирую цифровые продукты и интерфейсы — от пользовательских сценариев до готовых экранов.", "[ selected projects ]": "[ избранные проекты ]", "Explore my works": "ПОСМОТРЕТЬ МОИ РАБОТЫ", "Product page design": "Дизайн страницы товара", "Bakery homepage design": "Дизайн главной страницы пекарни", "[ socials ]": "[ социальные сети ]", "Let’s connect": "Присоединяйтесь", "on social media": "к моим соцсетям", "I’m available for freelance projects, contract work, and outsourcing.": "Я открыта к фриланс-проектам, контрактному сотрудничеству и аутсорсу.", "Discuss": "Обсудить", "your idea": "проект", "Send": "Отправить", "send": "отправить", "[ language ]": "[ язык ]", "Explore more projects": "ПОСМОТРЕТЬ БОЛЬШЕ ПРОЕКТОВ", "discuss your idea": "связаться со мной"},window.RU_EXTRA||{});var ATTR={"[ name ]": "[ имя ]", "[ phone ]": "[ номер телефона ]", "[ message ]": "[ сообщение ]", "[ email, optional ]": "[ email, необязательно ]", "[ comment, optional ]": "[ комментарий, необязательно ]"};var nodes=[];var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p||p.nodeName==="SCRIPT"||p.nodeName==="STYLE"||(p.closest&&p.closest("dialog")))return NodeFilter.FILTER_REJECT;return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});while(w.nextNode()){nodes.push({n:w.currentNode,orig:w.currentNode.nodeValue});}window.__langNodes=nodes;var inputs=[].slice.call(document.querySelectorAll("[placeholder]")).map(function(el){return {el:el,orig:el.getAttribute("placeholder")};});function apply(lang){nodes.forEach(function(o){var k=o.orig.trim();var t=(lang==="ru"&&RU[k])?RU[k]:null;if(t){o.n.nodeValue=o.orig.match(/^\s*/)[0]+t+o.orig.match(/\s*$/)[0];}else{o.n.nodeValue=o.orig;}});inputs.forEach(function(o){o.el.setAttribute("placeholder",(lang==="ru"&&ATTR[o.orig])?ATTR[o.orig]:o.orig);});document.documentElement.setAttribute("data-lang",lang);document.documentElement.lang=lang;try{var _po=window.__pageOg;if(_po){var _l=lang==="ru"&&_po.ru?_po.ru:_po.en;var _ogm=document.querySelector('meta[property="og:title"]');var _twm=document.querySelector('meta[name="twitter:title"]');var _ogd=document.querySelector('meta[property="og:description"]');var _twd=document.querySelector('meta[name="twitter:description"]');if(_ogm&&_l.title)_ogm.setAttribute("content",_l.title);if(_twm&&_l.title)_twm.setAttribute("content",_l.title);if(_ogd&&_l.desc)_ogd.setAttribute("content",_l.desc);if(_twd&&_l.desc)_twd.setAttribute("content",_l.desc);}}catch(_){}document.querySelectorAll("[data-setlang]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-setlang")===lang));});try{var _sel=lang==="ru"?".hm-title.ru97 .ln,.mh-title.ru-only .ln":".hm-title:not(.ru97) .ln,.mh-title.en-only .ln";var _lns=[].slice.call(document.querySelectorAll(_sel));var _needReset=_lns.filter(function(e){return !e._lnDone});if(_needReset.length){_needReset.forEach(function(e){e.style.animation="none"});void document.body.offsetWidth;_needReset.forEach(function(e){e.style.animation="";e._lnDone=true});}var _done=_lns.filter(function(e){return e._lnDone&&!_needReset.includes(e)});_done.forEach(function(e){if(parseFloat(getComputedStyle(e).opacity)<0.9)e.style.opacity="1"});}catch(_){}}document.querySelectorAll("[data-setlang]").forEach(function(b){b.addEventListener("click",function(){apply(b.getAttribute("data-setlang"));});});var q=new URLSearchParams(location.search).get("lang");window.__applyLang=apply;apply((q||(function(){try{return localStorage.getItem("mariart-lang")}catch(e){return null}})()||navigator.language||"en").toLowerCase().indexOf("ru")===0?"ru":"en");})();
}catch(e){if(window.console)console.error(e)}
try{
document.querySelectorAll("[data-langtoggle]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();var cur=document.documentElement.getAttribute("data-lang");var other=document.querySelector("[data-setlang]:not([data-setlang=\""+cur+"\"])");if(other){other.click();}});});
}catch(e){if(window.console)console.error(e)}
try{
(function(){function place(c){var p=c.querySelector(".lgpill"),a=c.querySelector(".lg[aria-pressed=\"true\"]");if(!p||!a)return;p.style.width=a.offsetWidth+"px";p.style.transform="translateX("+a.offsetLeft+"px)";}function all(){document.querySelectorAll(".lgw,.m-lgw").forEach(place);}new MutationObserver(all).observe(document.body,{attributes:true,subtree:true,attributeFilter:["aria-pressed"]});addEventListener("load",all);addEventListener("resize",all);all();})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){var d=document.querySelector("#contact");if(!d||!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){document.querySelectorAll(".dl").forEach(function(l,i){setTimeout(function(){l.classList.add("drawn");},i*450);});io.disconnect();}});},{threshold:.3});io.observe(d);})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){document.querySelectorAll(".f-big,.m-big").forEach(function(el){var t=el.textContent.trim();el.setAttribute("aria-label",t);el.textContent="";for(var i=0;i<t.length;i++){var s=document.createElement("span");s.className="lt";s.setAttribute("aria-hidden","true");s.textContent=t[i];s.style.setProperty("--x",((Math.random()*2-1)*420).toFixed(0)+"px");s.style.setProperty("--y",((Math.random()*2-1)*260).toFixed(0)+"px");s.style.setProperty("--r",((Math.random()*2-1)*35).toFixed(0)+"deg");s.style.setProperty("--d",(i*0.12+Math.random()*0.1).toFixed(2)+"s");el.appendChild(s);}if(!("IntersectionObserver" in window)){el.classList.add("in");return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){el.classList.add("in");io.disconnect();}});},{threshold:.4});io.observe(el);});})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){if(!("IntersectionObserver" in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target);}});},{threshold:.5});document.querySelectorAll(".hl,.m-hl").forEach(function(el){io.observe(el);});})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
var busy=false;
function skip(o){var p=o.n&&o.n.parentNode;if(!p)return true;if(p.closest&&p.closest(".f-big,.m-big,[data-setlang],[data-langtoggle],.hl,.m-hl,.hlt"))return true;var r=p.getBoundingClientRect();return r.width===0&&r.height===0;}
function split(o,cls){var n=o.n;o.shown=n.nodeValue;var t=n.nodeValue,arr=[],f=document.createElement("span");f.className="lsw";
 var wd=null;for(var i=0;i<t.length;i++){if(/\s/.test(t[i])){var sp=document.createTextNode(t[i]);f.appendChild(sp);arr.push(sp);wd=null;continue;}if(!wd){wd=document.createElement("span");wd.className="lwd";f.appendChild(wd);}var s=document.createElement("span");s.className=cls;s.textContent=t[i];s.style.setProperty("--d",Math.min(i*0.015,0.7).toFixed(3)+"s");wd.appendChild(s);arr.push(s);}
 n.parentNode.replaceChild(f,n);o.spans=arr;o.wrap=f;o.n=null;}
function restore(o,text){var w=o.wrap;var t=document.createTextNode(text);if(w&&w.parentNode){w.parentNode.insertBefore(t,w);w.parentNode.removeChild(w);}o.spans=null;o.wrap=null;o.n=t;}
function run(lang){
 var list=window.__langNodes;if(!list||busy)return;
 if(document.documentElement.getAttribute("data-lang")===lang)return;
 busy=true;var outs=[];
 list.forEach(function(o){if(!skip(o)){split(o,"lo");outs.push(o);}});
 setTimeout(function(){
  outs.forEach(function(o){restore(o,o.shown);});
  window.__applyLang(lang);
  outs.forEach(function(o){o.next=o.n.nodeValue;split(o,"li");});
  setTimeout(function(){outs.forEach(function(o){restore(o,o.next);});busy=false;},1050);
 },1000);
}
document.addEventListener("click",function(e){
 var b=e.target&&e.target.closest?e.target.closest("[data-setlang]"):null;if(!b)return;
 e.stopImmediatePropagation();run(b.getAttribute("data-setlang"));
},true);
})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
if(!document.getElementById("slt"))return;
var vw=document.getElementById("slv"),items=[].slice.call(document.getElementById("slt").children),n=items.length,SW=870,G=20,cur=0,sx=null;
var prevK=items.map(function(){return 0;});var dots=document.createElement("div");dots.className="sl-dots";document.querySelector(".sl-arrows").appendChild(dots);items.forEach(function(_,j){var d=document.createElement("button");d.type="button";d.className="sl-dot";d.setAttribute("aria-label","Work "+(j+1));d.addEventListener("click",function(){go(j);});dots.appendChild(d);});
var moved=false;function dist(j){var x=(j-cur)%n;if(!moved)return (x+n)%n;if(x>n/2)x-=n;if(x<-n/2)x+=n;return x;}
function place(animate){var c=vw.clientWidth/2;items.forEach(function(it,j){var k=dist(j);var x=c+k*(SW+G)-SW/2;var jump=Math.abs(k-prevK[j])>1;
 it.style.transition=(!animate||jump)?"none":"";it.style.transform="translateX("+x+"px)";it.classList.toggle("is-active",k===0);prevK[j]=k;});[].forEach.call(dots.children,function(d,j){d.classList.toggle("on",j===cur);});}
var timer=null,hov=false,reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function stopAuto(){if(timer){clearInterval(timer);timer=null;}}function startAuto(){stopAuto();if(!hov&&!reduce)timer=setInterval(function(){if(Date.now()<(window.__slPause||0))return;go(cur+1);},2500);}function go(k){moved=true;cur=((k%n)+n)%n;place(true);startAuto();}
document.querySelector(".sl-prev").addEventListener("click",function(){go(cur-1);});
document.querySelector(".sl-next").addEventListener("click",function(){go(cur+1);});
items.forEach(function(it,j){it.addEventListener("click",function(e){if(j!==cur){e.preventDefault();go(j);}});});
/* mouse drag / touch swipe: the slides are links, so a drag must not start the browser's own link drag (ghost image)
   and must not end in a click that opens the project; a horizontal trackpad swipe turns the slider instead of scrolling the page */
var dragged=false;
vw.addEventListener("dragstart",function(e){e.preventDefault();});
vw.addEventListener("pointerdown",function(e){sx=e.clientX;dragged=false;});
vw.addEventListener("pointermove",function(e){if(sx!==null&&Math.abs(e.clientX-sx)>8)dragged=true;});
vw.addEventListener("pointerup",function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>60){go(dx<0?cur+1:cur-1);}});
vw.addEventListener("pointercancel",function(){sx=null;});
vw.addEventListener("click",function(e){if(dragged){e.preventDefault();e.stopPropagation();dragged=false;}},true);
var wl=0;vw.addEventListener("wheel",function(e){if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();var t=Date.now();if(t-wl<700||Math.abs(e.deltaX)<12)return;wl=t;go(e.deltaX>0?cur+1:cur-1);},{passive:false});
window.addEventListener("resize",function(){place(false);});
place(false);
vw.addEventListener("mouseenter",function(){hov=true;stopAuto();});vw.addEventListener("mouseleave",function(){hov=false;startAuto();});/* autoplay starts only once the slider is on screen, so the first slide is seen at the left edge */if("IntersectionObserver" in window){var sio=new IntersectionObserver(function(es){if(es[0].isIntersecting){sio.disconnect();startAuto();}},{threshold:.4});sio.observe(vw);}else startAuto();})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
function fit(){var el=document.querySelector(".m-big");if(!el||!el.offsetParent)return;var w=el.clientWidth;if(!w)return;
 el.style.fontSize="100px";var tw=0;[].forEach.call(el.children,function(c){tw+=c.offsetWidth;});
 if(tw>0)el.style.fontSize=(100*w/tw).toFixed(2)+"px";}
fit();window.addEventListener("resize",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
function fitHero(){var hero=document.querySelector(".m-hero");if(!hero||!hero.offsetParent)return;
 var t=[].slice.call(document.querySelectorAll(".m-title"));if(!t.length)return;
 t.forEach(function(e){e.style.fontSize="";});
 var avail=hero.clientWidth-40,w=0;
 document.querySelectorAll(".m-title .ln").forEach(function(s){if(s.offsetWidth>w)w=s.offsetWidth;});
 var fs=parseFloat(getComputedStyle(t[0]).fontSize);
 if(w>avail&&w>0){var k=avail/w*0.98;t.forEach(function(e){e.style.fontSize=(fs*k).toFixed(2)+"px";});}
}
var hero=document.querySelector(".m-hero");
if(hero)new MutationObserver(fitHero).observe(hero,{childList:true,characterData:true,subtree:true});
window.addEventListener("resize",fitHero);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitHero);
fitHero();
})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){var vs=document.querySelectorAll("video.dc-wave, video.m-wave");vs.forEach(function(v){function s(){v.playbackRate=0.5;}s();v.addEventListener("loadedmetadata",s);v.addEventListener("play",s);});})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){var s=document.getElementById("socials");if(!s){return;}
  var done=false;
  function show(){if(done)return;done=true;s.classList.add("draw");}
  if(!("IntersectionObserver" in window)){show();return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting||(e.boundingClientRect&&e.boundingClientRect.bottom<0)){show();io.disconnect();}
  });},{threshold:0.1});
  io.observe(s);
  /* sweep: if IO never fires (fast scroll, jump to anchor) show after idle */
  var sw=0;
  function sweep(){sw=0;if(done)return;var r=s.getBoundingClientRect();if(r.bottom<0||r.top<innerHeight*1.1)show();}
  function q(ms){if(!sw)sw=setTimeout(sweep,ms||180);}
  ['scroll','scrollend','resize','focus','pageshow'].forEach(function(t){addEventListener(t,function(){q(180)},{passive:true})});
  [600,1500,3500].forEach(function(t){setTimeout(function(){q(0)},t)});
})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
function fit(){document.querySelectorAll(".soc").forEach(fit1);}function fit1(S){var tg=S.querySelector(".soc-tg"),h1=S.querySelector(".soc-h1"),h2=S.querySelector(".soc-h2");if(!tg||!h1||!tg.offsetParent)return;
 [h1,h2].forEach(function(h){if(h)h.style.fontSize="";});
 var t=tg.getBoundingClientRect(),gap=24*(t.width/249);
 var r1=h1.getBoundingClientRect();var room=t.left-gap-r1.left;
 if(r1.width>room&&room>0){var fs=parseFloat(getComputedStyle(h1).fontSize);h1.style.fontSize=(fs*room/r1.width).toFixed(2)+"px";}
 if(h2){var r2=h2.getBoundingClientRect();var stop=tg.parentElement.getBoundingClientRect().right-gap*2;if(r2.right>stop){var f2=parseFloat(getComputedStyle(h2).fontSize);h2.style.fontSize=(f2*(stop-r2.left)/r2.width).toFixed(2)+"px";}}
}
window.addEventListener("load",fit);window.addEventListener("resize",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
new MutationObserver(function(){setTimeout(fit,50);}).observe(document.documentElement,{attributes:true,attributeFilter:["data-lang"]});
fit();})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){function f(){document.querySelectorAll(".m-circles").forEach(function(c){var w=c.clientWidth;if(w)c.style.setProperty("--k",(w/360).toFixed(4));});}f();addEventListener("resize",f);addEventListener("load",f);})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){function f(){var d=document.querySelector(".m-d");if(!d||!d.offsetParent)return;d.style.fontSize="";var w=d.parentNode.clientWidth-24,s=d.scrollWidth;var r=document.createRange();r.selectNodeContents(d);var tw=r.getBoundingClientRect().width/(parseFloat(document.body.style.zoom)||1);if(tw>w){d.style.fontSize=(57*w/tw).toFixed(2)+"px";}}f();addEventListener("resize",f);if(document.fonts)document.fonts.ready.then(f);new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:["data-lang"]});})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){function f(){document.querySelectorAll(".m-soct").forEach(function(c){var w=c.clientWidth;if(w)c.style.setProperty("--ks",(w/1920).toFixed(5));});}f();addEventListener("resize",f);addEventListener("load",f);})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
  /* Liquid holographic glass for the "discuss" blobs.
     Same layout, sizes, shapes and drift as the original cell blobs (8 circles merged into one liquid shape per blob,
     plus small droplets); only the material changes: a refractive dome with dispersion, a pearly thin film,
     soft studio reflections. Falls back to the original 2D look when WebGL is not available. */
  var FS1=[
  "#ifdef GL_FRAGMENT_PRECISION_HIGH",
  "precision highp float;",
  "#else",
  "precision mediump float;",
  "#endif",
  "uniform vec2 R;uniform float N;uniform vec3 C[48];uniform float T;",
  "float SC;",
  "float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}",
  "/* flat glass drops: squashed spheres, merged into one liquid mass wherever they come close */",
  "float map(vec3 p){",
  "  float d=1e3;",
  "  for(int i=0;i<48;i++){",
  "    if(float(i)>=N)break;",
  "    vec3 c=C[i];",
  "    vec3 q=p-vec3((c.x-.5*R.x)*SC,(.5*R.y-c.y)*SC,0.);",
  "    float s=length(vec3(q.xy,q.z*3.0))-c.z*SC;",
  "    d=smin(d,s,.34);",
  "  }",
  "  return d+.004*sin(p.x*5.+T*.8)*sin(p.y*4.-T*.6);",
  "}",
  "vec3 nrm(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}",
  "float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
  "float vnoise(vec2 p){",
  "  vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);",
  "  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);",
  "}",
  "/* a bright studio seen through the glass: soft grey floor, a few pale-blue / pink light strips and soft grey flags */",
  "vec3 room(vec3 d){",
  "  float up=d.y*.5+.5;",
  "  vec3 b=mix(vec3(.93,.94,.97),vec3(1.),smoothstep(.05,.8,up));",
  "  float b1=smoothstep(.20,.0,abs(d.x*.9+d.y*.5+.12)-.06);",
  "  float b2=smoothstep(.20,.0,abs(d.x*.8-d.y*.6-.52)-.05);",
  "  float b3=smoothstep(.16,.0,abs(d.x*.5+d.y*.9-.58)-.03);",
  "  b=mix(b,vec3(.55,.57,.68),clamp(b1+b2+b3*.7,0.,1.)*.55);",
  "  return b;",
  "}",
  "vec3 envT(vec3 d){",
  "  float dev=1.+d.z;",
  "  return mix(vec3(1.),room(d),smoothstep(.015,.20,dev));",
  "}",
  "void main(){",
  "  SC=2.856/R.y;",
  "  vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);",
  "  float md=1e3;",
  "  for(int i=0;i<48;i++){",
  "    if(float(i)>=N)break;",
  "    vec3 c=C[i];",
  "    md=min(md,length(fc-c.xy)-c.z);",
  "  }",
  "  md*=SC;",
  "  if(md>.14){gl_FragColor=vec4(0.);return;}",
  "",
  "  vec3 ro=vec3((fc.x-.5*R.x)*SC,(.5*R.y-fc.y)*SC,.45);",
  "  vec3 rd=vec3(0.,0.,-1.);",
  "  float t=0.,tm=0.,mind=1e3;bool hit=false;",
  "  for(int i=0;i<44;i++){",
  "    float d=map(ro+rd*t);",
  "    if(d<mind){mind=d;tm=t;}",
  "    if(d<.002){hit=true;break;}",
  "    t+=max(d*.30,.003);",
  "    if(t>.95)break;",
  "  }",
  "  float cov=hit?1.:1.-smoothstep(.002,.002+SC*1.5,mind);",
  "  if(cov<=.003){gl_FragColor=vec4(0.);return;}",
  "",
  "  vec3 p=ro+rd*tm;",
  "  vec3 n=nrm(p);",
  "  float ndv=clamp(n.z,0.,1.);",
  "  float a1=1.-ndv;",
  "  float F=.03+.97*pow(a1,3.);",
  "",
  "  /* flat bottom, curved top: three indices -> real dispersion wherever the bent view meets a contrast edge (as in the coil) */",
  "  vec3 nb=vec3(0.,0.,-1.);",
  "  vec3 r0=refract(rd,n,1./1.38),r1=refract(rd,n,1./1.50),r2=refract(rd,n,1./1.66);",
  "  vec3 o0=refract(r0,-nb,1.38);if(dot(o0,o0)<.01)o0=reflect(r0,nb);",
  "  vec3 o1=refract(r1,-nb,1.50);if(dot(o1,o1)<.01)o1=reflect(r1,nb);",
  "  vec3 o2=refract(r2,-nb,1.66);if(dot(o2,o2)<.01)o2=reflect(r2,nb);",
  "  vec3 col=vec3(envT(normalize(o0)).r,envT(normalize(o1)).g,envT(normalize(o2)).b);",
  "",
  "  vec3 rr=reflect(rd,n);",
  "  col=mix(col,room(rr),F*.55);",
  "",
  "  /* iridescence: slow pearly thin-film colour over the whole body, stronger on the bends */",
  "  float tau=vnoise(p.xy*1.5+vec2(T*.05,-T*.04));",
  "  float tau2=vnoise(p.xy*3.2-vec2(T*.03,T*.06)+9.1);",
  "  float ph=a1*.9+tau*1.0+tau2*.35+n.x*.55+n.y*.40+T*.03;",
  "  float c1=.5+.5*cos(6.28318*ph),c2=.5+.5*cos(6.28318*(ph+.33));",
  "  vec3 film=mix(mix(vec3(1.,.62,.84),vec3(.74,.64,1.),c1),vec3(.58,.78,1.),c2);",
  "  film=mix(vec3(1.),film,.92);",
  "  float fk=.55+.45*smoothstep(.08,.90,a1);",
  "  col=mix(col,film*(.55+.45*col),fk);",
  "  /* a little cool light on the very rim instead of a dark line */",
  "  col=mix(col,col*vec3(.94,.96,1.),smoothstep(.85,1.,a1)*.4);",
  "",
  "  col=clamp(col,0.,1.);",
  "  vec3 ink=1.-col;float il=dot(ink,vec3(.3333));ink*=1.-.72*smoothstep(.04,.24,il);col=1.-ink;",
  "  gl_FragColor=vec4(col*cov,cov);",
  "}"
  ].join('\n');
  var FS2=[
  "#ifdef GL_FRAGMENT_PRECISION_HIGH",
  "precision highp float;",
  "#else",
  "precision mediump float;",
  "#endif",
  "uniform sampler2D U;uniform vec2 TX;uniform vec2 RR;uniform float BR;uniform float GA;uniform float FILL;uniform float AMP;",
  "/* blur + grain + conversion to a transparent canvas (the page behind is white, so the result is exact) */",
  "void main(){",
  "  vec2 uv=gl_FragCoord.xy/RR;",
  "  vec4 acc=vec4(0.);float ws=0.;",
  "  for(int i=0;i<28;i++){",
  "    float fi=float(i);",
  "    float r=sqrt((fi+.5)/28.);",
  "    float an=fi*2.39996;",
  "    vec2 o=vec2(cos(an),sin(an))*r*BR*TX;",
  "    float w=exp(-r*r*2.2);",
  "    acc+=texture2D(U,uv+o)*w;ws+=w;",
  "  }",
  "  acc/=ws;",
  "  float A=clamp(acc.a,0.,1.);",
  "  vec3 c=acc.rgb+(1.-A);",
  "  /* about 5% black inside the bubbles */",
  "  c*=1.-FILL*smoothstep(0.,.8,A);",
  "  /* fine film grain, symmetrical, only where there is glass */",
  "  float n1=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));",
  "  float n2=fract(52.9829189*fract(dot(gl_FragCoord.yx+vec2(31.7,17.3),vec2(.06711056,.00583715))));",
  "  float g=(n1+n2)-1.;",
  "  c+=g*GA*smoothstep(0.,.55,A);",
  "  c=clamp(c,0.,1.);",
  "  float a=clamp(1.-min(c.r,min(c.g,c.b)),0.,1.);",
  "  vec3 pre=max(c-(1.-a),0.);",
  "  gl_FragColor=vec4(min(pre,vec3(a))*AMP,a*AMP);",
  "}"
  ].join('\n');
  var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

  function compile(gl,fsSrc){
    function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){if(window.console)console.error(gl.getShaderInfoLog(s));return null}return s}
    var v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,fsSrc); if(!v||!f)return null;
    var p=gl.createProgram();gl.attachShader(p,v);gl.attachShader(p,f);gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
    return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null;
  }
  var ok=null;
  function probe(){
    if(ok!==null)return ok;
    try{var c=document.createElement('canvas'),g=c.getContext('webgl');ok=!!(g&&compile(g,FS1)&&compile(g,FS2))}catch(e){ok=false}
    return ok;
  }

  function rnd(a,b){return a+Math.random()*(b-a)}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Glass bubbles over the whole block. They drift on their own, merge into one another and part again; no pointer reaction.
     Pass 1 draws the glass into a small texture, pass 2 blurs it a little, darkens it ~5%, adds film grain. */
  window.GlassBlobs=function(cv){
    if(cv.getAttribute('data-pal')==='wave'||!probe())return false;
    var host=cv.parentNode, mob=cv.classList.contains('m-blobs');
    if(mob){cv.style.display='none';return true}   /* phone / tablet: a plain block, no blobs */
    var gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'default'});
    if(!gl)return false;
    var BLUR=3.2, FILL=0, GRAIN=0, AMP=1.9;           /* blur radius in css px, black fill, grain strength */
    function zf(){var z=parseFloat(getComputedStyle(document.body).zoom);return z>0?z:1}
    function dev(){return Math.min((window.devicePixelRatio||1)*zf(),1)}
    var Q=1, QMIN=.4;
    var cw=0,ch=0,W=0,H=0,FW=0,FH=0,k=1, sph=[], allSph=[], vis=true, p1=null,p2=null, u1={},u2={}, tex=null, fbo=null, arr=new Float32Array(48*3);

    function init(){
      p1=compile(gl,FS1);p2=compile(gl,FS2); if(!p1||!p2){p1=null;return}
      var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      ['R','N','C','T'].forEach(function(n){u1[n]=gl.getUniformLocation(p1,n)});
      ['U','TX','RR','BR','GA','FILL','AMP'].forEach(function(n){u2[n]=gl.getUniformLocation(p2,n)});
      tex=gl.createTexture();fbo=gl.createFramebuffer();
      gl.disable(gl.BLEND);
    }
    function buffer(){
      if(!cw||!p1)return;
      var d=dev();
      W=Math.max(60,Math.round(cw*d));H=Math.max(60,Math.round(ch*d));
      if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
      var sr=d*.5*Q;
      FW=Math.max(48,Math.round(cw*sr));FH=Math.max(48,Math.round(ch*sr));k=FW/cw;
      gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,FW,FH,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    }
    function layout(){
      var w=cv.clientWidth||host.clientWidth,h=cv.clientHeight||host.clientHeight; if(!w||!h)return;
      if(cw&&Math.abs(w-cw)<2&&Math.abs(h-ch)<2)return;
      cw=w;ch=h;zones();
      /* a loose grid of bubbles covering the whole block; each drifts around its place, so neighbours meet and merge */
      var cell=mob?150:330, nx=Math.max(2,Math.ceil(cw/cell)), ny=Math.max(2,Math.ceil(ch/(cell*1.02))), sx=cw/nx, sy=ch/ny;
      bandSeed=[];for(var sd=0;sd<80;sd++)bandSeed.push(Math.random());
      allSph=[];
      for(var gy=0;gy<ny;gy++)for(var gx=0;gx<nx;gx++){
        var big=Math.random()<.30;
        allSph.push({x:(gx+.5)*sx+rnd(-.28,.28)*sx, y:(gy+.5)*sy+rnd(-.28,.28)*sy,
          r:Math.min(sx,sy)*(big?rnd(.24,.36):rnd(.14,.24)),
          ax:sx*rnd(.35,.85), ay:sy*rnd(.35,.85),
          fx:rnd(.05,.13)*(Math.random()<.5?-1:1), fy:rnd(.05,.13)*(Math.random()<.5?-1:1),
          px:rnd(0,6.28), py:rnd(0,6.28), fr:rnd(.08,.2), pr:rnd(0,6.28)});
      }
      for(var i=0;i<(mob?4:8)&&allSph.length<46;i++){var m=Math.min(sx,sy);
        allSph.push({x:rnd(.03,.97)*cw,y:rnd(.03,.97)*ch,r:m*rnd(.06,.12),ax:sx*rnd(.5,1),ay:sy*rnd(.5,1),
          fx:rnd(.08,.18)*(Math.random()<.5?-1:1),fy:rnd(.08,.18)*(Math.random()<.5?-1:1),px:rnd(0,6.28),py:rnd(0,6.28),fr:rnd(.1,.25),pr:rnd(0,6.28)});}
      var m2=Math.min(sx,sy);
      for(var e=0;e<(mob?24:70);e++)allSph.push({x:rnd(.02,.98)*cw,y:rnd(.03,.97)*ch,r:m2*rnd(.30,.56),ax:sx*rnd(.25,.6),ay:sy*rnd(.25,.6),
        fx:rnd(.05,.13)*(Math.random()<.5?-1:1),fy:rnd(.05,.13)*(Math.random()<.5?-1:1),px:rnd(0,6.28),py:rnd(0,6.28),fr:rnd(.08,.2),pr:rnd(0,6.28)});
      for(var a=allSph.length-1;a>0;a--){var b=Math.floor(Math.random()*(a+1)),t=allSph[a];allSph[a]=allSph[b];allSph[b]=t}
      applyZones();buffer();
    }

    /* PROTECTED ZONE: the heading, the form fields, the consent text and the button (one box), plus the two side labels.
       No bubble may overlap, touch or pass behind them: bubbles live in the empty areas at the sides and corners, and
       near the zone they smoothly turn away, slow down and shrink a little. Readability always wins over the animation. */
    var Z=[], MARG=mob?24:56, FEATH=mob?36:90, EXTRA=12, bandSeed=[], bandSph=[];
    function zones(){
      Z=[];var cr=cv.getBoundingClientRect();if(!cr.width||!cr.height||!cw)return;
      var sx=cw/cr.width, sy=ch/cr.height, els=host.querySelectorAll('h1,h2,h3,p,label,input,textarea,button,select,a,.dc-mail,.dc-year'),
          cx0=1e9,cy0=1e9,cx1=-1e9,cy1=-1e9,any=false,side=[];
      for(var i=0;i<els.length;i++){var e=els[i],r=e.getBoundingClientRect();
        if(r.width<2||r.height<2)continue;
        var tl=r.left,tr2=r.right;
        if(!/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName)){   /* text blocks can be as wide as the page (e.g. the Russian heading): use the width of the actual letters */
          var rg=document.createRange();rg.selectNodeContents(e);var qs=rg.getClientRects(),qa=1e9,qb=-1e9;
          for(var qi=0;qi<qs.length;qi++){if(qs[qi].width>1&&qs[qi].height>1){qa=Math.min(qa,qs[qi].left);qb=Math.max(qb,qs[qi].right)}}
          if(qb>qa){tl=qa;tr2=qb}
        }
        var x0=(tl-cr.left)*sx,y0=(r.top-cr.top)*sy,x1=(tr2-cr.left)*sx,y1=(r.bottom-cr.top)*sy;
        if(x1<0||x0>cw||y1<0||y0>ch||e.classList.contains('f-hp'))continue;   /* skip anything off-canvas, e.g. the hidden anti-spam field */
        if(e.classList.contains('dc-mail')||e.classList.contains('dc-year'))side.push([x0,y0,x1,y1]);
        else{any=true;cx0=Math.min(cx0,x0);cy0=Math.min(cy0,y0);cx1=Math.max(cx1,x1);cy1=Math.max(cy1,y1)}}
      if(any)Z.push([cx0,cy0,cx1,cy1]);
      for(var q=0;q<side.length;q++)Z.push(side[q]);
    }
    /* moves p out of every zone (smooth, C1: the push eases in over FEATH, never lets the bubble closer than Rc);
       returns 0..1 = how deep into the feather band the bubble was (used to shrink it a little) */
    function avoid(p,rad){
      var prox=0;
      for(var pass=0;pass<2;pass++)for(var i=0;i<Z.length;i++){
        var z=Z[i],Rc=rad*1.14+EXTRA+MARG,F=FEATH,
            nx=Math.min(Math.max(p.x,z[0]),z[2]),ny=Math.min(Math.max(p.y,z[1]),z[3]),
            dx=p.x-nx,dy=p.y-ny,d=Math.sqrt(dx*dx+dy*dy),ux,uy;
        if(d>1e-6){ux=dx/d;uy=dy/d}
        else{var l=p.x-z[0],rr=z[2]-p.x,t=p.y-z[1],b=z[3]-p.y,m=Math.min(l,rr,t,b);
          if(m===l){ux=-1;uy=0;d=-l}else if(m===rr){ux=1;uy=0;d=-rr}else if(m===t){ux=0;uy=-1;d=-t}else{ux=0;uy=1;d=-b}}
        if(d<Rc+F){var gap=Rc+F-d,f=d>=Rc?gap*gap/(2*F):gap-F/2;p.x+=ux*f;p.y+=uy*f;
          var qv=1-Math.min(1,Math.max(0,(d-Rc)/F));if(qv>prox)prox=qv}
      }
      return prox;
    }
    /* PHONE / TABLET: text and form fill the whole width, so the bubbles live in two free bands, above the heading and below the
       button (the section has extra height there). Positions come from the real edges of the text, never closer than the margin. */
    function makeBands(){
      bandSph=[];if(!mob||!Z.length||!bandSeed.length)return;
      var z=Z[0],gap=MARG+EXTRA,si=0;function R(){return bandSeed[(si++)%bandSeed.length]}
      [[0,z[1]-gap,1],[z[3]+gap,ch,0]].forEach(function(b){
        var H=b[1]-b[0];if(H<70)return;
        for(var k=0;k<3;k++){
          var r=Math.max(22,Math.min(H*.30,cw*.19))*(.78+.34*R()),
              x=(k+.5)/3*cw+(R()-.5)*.24*cw,y;
          if(b[2]){var lo=b[0]+r*.5,hi=b[1]-r*1.14;y=lo+(Math.max(hi,lo)-lo)*R()}      /* top band: keeps clear of the heading below it */
          else{var lo2=b[0]+r*1.14,hi2=ch-r*.5;y=lo2+(Math.max(hi2,lo2)-lo2)*R()}       /* bottom band: keeps clear of the button above it */
          bandSph.push({x:x,y:y,r:r,ax:cw*(.03+.05*R()),ay:H*(.03+.05*R()),
            fx:(.05+.08*R())*(R()<.5?-1:1),fy:(.05+.08*R())*(R()<.5?-1:1),px:R()*6.28,py:R()*6.28,fr:.08+.12*R(),pr:R()*6.28});
        }
      });
    }
    /* keep only the bubbles whose home place is already clear of the zone */
    function applyZones(){
      if(mob){makeBands();sph=bandSph.filter(function(o){var p={x:o.x,y:o.y};avoid(p,o.r);return Math.hypot(p.x-o.x,p.y-o.y)<=FEATH*.5+.001});return}
      var ok=Z.length?allSph.filter(function(o){var p={x:o.x,y:o.y};avoid(p,o.r);return Math.hypot(p.x-o.x,p.y-o.y)<=FEATH*.5+.001}):allSph.slice(),
          keep=[],MAXN=mob?5:12;
      for(var i=0;i<ok.length&&keep.length<MAXN;i++){var o=ok[i],near=false;
        for(var q=0;q<keep.length;q++){var u=keep[q];if(Math.hypot(o.x-u.x,o.y-u.y)<(o.r+u.r)*1.5+40){near=true;break}}
        if(!near)keep.push(o)}
      sph=keep;
    }
    function refreshZones(){zones();applyZones()}

    function frame(t){
      if(!p1)return;
      if(!cw){layout();if(!cw)return}
      var s=t/1000, n=0;
      for(var i=0;i<sph.length&&n<48;i++){var o=sph[i];
        var rr=o.r*(1+.14*Math.sin(s*o.fr+o.pr)),
            p={x:o.x+Math.sin(s*o.fx+o.px)*o.ax,y:o.y+Math.cos(s*o.fy+o.py)*o.ay},
            pr=Z.length?avoid(p,rr):0;
        arr[n*3]=p.x*k;arr[n*3+1]=p.y*k;arr[n*3+2]=rr*(1-.2*pr)*k; n++}
      /* pass 1: glass into the texture */
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,FW,FH);
      gl.useProgram(p1);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u1.R,FW,FH);gl.uniform1f(u1.N,n);gl.uniform3fv(u1.C,arr);gl.uniform1f(u1.T,s);
      gl.drawArrays(gl.TRIANGLES,0,3);
      /* pass 2: blur, 5% darkening, grain -> transparent canvas */
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
      gl.useProgram(p2);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(u2.U,0);
      gl.uniform2f(u2.TX,1/FW,1/FH);gl.uniform2f(u2.RR,W,H);
      gl.uniform1f(u2.BR,BLUR*k);gl.uniform1f(u2.GA,GRAIN);gl.uniform1f(u2.FILL,FILL);gl.uniform1f(u2.AMP,AMP);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    var lastF=0,slow=0,low=mob&&!!(navigator.connection&&navigator.connection.saveData);
    function loop(t){
      if(vis&&t-lastF>32){
        var dt=t-lastF;lastF=t;frame(t);
        if(dt>42&&dt<400){if(++slow>=16&&Q>QMIN){Q=Math.max(QMIN,Q-.1);slow=0;buffer()}}else if(slow>0)slow--;
      }
      if(!reduce&&!low)requestAnimationFrame(loop);
    }
    init();layout();requestAnimationFrame(loop);
    if(reduce||low)setTimeout(function(){frame(6000)},300);
    addEventListener('resize',function(){layout();buffer();refreshZones()});
    addEventListener('load',refreshZones);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(refreshZones);
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis){refreshZones();setTimeout(refreshZones,1600)}}).observe(host);
    cv.addEventListener('webglcontextlost',function(e){e.preventDefault()});
    cv.addEventListener('webglcontextrestored',function(){init();buffer()});
    return true;
  };
})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
  /* Animated "cell" blobs (after Attablob, Figma 110:220): rotating colour circles merged
     into one liquid shape (blur + alpha threshold), drawn at low resolution and scaled up.
     Interior is tinted toward white with a soft vertical shade so it reads pastel, not neon. */
  var PALS={
    violet:['#713CFF','#A34DFF','#4169FF'],
    cobalt:['#2855FF','#579BFF','#A9E4FF'],
    magenta:['#FF4FCB','#C03CFF','#7547FF'],
    cyan:['#00D6C5','#00A9FF','#4865FF'],
    lime:['#C6FF3D','#8CFF78','#E7FFAE'],
    coral:['#FF684A','#FF83D4','#FFAB66'],
    lavender:['#9B8AFF','#8BA7FF','#B8D7FF'],
    mix:['#7B5CFF','#579BFF','#FF83D4','#A9E4FF','#9B8AFF']
  };
  function hex(h){h=h.replace('#','');return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function setup(cv){
    var host=cv.parentNode, mob=cv.classList.contains('m-blobs');
    var name=cv.getAttribute('data-pal')||window.BLOB_PAL||'mix', WAVE=name==='wave';
    var PAL=(PALS[name]||PALS.mix).map(hex);
    /* "wave" look: the hero's colour transitions from rim to core -- gold, white, cyan, blue, deep navy */
    var LUT=null;
    if(WAVE){PAL=[[255,255,255]];LUT=new Uint8ClampedArray(256*3);
      var ST=[[0,[226,170,20]],[.16,[246,230,170]],[.3,[252,252,248]],[.44,[120,214,232]],[.6,[34,150,205]],[.78,[26,70,160]],[1,[12,20,46]]];
      for(var q=0;q<256;q++){var f=q/255,j2=0;while(j2<ST.length-2&&f>ST[j2+1][0])j2++;var a0=ST[j2],a1=ST[j2+1],u=(f-a0[0])/(a1[0]-a0[0]);u=u*u*(3-2*u);
        for(var ch=0;ch<3;ch++)LUT[q*3+ch]=a0[1][ch]+(a1[1][ch]-a0[1][ch])*u}}
    var TINT=+(cv.getAttribute('data-tint')||.38);           /* how far colours move toward white */
    var ctx=cv.getContext('2d'), off=document.createElement('canvas'), octx=off.getContext('2d',{willReadFrequently:true});
    var S=mob?.34:.22, W=0,H=0, blobs=[], dots=[], mx=0, my=0, tx=0, ty=0, vis=true;
    function makeBlob(x,y,R,z){
      var cs=[];for(var i=0;i<8;i++){cs.push({r:R*rnd(.38,.62),o:R*rnd(.08,.42),a:rnd(0,6.28),s:rnd(.18,.45)*(Math.random()<.5?-1:1),c:PAL[(i+Math.floor(x))%PAL.length]})}
      return {x:x,y:y,R:R,cs:cs,ph:rnd(0,6.28),z:z||1};
    }
    function layout(){
      var w=host.clientWidth,h=host.clientHeight; if(!w||!h)return;
      W=Math.max(60,Math.round(w*S)); H=Math.max(60,Math.round(h*S));
      cv.width=W;cv.height=H;off.width=W;off.height=H;
      var u=Math.min(W,H);
      blobs=mob?[makeBlob(W*.04,H*.9,u*.36,1),makeBlob(W*.96,H*.88,u*.34,1.2),makeBlob(W*.5,H*1.06,u*.30,.8)]
               :[makeBlob(W*.10,H*.82,u*.30,1),makeBlob(W*.90,H*.80,u*.28,1.3),makeBlob(W*.50,H*1.04,u*.24,.7),makeBlob(W*.27,H*1.08,u*.15,1.6),makeBlob(W*.74,H*1.07,u*.14,1.5)];
      dots=[];for(var i=0;i<(mob?5:9);i++)dots.push({x:rnd(.02,.98)*W,y:rnd(.5,1)*H,r:u*rnd(.02,.055),c:PAL[i%PAL.length],ph:rnd(0,6.28),sp:rnd(.2,.5),z:rnd(1,2)});
    }
    function circle(g,x,y,r,c,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba('+c+','+a+')');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill();}
    function frame(t){
      if(!W){layout();if(!W)return}
      var s=t/1000; tx+=(mx-tx)*.035; ty+=(my-ty)*.035;
      octx.clearRect(0,0,W,H); octx.filter='blur('+(mob?7:5)+'px)';
      blobs.forEach(function(b){
        /* gentle drift + parallax: nearer blobs (bigger z) follow the pointer a little more */
        var bx=b.x+Math.sin(s*.25+b.ph)*b.R*.12+tx*b.R*.22*b.z, by=b.y+Math.cos(s*.2+b.ph)*b.R*.10+ty*b.R*.14*b.z;
        b.cs.forEach(function(c){var a=c.a+s*c.s;circle(octx,bx+Math.cos(a)*c.o,by+Math.sin(a)*c.o,c.r,c.c.join(','),1);});
      });
      dots.forEach(function(d){circle(octx,d.x+Math.sin(s*d.sp+d.ph)*d.r*2+tx*d.r*3*d.z,d.y+Math.cos(s*d.sp+d.ph)*d.r*2+ty*d.r*2*d.z,d.r,d.c.join(','),1)});
      octx.filter='none';
      var img=octx.getImageData(0,0,W,H),p=img.data, i, a, k, y, sh, m;
      for(i=0;i<p.length;i+=4){a=p[i+3];
        if(a<70){p[i+3]=0;continue}
        y=((i>>2)/W|0)/H;                      /* 0 top .. 1 bottom */
        k=(a-70)*4; if(k>255)k=255;
        if(LUT){var dq=Math.min(255,Math.round((a-70)/185*255));p[i]=LUT[dq*3];p[i+1]=LUT[dq*3+1];p[i+2]=LUT[dq*3+2];p[i+3]=k>235?235:k;continue}
        /* depth inside the shape: rim keeps colour, core washes toward white */
        m=TINT+(k/255)*.18; sh=.92+y*.08;      /* slight light-from-top shading */
        p[i]  =Math.min(255,(p[i]  +(255-p[i])  *m)*sh);
        p[i+1]=Math.min(255,(p[i+1]+(255-p[i+1])*m)*sh);
        p[i+2]=Math.min(255,(p[i+2]+(255-p[i+2])*m)*sh);
        p[i+3]=k>215?215:k;                    /* crisp edge, translucent interior */
      }
      ctx.putImageData(img,0,0);
    }
    var lastF=0,low=mob&&!!(navigator.connection&&navigator.connection.saveData);   /* only when the visitor asked to save data */
    /* data-saver mode: one still frame instead of a live animation */
    function loop(t){if(vis&&t-lastF>32){lastF=t;frame(t)}if(!reduce&&!low)requestAnimationFrame(loop)}   /* ~30 fps is plenty for slow blobs and halves the CPU work */
    layout(); requestAnimationFrame(loop); if(reduce||low)setTimeout(function(){W=0;frame(4000)},300);
    addEventListener('resize',function(){W=0;layout()});
    host.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});
    host.addEventListener('pointerleave',function(){mx=0;my=0});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(host);
  }
  document.querySelectorAll('canvas.blobs').forEach(function(cv){if(cv.classList.contains('m-blobs')){cv.style.display='none';return}setup(cv)});   /* desktop: the original colour blobs, no text-avoidance; mobile: a plain block */
})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
/* =====================================================================
   MARIART motion system (no libraries: IntersectionObserver + CSS transitions)
   Timings taken from the references' own code:
   - alinapapazova.com : lines rise 105% -> 0 in a mask, .9s cubic-bezier(.16,1,.3,1), +70ms per line
   - noth.in           : images clip-path from a corner / from below, 1.2s power3.inOut;
                         letters rise in masks 1.2s power4.inOut, +30ms per char; separators grow
   - wonder-vision.com : glyphs come out of blur(30px) shifted ±15–20% sideways
   - khanhnguyen.design: counter rolls digit by digit, then the name floats up letter by letter
   - mecha-xyz         : the row rule draws first, then the row appears
   ===================================================================== */
var R=document.documentElement, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var $$=function(s,root){return [].slice.call((root||document).querySelectorAll(s))};
function rnd(a,b){return a+Math.random()*(b-a)}
/* shared rAF resize scheduler: runs registered callbacks once per frame after resize ends */
var rsT=0,rsCbs=[];function rsReg(fn){if(rsCbs.indexOf(fn)<0)rsCbs.push(fn)} window.rsReg=rsReg; /* shared by the later blocks of this file (they run in other scopes) */
function rsFlush(){rsT=0;rsCbs.forEach(function(fn){try{fn()}catch(e){}})}
addEventListener('resize',function(){if(!rsT)rsT=requestAnimationFrame(rsFlush)},{passive:true});
var EX='#ldr,#cur,.m-soct svg,.m-soct .soc-c,.m-soct .soc-tgring,.m-soct .soc-ring';

/* ---------------------------------------------------------- text helpers */
function isPlain(el){return el.childNodes.length>0&&[].every.call(el.childNodes,function(n){return n.nodeType===3||n.nodeName==='BR'})}
/* split a plain-text element into its real rendered lines (measured, so line breaks stay identical) */
function splitLines(el){
  var orig=[].slice.call(el.childNodes), lines=[], cur=null, last=null, rg=document.createRange();
  orig.forEach(function(n){
    if(n.nodeName==='BR'){cur=null;return}
    var t=n.nodeValue, re=/\S+\s*/g, m;
    while((m=re.exec(t))){
      rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].replace(/\s+$/,'').length);
      var rs=rg.getClientRects(), top=rs.length?rs[0].top:last;
      if(!cur||Math.abs(top-last)>3){cur={t:''};lines.push(cur);last=top}
      cur.t+=m[0];
    }
  });
  if(!lines.length)return 0;
  var f=document.createDocumentFragment();
  lines.forEach(function(l,i){var o=document.createElement('span'),s=document.createElement('span');o.className='ml';s.className='mli';s.textContent=l.t.replace(/\s+$/,'');s.style.setProperty('--li',i);o.appendChild(s);f.appendChild(o)});
  el.replaceChildren(f);
  el._restore=function(){el.replaceChildren.apply(el,orig)};
  return lines.length;
}
/* split every text node under el into single characters (restored afterwards, so RU/EN switching keeps working) */
function splitChars(el){
  var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),ts=[],n,k=0;
  while((n=tw.nextNode()))if(n.nodeValue.trim())ts.push(n);
  var pairs=ts.map(function(t){
    var w=document.createElement('span');w.className='spw';
    t.nodeValue.split('').forEach(function(ch){var s=document.createElement('span');s.className='sp';s.textContent=ch;s.style.setProperty('--i',k++);w.appendChild(s)});
    t.parentNode.replaceChild(w,t);return [t,w];
  });
  el._restore=function(){pairs.forEach(function(p){if(p[1].parentNode)p[1].parentNode.replaceChild(p[0],p[1])})};
  return $$('.sp',el);
}

/* numbers everywhere: letters flicker first, then turn into the real digits (one shared effect, with a brief RGB glitch) */
var LET='ABCDEFGHJKLMNPRSTUVWXYZ', DIG='0123456789';
function glitchNum(el,delay){
  if(el._gn)return; el._gn=1;
  var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),ts=[],n;
  while((n=tw.nextNode()))if(/\d/.test(n.nodeValue))ts.push({t:n,o:n.nodeValue});
  if(!ts.length)return;
  setTimeout(function(){
    var t0=performance.now(),D=1200;
    el.classList.add('gnum');
    (function st(now){
      var k=(now-t0)/D;
      if(k>=1){ts.forEach(function(x){x.t.nodeValue=x.o});el.classList.remove('gnum','gnum-hit');el._gn=0;return}
      if(Math.random()<.55)ts.forEach(function(x){
        var L=x.o.length, fixed=Math.floor(Math.max(0,(k-.45)/.55)*L*1.05);
        x.t.nodeValue=x.o.split('').map(function(c,i){
          if(i<fixed||!/[0-9A-Za-zА-Яа-я]/.test(c))return c;
          return k<.45?LET[Math.floor(Math.random()*LET.length)]:DIG[Math.floor(Math.random()*10)];   // letters, then digits, then the real value
        }).join('');
      });
      el.classList.toggle('gnum-hit',Math.random()<.14);
      requestAnimationFrame(st);
    })(t0);
  },delay*1000);
}

/* ---------------------------------------------------------- register targets */
var RANK={num:1,line:0,vline:0,label:1,head:1,big:1,sub:1,mask:1,card:2,para:2,form:3,img:3,row:3,btn:4,cross:5,corner:5,deco:5,fade:5,chars:2,canvas:6};
function mark(sel,type){
  $$(sel).forEach(function(el){
    if(el.dataset.rv||el.closest(EX))return;
    /* sideways strips/sliders reveal as one piece: a card that starts off-screen to the right would otherwise wait,
       half-revealed (shifted down 30px), and make the strip scroll vertically */
    if(el.closest('.m-works,.sl-view')&&!el.matches('.m-works,.sl-view'))return;
    if(el.closest('[data-rv="row"]')&&type!=='line')return;          // rows animate as one piece
    if(el.matches('.ln')||el.querySelector(':scope > .ln')&&type!=='big')return;   // hero titles keep their own rise
    el.dataset.rv=type;
  });
}
function markers(){
  $$('main img,.m-view img,.dc img,.discuss img,footer img').forEach(function(im){
    if(im.classList.contains('fly')){var m=/br-(tl|tr|bl|br)/.exec(im.getAttribute('src')||'');if(m){im.dataset.corner=m[1];im.classList.add('mk-c','mk-cn')}else if(/plus/.test(im.getAttribute('src')||''))im.classList.add('mk-c','mk-x');else im.classList.add('mk-c');return}
    if(im.dataset.rv||im.closest(EX)||im.classList.contains('glass'))return;
    var sr=im.getAttribute('src')||'', s=(/^data:/.test(sr)?'':sr.split('/').pop())+' '+im.className, t=null, c=null;
    if(/br-tl|hb-tl|dxd-tl|-tl\b/.test(s))c='tl';else if(/br-tr|hb-tr|dxd-tr|-tr\b/.test(s))c='tr';
    else if(/br-bl|hb-bl|dxd-bl|-bl\b/.test(s))c='bl';else if(/br-br|hb-br|dxd-br|-br\b/.test(s))c='br';
    if(c){t='corner';im.dataset.corner=c}
    else if(/plus|dxd-p|dpl/.test(s))t='cross';
    else if(/deco|sph|soc-lines|soc-ring|m-ring|star|globe/.test(s))t='deco';
    if(t){im.dataset.rv=t;im.classList.add('mk')}
  });
}
mark('.pf-title,.mp-title,.sv-title,.ct-title,.dc-t1,.dc-t2,.m-d','big');
mark('.pf-sub,.mp-sub','sub');
mark('.f-big,.m-big','chars');
mark('.proc .pr,.sv-r,.mh-list .pi,.ms-r,.pj-r','row');
mark('.pl,.ct-h,.sv-tbl .pl','line');
mark('.ct-v','vline');
mark('.cv .c32,.m-card,.cards3 > :not(img),.cards2 > :not(img),.sv-pk,.ms-pi','card');
/* the desktop slider reveals as one piece: per-slide reveals left half-visible slides blank while their captions showed */
mark('.cv .ph,.cv .wk,.pf-img,.mp-img,.sl-view,.m-works,.mh-ph,.portrait,.m-portrait,.pj-img,.pj-c,.m-view .mj-img','img');
mark('.c32 .n,.pf-tx > .n,.mp-it > .n,.cards3 .num,.cards2 .num,.m-card .num,.sv-pkt .n,.ms-pi .n,.mj-n','num');
mark('.dc-year,.f-year','num');
mark('.cv .lbl,.label,.m-label,.soc-label,.dc-mail','label');
mark('.cv .h61,.cv .h38,.h2,.h-role,.m-h30,.m-h2,.m-h2s,.mh-h,.soc-h,.cap32,.c32 h3,.c32 .n,.pf-body h3,.pf-tx > .n,.mp-it h3,.mp-it > .n,.m-cap,.fq summary > span,.cards3 h3,.cards2 h3,.cards3 .num,.cards2 .num,.m-card h3,.m-card .num,.sv-pkt b,.sv-pkt .n,.ms-pi b,.ms-pi .n,.mj-t','head');
mark('.cv .txt18 p,.c32 p,.lead,.m-lead,.mh-p,.cards3 p,.cards2 p,.m-card p,.pf-p p,.soc-note,.m-note,.ct-b,.mc-s,.mh-list p,.dc-cbt,.m-check p','para');
/* project page: its loose paragraphs and pictures get the same reveals as everywhere else */
mark('.cv p.txt18,.mj-hero > p','para');
mark('.mj-t','label');
mark('.pj-himg,.mj-himg,.mj-lap,.cv img[src*="pj-"]','img');
mark('.pf-btn,.mp-btn,.hm-more,.mh-more,.sl-arrows,.pj-prev,.pj-next','btn');   /* .mh-glass-wrap is not animated: an animated wrapper isolates the glass canvas and breaks its blend */
mark('.dc-in,.dc-cb,.dc-btn,.m-f,.m-check input,.m-form button','form');
mark('.f-top .f-mail,.f-nav li,.f-soc li,.f-lang,.m-navs li,.m-mail,.m-frow > *,.f-first > *','mask');
mark('canvas.blobs','canvas');
markers();
/* recolour every marker / line drawing with the one line colour (--line), keeping its shape and place */
/* line drawings (planets, globe, star, rings): same colour as the borders, faint anti-aliased strokes boosted */
(function(){var d=document.createElement('div');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML='<svg width="0" height="0" aria-hidden="true"><filter id="mk-line" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .2  0 0 0 0 .2  0 0 0 0 .2  0 0 0 3.5 0"/></filter></svg>';
  document.body.appendChild(d)})();
$$('img.mk,img.fly.mk-c').forEach(function(im){
  var src=im.currentSrc||im.getAttribute('src'); if(!src)return;
  if(/\.(jpe?g)$/i.test(src))return;
  im.style.setProperty('-webkit-mask-image','url("'+src+'")');im.style.setProperty('mask-image','url("'+src+'")');
  im.classList.add('mk-c');
  if(im.dataset.rv==='deco'||(im.classList.contains('fly')&&!im.classList.contains('mk-cn')&&!im.classList.contains('mk-x')))im.classList.add('mk-d');
  if(im.dataset.rv==='cross')im.classList.add('mk-x');
  if(im.dataset.rv==='corner')im.classList.add('mk-cn');
});

/* ---------------------------------------------------------- reveal */
/* scroll direction: images open downwards while scrolling down, upwards while scrolling up */
var dirDown=true,lastY=scrollY;addEventListener('scroll',function(){var y=scrollY;if(Math.abs(y-lastY)>2){dirDown=y>lastY;lastY=y}},{passive:true});
var CORNER={tl:'inset(0% 100% 100% 0%)',tr:'inset(0% 0% 100% 100%)',bl:'inset(100% 100% 0% 0%)',br:'inset(100% 0% 0% 100%)'};
function prep(el){
  var t=el.dataset.rv, life=1800;
  if(t==='head'||t==='para'||t==='label'||t==='mask'){
    var disp=getComputedStyle(el).display;
    var pd=el.parentNode&&getComputedStyle(el.parentNode).display;
    if(disp==='inline'||/flex|grid/.test(pd||'')&&el.parentNode.children.length>1){el.classList.add('is-soft');life=1400}           // flows with neighbours: never re-break its lines
    else{
    var n=isPlain(el)?splitLines(el):0;
    if(n){el.classList.add('is-lines');life=1300+n*70}
    else{el.classList.add('is-mask');$$('.hl,.m-hl',el).forEach(function(h){if(h.getClientRects().length===1)h.classList.add('hl-w')})}
    }
  }else if(t==='big'){
    $$('.ln',el).forEach(function(l){l.classList.add('ln-off')});
    var sp=splitChars(el); sp.forEach(function(s,i){s.style.setProperty('--x',((i%2?1:-1)*rnd(12,22)).toFixed(0)+'%');s.style.setProperty('--r',(rnd(0,.55)).toFixed(2)+'s')});
    life=2400;
  }else if(t==='chars'){splitChars(el);el._restore=null;life=2600}
  else if(t==='sub'){
    var sp2=splitChars(el); sp2.forEach(function(s){var side=Math.random()<.5?-1:1;
      var K=Math.min(1,innerWidth/1100);s.style.setProperty('--x',(side*rnd(220,760)*K).toFixed(0)+'px');s.style.setProperty('--y',(rnd(-90,90)*K).toFixed(0)+'px');
      s.style.setProperty('--rt',rnd(-40,40).toFixed(0)+'deg');s.style.setProperty('--r',rnd(0,.45).toFixed(2)+'s')});
    /* each letter turns white exactly when the black plate (wiping left -> right) passes over it */
    var x0=sp2[0].offsetLeft,x1=sp2[sp2.length-1].offsetLeft+sp2[sp2.length-1].offsetWidth,pl=parseFloat(getComputedStyle(el).paddingLeft)||0,bw=(x1-x0)+2*pl||1;     /* layout positions (offsetLeft) are not affected by the letters' random start offsets */     sp2.forEach(function(s){var f=Math.max(0,Math.min(1,(s.offsetLeft+s.offsetWidth/2-x0+pl)/bw));
      s.style.setProperty('--cw',(1.05+(0.25+0.6*f)*0.9).toFixed(2)+'s')});
    life=2600;
  }else if(t==='img'){el.style.setProperty('--clip',dirDown?'inset(0 0 100% 0)':'inset(100% 0 0 0)');el.style.setProperty('--ty',dirDown?'30px':'-30px')}
  else if(t==='num'){life=1700}
  else if(t==='row'){el._nums=$$('*',el).filter(function(c){return !c.children.length&&/\d/.test(c.textContent)})}
  else if(t==='corner'){el.style.setProperty('--clip',CORNER[el.dataset.corner]||CORNER.bl)}
  el.classList.add('rv-prep');
  return life;
}
function safeShow(el){el.dataset.done='1';el.classList.add('rv-prep','in','rv-end','rv-now');if(el._restore){try{el._restore()}catch(x){}el._restore=null}}
function reveal(list,instant){
  /* coordinated order: lines and headings first, then text, then images, then small graphics */
  /* strictly in reading order: top to bottom, left to right (elements on one line keep the line/heading-first rank) */
  list.sort(function(a,b){var ta=a.getBoundingClientRect(),tb=b.getBoundingClientRect();
    return (Math.round(ta.top/24)-Math.round(tb.top/24))||((RANK[a.dataset.rv]||3)-(RANK[b.dataset.rv]||3))||ta.left-tb.left});
  list.forEach(function(el,i){
    if(el.dataset.done)return; el.dataset.done='1';
    try{
    var life=prep(el), d=instant?0:Math.min(i*0.07,0.75);
    el.style.setProperty('--d',d.toFixed(2)+'s');
    if(instant)el.classList.add('rv-now');
    else if(el.dataset.rv==='num')glitchNum(el,d+0.1);
    else if(el._nums)el._nums.forEach(function(n){glitchNum(n,d+0.25)});
    el.getBoundingClientRect();
    requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('in')})});
    setTimeout(function(){if(el._restore){el._restore();el._restore=null}el.classList.add('rv-end')},(instant?50:life+d*1000));
    }catch(err){safeShow(el)}
  });
}
var started=false;
function observe(){
  if(started)return;started=true;
  var all=$$('[data-rv]');
  if(reduce||!('IntersectionObserver' in window)){all.forEach(function(e){e.classList.add('in','rv-end')});window.__rvStarted=true;return}
  var io=new IntersectionObserver(function(es){
    try{
      var now=[],past=[];
      es.forEach(function(e){
        if(e.isIntersecting){now.push(e.target);io.unobserve(e.target)}
        else if(e.boundingClientRect.bottom<0&&e.target.dataset.rv!=='img'){past.push(e.target);io.unobserve(e.target)}   // jumped past it: just show it (images wait, and open upwards when scrolled back to)
      });
      if(past.length)reveal(past,true);
      if(now.length)reveal(now,false);
    }catch(err){failSafe()}
  },{rootMargin:'0px 0px -12% 0px',threshold:0});   /* starts once the block is clearly on screen, so its animation is seen */
  all.forEach(function(e){io.observe(e)});
  /* ---- safety net: an IntersectionObserver only reports a CHANGE of state, so an element that was jumped over between two frames
     (fast scroll, #anchor, Home/End, restored scroll position, rotation) is never reported and would stay at opacity 0.
     The sweep looks at every element that is still waiting and settles it from its real position. ---- */
  var waiting=all.slice(), sweepT=0;
  function sweep(full){
    sweepT=0;
    try{
      waiting=waiting.filter(function(e){return !e.dataset.done});
      if(!waiting.length)return;
      var vh=innerHeight||document.documentElement.clientHeight, end=(scrollY+vh)>=(document.documentElement.scrollHeight-4);
      var now=[],past=[];
      waiting.forEach(function(e){
        if(!e.getClientRects().length)return;                       // not rendered (the other view): leave it for when it is
        var r=e.getBoundingClientRect();
        if(r.bottom<0){if(e.dataset.rv!=='img')past.push(e)}      // above the screen: show at once (images wait and open upwards on the way back)
        else if(r.top<vh*((end||full===true)?1:.88)&&r.bottom>0)now.push(e);      // on screen but never reported (incl. the dead zone at the very bottom of the page)
      });
      past.concat(now).forEach(function(e){io.unobserve(e)});
      if(past.length)reveal(past,true);
      if(now.length)reveal(now,false);
    }catch(err){failSafe()}
  }
  function queue(ms){if(!sweepT)sweepT=setTimeout(sweep,ms==null?120:ms)}
  var idleT=0;function idle(){clearTimeout(idleT);idleT=setTimeout(function(){sweep(true)},700)}   /* scrolling stopped: whatever is at least partly on screen is shown */
  addEventListener('scroll',function(){queue(120);idle()},{passive:true});
  addEventListener('scrollend',function(){queue(30)},{passive:true});
  ['resize','orientationchange','hashchange','pageshow','load','focus'].forEach(function(t){addEventListener(t,function(){queue(150);idle()})});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)queue(50)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){queue(100)});
  [400,1200,3000,7000].forEach(function(t){setTimeout(function(){queue(0);idle()},t)});
  window.__rvStarted=true;
}
/* last resort: whatever goes wrong, content is shown (CSS: html.rv-fail) */
function failSafe(){
  R.classList.add('rv-fail');
  $$('[data-rv]').forEach(function(e){try{safeShow(e)}catch(x){}});
}

/* ---------------------------------------------------------- header + hero entrance (after loader) */
function intro(){
  var hs=$$('.d-view header .menu a,.d-view header .lgw,.d-view header .btn,.m-head > *');
  hs.forEach(function(h,i){h.classList.add('hd-in');h.style.setProperty('--d',(0.15+i*0.06).toFixed(2)+'s')});
  requestAnimationFrame(function(){requestAnimationFrame(function(){R.classList.add('go')})});
  observe();
}

/* ---------------------------------------------------------- grayscale photos -> colour */
var bw=$$('.cv .ph,.m-view .mh-ph,.portrait,.m-portrait');
bw.forEach(function(p){p.classList.add('bw')});
if(!fine&&'IntersectionObserver' in window){       // touch: colour while the photo sits in the middle of the screen
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('bw-on',e.isIntersecting)})},{rootMargin:'-35% 0px -35% 0px'});
  bw.forEach(function(p){cio.observe(p)});
}

/* ---------------------------------------------------------- custom cursor: the Figma graphic, vector */
if(fine&&!reduce){
  var c=document.createElement('div');c.id='cur';c.className='gone';
  c.innerHTML='<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 0V44M0 22H44" stroke="currentColor" stroke-width="1.3"/><circle class="ring" cx="22" cy="22" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/><circle class="dot" cx="22" cy="22" r="5" fill="currentColor"/></svg>';
  R.appendChild(c);R.classList.add('cur-on');
  var x=-200,y=-200,cx=-200,cy=-200;
  addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;c.classList.remove('gone')},{passive:true});
  document.addEventListener('pointerleave',function(){c.classList.add('gone')});
  addEventListener('pointerdown',function(){c.classList.add('down')});addEventListener('pointerup',function(){c.classList.remove('down')});
  document.addEventListener('pointerover',function(e){
    var t=e.target.closest&&e.target.closest('a,button,summary,label,[role=button],[data-setlang],input,textarea,.wk,.pf-img,.sl-item');
    var txt=!!(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName)&&t.type!=='checkbox');
    c.classList.toggle('txt',txt);c.classList.toggle('hov',!!t&&!txt);
  });
  (function tick(){cx+=(x-cx)*.3;cy+=(y-cy)*.3;c.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';requestAnimationFrame(tick)})();
}

/* ---------------------------------------------------------- FAQ: +/- icon */
$$('.fq .chev').forEach(function(s){var i=document.createElement('i');i.className='pm';i.setAttribute('aria-hidden','true');s.replaceWith(i)});

/* ---------------------------------------------------------- loader (first visit in a session) */
var seen=false;try{seen=sessionStorage.getItem('mariart-ldr')==='1'}catch(e){}
if(seen||reduce){intro();return}
try{sessionStorage.setItem('mariart-ldr','1')}catch(e){}
var sbw=window.innerWidth-R.clientWidth;if(sbw>0)R.style.setProperty('--sbw',sbw+'px');
R.classList.add('ldr-on');
var L=document.createElement('div');L.id='ldr';L.setAttribute('aria-hidden','true');
var col='<span class="dg"><span class="dgs">'+'0123456789'.split('').map(function(d){return '<b>'+d+'</b>'}).join('')+'</span></span>';
L.innerHTML='<div class="l-top"><span class="l-ttl">MARIART</span><span class="l-tg">@mbat1202</span></div>'+
  '<div class="l-bot"><div class="l-code"></div><div class="l-pct"><span class="l-num">'+col+col+col+'</span><span class="l-per">%</span><span class="l-gl" data-t=""></span></div></div><i class="l-bar"></i>';
R.appendChild(L);
var digits=$$('.dgs',L), pct=L.querySelector('.l-pct'), gl=L.querySelector('.l-gl'), code=L.querySelector('.l-code'), bar=L.querySelector('.l-bar');
/* real readiness: fonts + images + window load; the counter never runs ahead of it */
/* everything is fetched while the loader runs (lazy images too), so nothing pops in or stutters afterwards */
var imgs=$$('img').filter(function(i){if(i.loading==='lazy')i.loading='eager';return true}), needCoil=!!document.querySelector('img.glass, .mh-glass-wrap img'), total=imgs.length+2+(needCoil?1:0), ready=0, loaded=false, fontsOk=false;
function cnt(){ready=imgs.filter(function(i){return i.complete}).length+(fontsOk?1:0)+(loaded?1:0)+(needCoil&&(window.__coilReady||performance.now()-T0>9000)?1:0)}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fontsOk=true});else fontsOk=true;
if(document.readyState==='complete')loaded=true;else addEventListener('load',function(){loaded=true});
/* lines of this very site's code, typed while the page gets ready */
var src=$$('style').map(function(s){return s.textContent}).join('\n').replace(/\s+/g,' ').split('}').map(function(l){return l.trim()})
  .filter(function(l){return l.length>14&&l.length<260&&l[0]!=='@'&&l.indexOf('base64')<0&&l.indexOf('url(')<0});
/* enough lines to fill the whole screen; long lines simply run off the right edge */
var NL=Math.ceil(innerHeight/14)+2,lines=[],st=Math.floor(rnd(0,Math.max(1,src.length-NL*3)));for(var i=0;i<NL;i++)lines.push((src[st+i*3]||src[i%src.length]||'')+' }');
var codeTxt=lines.join('\n'), T0=performance.now(), MIN=3800, MAX=14000, shown=-1, nextGl=T0+rnd(250,500), glEnd=0, stages=[25,50,75,92], jolt=0;
function setNum(v){v=Math.max(1,v);var s=('00'+v).slice(-3);
  digits.forEach(function(d,k){var n=+s[k];d.style.transform='translateY('+(-n*10)+'%)';d.parentNode.classList.toggle('dim',k<3-String(v).length)});
  gl.setAttribute('data-t',s.replace(/^0+(?=\d)/,'')+'%');}
var p=0;
function frame(now){
  cnt(); var el=now-T0, real=ready/total;
  if(loaded&&fontsOk&&(!needCoil||window.__coilReady||el>9000)&&ready>=total)real=1; if(el>MAX)real=1;
  var cap=Math.min(1,el/MIN);                       // smooth: never faster than MIN
  p+=(Math.min(real,cap)-p)*0.18; if(Math.min(real,cap)>=1&&p>.995)p=1;
  var v=Math.round(p*100); if(v!==shown){shown=v;setNum(v);bar.style.width=v+'%'}
  /* brief, occasional glitch bursts (after auge-xp.com) */
  if(now>nextGl&&p<1){pct.classList.add('gl');digits.forEach(function(d){if(Math.random()<.5)d.style.transform='translateY('+(-Math.floor(Math.random()*10)*10)+'%)'});shown=-1;gl.style.setProperty('--gy',rnd(10,70).toFixed(0)+'%');gl.style.setProperty('--gx',(rnd(-6,6)).toFixed(1)+'%');glEnd=now+rnd(80,170);nextGl=now+rnd(300,750)}
  /* stage changes: at 25 / 50 / 75 / 92 % the whole screen jolts — code shifts with a cyan/magenta split, the number skews */
  if(stages.length&&v>=stages[0]){stages.shift();L.classList.add('jolt');L.style.setProperty('--jx',(rnd(-1,1)>0?1:-1)*rnd(8,18).toFixed(0)+'px');jolt=now+rnd(160,240)}
  if(jolt&&now>jolt){L.classList.remove('jolt');jolt=0}
  if(glEnd&&now>glEnd){pct.classList.remove('gl');glEnd=0;shown=-1}
  var ch=Math.floor(Math.min(1,el/(MIN*1.05))*codeTxt.length), ps=codeTxt.slice(0,ch).split('\n');
  /* the caret always sits right after the last typed character (a just-typed line break does not move it to an empty line) */
  if(ps.length>1&&ps[ps.length-1]==='')ps.pop();
  code.innerHTML='<span class="l-txt">'+ps.map(function(x,k){x=x.replace(/&/g,'&amp;').replace(/</g,'&lt;');var inner=k===ps.length-1?'<b>'+x+'<i></i></b>':(x||'&#8203;');return '<span class="l-ln">'+inner+'</span>'}).join('')+'</span>';code.scrollTop=code.scrollHeight;
  if(p<1)requestAnimationFrame(frame);else finish();
}
function finish(){
  pct.classList.remove('gl');L.classList.remove('jolt');
  L.classList.add('done');                                   // digits leave, then the asterisk takes over (no big MARIART)
  setTimeout(asterisk,550);
}
/* hand-over to the first screen: a white asterisk spins up in the middle, then becomes a hole that grows
   and cuts the loading screen away (after the reference pin) */
function asterisk(){
  var cv=document.createElement('canvas');cv.id='ldr-x';R.appendChild(cv);
  var d=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;cv.width=W*d;cv.height=H*d;
  var g=cv.getContext('2d');g.scale(d,d);
  var SD='M292.168 107.061H0V188.108H292.168V107.061Z M254.295 253.025L108.211 0L38.0226 40.5232L184.106 293.548L254.295 253.025Z M113.586 296.018L250.75 38.0491L179.19 0L42.0258 257.969L113.586 296.018Z',SP=new Path2D(SD);  // the brand asterisk (same shape as the favicon)
  function star(cx,cy,len,w,rot){g.save();g.translate(cx,cy);g.rotate(rot);var k=len/292.168;g.scale(k,k);g.translate(-146.084,-147.585);g.fill(SP);g.restore()}
  var t0=performance.now(), A=950, B=1150, diag=Math.hypot(W,H), base=Math.min(W,H)*.16;
  function e4in(x){return x*x*x*x}
  L.style.visibility='hidden';
  (function step(now){
    var t=now-t0;
    g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);
    g.fillStyle='#0d0d0d';g.fillRect(0,0,W,H);
    if(t<A){                                                    // white asterisk appears and turns
      var u0=Math.min(1,t/A),k=1-Math.pow(1-u0,4);           // grows out of a dot, spinning in
      g.fillStyle='#fff';star(W/2,H/2,Math.max(.5,base*k),Math.max(.5,base*.2*k),(-1.4+k*1.4)*Math.PI);
    }else{                                                      // it turns into a hole that eats the screen
      if(!R.classList.contains('go')){R.classList.remove('ldr-on');intro()}
      var u=Math.min(1,(t-A)/B), s=1+e4in(u)*diag/(base*.2)*2.4;
      g.globalCompositeOperation='destination-out';g.fillStyle='#000';star(W/2,H/2,base*s,base*.2*s,u*.9*Math.PI);
      if(u>=1){cv.remove();L.remove();return}
    }
    requestAnimationFrame(step);
  })(t0);
}
requestAnimationFrame(frame);
})();
}catch(e){if(window.console)console.error(e)}
try{
window.MARIART_FORM={"endpoint": "https://mariart-form.mbat1202.workers.dev"};window.MARIART_METRIKA={"id": "113767865"};
}catch(e){if(window.console)console.error(e)}
try{
(function(){
  /* Contact form: sends the request as JSON to the site's own server (POST /api/submit).
     The page only ever shows "thank you" or "error, try later". */
  var CFG=window.MARIART_FORM||{}, URL_=CFG.endpoint||'/api/submit', GAP=20000;
  var T={
    en:{sending:'Sending…',ok:'Thank you, your request has been sent',fail:'Error, please try again later',send:'Send'},
    ru:{sending:'Отправка…',ok:'Спасибо, заявка отправлена',fail:'Ошибка, попробуйте позже',send:'Отправить'}
  };
  function lang(){return document.documentElement.getAttribute('data-lang')==='ru'?'ru':'en'}
  function setBtn(btn,txt){var t=btn.firstChild;if(t&&t.nodeType===3&&btn.childNodes.length===1)t.nodeValue=txt;else btn.textContent=txt}
  function status(form,txt,bad){
    var p=form.querySelector('.f-status');
    if(!p){p=document.createElement('p');p.className='f-status';p.setAttribute('role','status');p.setAttribute('aria-live','polite');form.appendChild(p)}
    p.textContent=txt;p.classList.toggle('bad',!!bad);
  }
  function post(d){
    return fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){return r.json().catch(function(){return {ok:false}})})
      .then(function(j){if(!j||j.ok!==true)throw new Error('fail')});
  }
  document.querySelectorAll('form.dc-form, form.m-form').forEach(function(form){
    form.removeAttribute('onsubmit');
    /* honeypot: invisible to people; if it gets filled the request is silently dropped */
    var hp=document.createElement('input');hp.type='text';hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.className='f-hp';form.appendChild(hp);
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(form.dataset.busy)return;
      var L=T[lang()], btn=form.querySelector('button[type=submit],button'), cb=form.querySelector('input[type=checkbox]');
      if(!cb||!cb.checked)return;                       /* no consent: never sent (the validator shows the hint) */
      var g=function(n,max){var el=form.querySelector('[name='+n+']');return el?el.value.trim().slice(0,max):''};
      var d={name:g('name',80),phone:g('phone',25),email:g('email',120),comment:g('comment',1000),consent:true,website:hp.value,lang:lang(),page:document.body.getAttribute('data-page')||''};
      if(!d.name||!d.phone)return;
      if(hp.value){form.reset();status(form,L.ok);return}  /* the trap was filled: pretend all is well */
      var last=0;try{last=+localStorage.getItem('mariart-sent')||0}catch(x){}
      if(Date.now()-last<GAP){status(form,L.ok);return}
      /* the typed data flies away */
      [].forEach.call(form.querySelectorAll('input:not([type=checkbox]):not(.f-hp)'),function(inp,k){if(!inp.value)return;
        var sp=document.createElement('span');sp.className='fly-out';sp.textContent=inp.value;var cs=getComputedStyle(inp);
        sp.style.font=cs.font;sp.style.letterSpacing=cs.letterSpacing;sp.style.left=inp.offsetLeft+'px';sp.style.top=inp.offsetTop+'px';sp.style.textIndent=cs.textIndent;sp.style.animationDelay=(k*.08)+'s';
        inp.parentNode.appendChild(sp);setTimeout(function(){sp.remove()},1400)});
      form.dataset.busy='1';setBtn(btn,L.sending);btn.disabled=true;status(form,'');
      post(d).then(function(){
        try{localStorage.setItem('mariart-sent',String(Date.now()))}catch(x){}
        form.reset();[].forEach.call(form.querySelectorAll('input'),function(i){i.dispatchEvent(new Event('input'))});
        status(form,L.ok);
      }).catch(function(){
        status(form,L.fail,true);
      }).then(function(){delete form.dataset.busy;btn.disabled=false;setBtn(btn,T[lang()].send)});
    });
  });
})();
}catch(e){if(window.console)console.error(e)}
try{
(function(){
/* =================== interface layer: header, menu, language toggle, links, buttons, form, slider dots =================== */
var R=document.documentElement, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function lang(){return R.getAttribute('data-lang')==='ru'?'ru':'en'}
function setLang(l){var b=document.querySelector('[data-setlang="'+l+'"]');if(b)b.click()}
var PAGES=[['index.html','home','главная'],['about.html','about','обо мне'],['portfolio.html','portfolio','портфолио'],['services.html','services','услуги'],['contacts.html','contacts','контакты']];
var page=(function(){var k=document.body.getAttribute('data-page');if(k)return k==='home'?'index.html':k+'.html';return location.pathname.split('/').pop()||'index.html'})();

/* ---------- a page opened by a link starts at its top ----------
   Only for a fresh navigation without #anchor; reload and back/forward keep the browser's own scroll restoration.
   In a normal browser this changes nothing (a new document starts at 0); it only guards hosts that reuse the frame. */
(function(){var nv=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
  if(nv.type!=='navigate'||location.hash)return;
  var moved=false;['wheel','touchmove','keydown'].forEach(function(e){addEventListener(e,function(){moved=true},{once:true,passive:true})});
  function top(){if(!moved&&scrollY)scrollTo(0,0)}
  top();addEventListener('load',top,{once:true});
})();

/* ---------- the language the visitor picked is remembered for the next pages and visits ----------
   (order on load, in the inline language script: ?lang= in the address, then this saved choice, then the system language) */
new MutationObserver(function(){try{localStorage.setItem('mariart-lang',lang())}catch(e){}}).observe(R,{attributes:true,attributeFilter:['data-lang']});

/* ---------- phone/tablet: the big page titles (PORTFOLIO, SERVICES) span the container from edge to edge ---------- */
function fitTitles(){$$('.m-view .mp-title').forEach(function(h){if(!h.offsetParent)return;
  var cs=getComputedStyle(h),avail=h.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  /* measure an unanimated copy of the text in normal layout (the live title may be mid-reveal, split into moving letters) */
  var m=document.createElement('span');m.textContent=h.textContent.trim();
  m.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0;font-size:100px;font-family:'+cs.fontFamily+';font-weight:'+cs.fontWeight+';letter-spacing:'+(parseFloat(cs.letterSpacing)/parseFloat(cs.fontSize)*100)+'px;text-transform:'+cs.textTransform;
  h.parentNode.appendChild(m);var w=m.offsetWidth;m.remove();
  if(w>0&&avail>0)h.style.fontSize=(100*avail/w).toFixed(2)+'px';
  /* the black caption plate stays across the middle of the (now bigger) title, as in the design */
  var sub=h.parentNode.querySelector('.mp-sub');if(sub&&sub.offsetParent===h.offsetParent){var cy=h.offsetHeight/2;
    /* optical centre: the middle of the capital letters (baseline minus half the cap height), not the middle of the line box */
    if(typeof hm!=='undefined'&&hm){var g=hm.m(h,'H'),lh=h.offsetHeight;cy=(lh-(g.fa+g.fd))/2+g.fa-g.aa/2}
    var trim=window.CSS&&CSS.supports&&CSS.supports('text-box','trim-both cap alphabetic'),sg=!trim&&hm&&hm.m?hm.m(sub,'H'):null,sh=sub.offsetHeight,scy=sg?((sh-(sg.fa+sg.fd))/2+sg.fa-sg.aa/2):sh/2;
    sub.style.top=(h.offsetTop+cy-scy).toFixed(1)+'px'}})}
/* phone footer: the e-mail spans the container from edge to edge too */
function fitMail(){if(R.classList.contains('tab'))return;$$('.m-view .m-mail').forEach(function(a){if(!a.offsetParent)return;
  var par=a.parentNode,cs=getComputedStyle(par),avail=par.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  a.style.whiteSpace='nowrap';a.style.display='inline-block';a.style.fontSize='100px';var w=a.scrollWidth;
  if(w>0&&avail>0)a.style.fontSize=(100*avail/w).toFixed(2)+'px';})}
var _ft=fitTitles;fitTitles=function(){_ft();fitMail()};
fitTitles();addEventListener('load',fitTitles);[300,1500,3000].forEach(function(t){setTimeout(fitTitles,t)});addEventListener('resize',fitTitles);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitTitles);
new MutationObserver(function(){setTimeout(fitTitles,30);setTimeout(fitTitles,900)}).observe(R,{attributes:true,attributeFilter:['data-lang']});

/* ---------- page title follows the language ---------- */
function setTitle(){var t=document.body.getAttribute('data-title-'+lang());if(t)document.title=t}
setTitle();new MutationObserver(setTitle).observe(R,{attributes:true,attributeFilter:['data-lang']});

/* ---------- [ ru / en ] text toggle (letters roll when the language changes) ---------- */
function toggle(){
  var b=document.createElement('button');b.type='button';b.className='lgx';
  b.innerHTML='<span class="lgb">[</span><span class="lgo" data-l="ru"><i>R</i><i>U</i></span><span class="lgs">/</span><span class="lgo" data-l="en"><i>E</i><i>N</i></span><span class="lgb">]</span>';
  b.addEventListener('click',function(e){var o=e.target.closest('.lgo');setLang(o?o.dataset.l:(lang()==='ru'?'en':'ru'))});
  return b;
}
$$('.lgw,.m-lgw').forEach(function(w){if(w.closest('.mm'))return;w.classList.add('lg-old');w.after(toggle())});
var dnav=document.querySelector('.d-view header .menu');
if(dnav){var t=toggle();t.classList.add('lgx-nav');dnav.insertBefore(t,dnav.firstChild);$$('.d-view header .lgx:not(.lgx-nav)').forEach(function(x){x.remove()})}
function syncLang(){$$('.lgo').forEach(function(o){var on=o.dataset.l===lang(),was=o.classList.contains('on');if(on!==was){o.classList.remove('roll','rout');void o.offsetWidth;o.classList.add(on?'roll':'rout')}o.classList.toggle('on',on)})}
syncLang();

/* ---------- logo: MARIART floats up letter by letter ---------- */
var logo=document.querySelector('.d-view header .logo');
function splitLogo(el){el.setAttribute('aria-label','MARIART');el.innerHTML='MARIART'.split('').map(function(c,i){return '<span aria-hidden="true" style="--i:'+i+'">'+c+'</span>'}).join('')}
/* desktop logo hover: a short glitch (RGB split + slice shift, ~0.4 s) like the loader counter; nothing stays displaced afterwards */ function lgGlitch(el){var on=false;function frame(i){if(i>=9){el.classList.remove('lg-gl');el.style.removeProperty('--gx');el.style.removeProperty('--gy');on=false;return}if(i%2===0){el.classList.add('lg-gl');el.style.setProperty('--gx',((Math.random()*2-1)*.07).toFixed(3)+'em');el.style.setProperty('--gy',(10+Math.random()*58).toFixed(0)+'%')}else el.classList.remove('lg-gl');setTimeout(function(){frame(i+1)},i<4?35+Math.random()*25:55+Math.random()*35)}function go(){if(on||matchMedia('(prefers-reduced-motion: reduce)').matches)return;on=true;frame(0)}el.addEventListener('mouseenter',go);el.addEventListener('focus',function(){if(el.matches(':focus-visible'))go()})} if(logo){logo.href='index.html';splitLogo(logo);lgGlitch(logo)}
/* the logo already leads home, so the desktop menu starts with [ about ] */
$$('.d-view header .menu a[href="index.html"]').forEach(function(a){a.remove()});
var mh=document.querySelector('.m-head');
if(mh){
  var ml=document.createElement('a');ml.className='m-logo';ml.href='index.html';splitLogo(ml);mh.insertBefore(ml,mh.firstChild);
  var mb=document.createElement('button');mb.type='button';mb.className='m-burger';mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-controls','mm');
  mb.innerHTML='<span class="mb-t en-only">menu</span><span class="mb-t ru-only">меню</span>';
  mh.appendChild(mb);
  /* menu for phone and tablet (after auge-xp.com): the button grows into a dark card, then the items rise */
  var mm=document.createElement('div');mm.className='mm';mm.id='mm';mm.setAttribute('aria-hidden','true');
  var SOC=[['https://www.behance.net/mariabatulkina','behance'],['https://www.linkedin.com/in/maria-batulkina-265162400','linkedin'],['https://t.me/MBAT1202','telegram']];
  mm.innerHTML='<div class="mm-card"><a class="mm-logo" href="index.html">MARIART</a><button type="button" class="mm-x" aria-label="Close"></button>'+
    '<nav class="mm-nav">'+PAGES.filter(function(p){return p[0]!=='index.html'&&p[0]!=='contacts.html'}).map(function(p,i){return '<a href="'+p[0]+'" style="--i:'+i+'"'+(p[0]===page?' class="cur"':'')+'><span><span class="mm-b">[</span><span class="en-only">'+p[1]+'</span><span class="ru-only">'+p[2]+'</span><span class="mm-b">]</span></span></a>'}).join('')+'</nav>'+
    '<div class="mm-side">'+SOC.map(function(x,i){return '<a href="'+x[0]+'" target="_blank" rel="noopener" style="--i:'+i+'" class="bk"><span class="bk-l">[</span><span class="bk-t">'+x[1]+'</span><span class="bk-r">]</span></a>'}).join('')+'</div>'+
    '<div class="mm-bot"><a class="mm-cta" href="contacts.html"><span class="en-only">contacts</span><span class="ru-only">контакты</span></a></div></div>';
  document.querySelector('.m-view').appendChild(mm);
  var mt=toggle();mt.classList.add('lgx-mm');mm.querySelector('.mm-bot').appendChild(mt);syncLang();
  var card=mm.querySelector('.mm-card');
  function openM(o){
    var r=mb.getBoundingClientRect(),c=card.getBoundingClientRect(),z=parseFloat(document.body.style.zoom)||1;
    var W=innerWidth/z,H=innerHeight/z;   /* card is laid out in zoomed px */
    var t=(r.top/z-c.top/z),l=(r.left/z-c.left/z),rr=(c.right/z-r.right/z),bb=(c.bottom/z-r.bottom/z);
    card.style.setProperty('--from','inset('+Math.max(0,t)+'px '+Math.max(0,rr)+'px '+Math.max(0,bb)+'px '+Math.max(0,l)+'px)');
    var was=R.classList.contains('mm-open');
    R.classList.toggle('mm-open',o);mb.setAttribute('aria-expanded',String(o));mm.setAttribute('aria-hidden',String(!o));
    /* closing: the card folds back into the button's place, the button first comes back as an outline only,
       then the outline thickens and floods the button white (the same stroke → fill motion as the slider arrows) */
    clearTimeout(mb._t1);clearTimeout(mb._t2);
    if(was&&!o&&!reduce){mb.classList.remove('mb-fill');mb.classList.add('mb-back');
      mb._t1=setTimeout(function(){mb.classList.add('mb-fill')},780);
      mb._t2=setTimeout(function(){mb.style.setProperty('transition','none','important');mb.classList.remove('mb-back','mb-fill');void mb.offsetWidth;mb.style.removeProperty('transition')},780+760)}
    else if(o){mb.style.setProperty('transition','none','important');mb.classList.remove('mb-back','mb-fill');void mb.offsetWidth;mb.style.removeProperty('transition')}
  }
  mb.addEventListener('click',function(){openM(!R.classList.contains('mm-open'))});
  mm.querySelector('.mm-x').addEventListener('click',function(){openM(false)});
  mm.addEventListener('click',function(e){if(e.target===mm||e.target.closest('.mm-nav a,.mm-side a'))openM(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape')openM(false)});
}

/* ---------- links in square brackets: brackets move apart on hover ---------- */
var BR=/^\s*\[\s*([\s\S]*?)\s*\]\s*$/;
$$('a,button').forEach(function(a){
  if(a.closest('.lgx,.mm,#ldr')||a.children.length||!BR.test(a.textContent))return;
  var t=a.firstChild;if(!t||t.nodeType!==3)return;
  var l=document.createElement('span'),m=document.createElement('span'),r=document.createElement('span');
  l.className='bk-l';r.className='bk-r';m.className='bk-t';l.textContent='[';r.textContent=']';
  a.insertBefore(l,t);m.appendChild(t);a.insertBefore(m,l.nextSibling);a.appendChild(r);a.classList.add('bk');
});
function strip(){
  $$('.bk-t').forEach(function(m){
    /* the language switch re-renders the text (sometimes letter by letter), so clean whatever is inside now */
    var kids=[].slice.call(m.childNodes);
    kids.forEach(function(k){
      if(k.nodeType===3){var r=BR.exec(k.nodeValue);if(r)k.nodeValue=r[1];else{var v=k.nodeValue.replace(/^\s*\[\s?/,'').replace(/\s?\]\s*$/,'');if(v!==k.nodeValue)k.nodeValue=v}}
    });
    function edge(first,box){box=box||m;
      var n=first?box.firstChild:box.lastChild;
      while(n&&((n.nodeType===3&&!n.nodeValue.trim())||(n.nodeType===1&&/^\s*[\[\]]\s*$/.test(n.textContent)))){var x=n;n=first?n.nextSibling:n.previousSibling;x.remove()}
    }
    edge(true);edge(false);
    [].forEach.call(m.querySelectorAll('.lsw'),function(w){edge(true,w);edge(false,w)});
  });
}
strip();
new MutationObserver(function(){syncLang()}).observe(R,{attributes:true,attributeFilter:['data-lang']});
var busyS=false;
var so=new MutationObserver(function(){if(busyS)return;busyS=true;strip();so.takeRecords();busyS=false});
$$('.bk-t').forEach(function(m){so.observe(m,{childList:true,characterData:true,subtree:true})});
addEventListener('load',strip);setTimeout(strip,500);

/* ---------- links to the page you are on scroll to its top ----------
   Delegated on the document, so it also covers links created later by script (the footer [contacts] button is a
   clone of the header one, the phone/tablet footer button is built in JS). Bound per link before, those buttons had
   no handler: the click re-loaded the same URL, which the browser treats as a reload and restores the old scroll
   position — the contacts page opened scrolled down to its footer. Links to a #section keep their native jump. */
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href]');if(!a||(a.target&&a.target!=='_self'))return;
  var raw=a.getAttribute('href')||'';if(/#./.test(raw))return;
  if(raw.split('#')[0].split('?')[0]!==page)return;
  e.preventDefault();scrollTo({top:0,behavior:reduce?'auto':'smooth'});
});

/* ---------- magnetic contact buttons ---------- */
function magnet(b){if(b._mag)return;b._mag=1;   /* a JS property, not an attribute: clones (footer button) must get their own listeners */
  var host=b, tx=0,ty=0,x=0,y=0,raf=0,act=false;
  function loop(){x+=(tx-x)*.18;y+=(ty-y)*.18;b.style.translate=x.toFixed(2)+'px '+y.toFixed(2)+'px';if(act||Math.abs(x)+Math.abs(y)>.1)raf=requestAnimationFrame(loop);else{b.style.translate='';raf=0}}
  host.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect(),z=parseFloat(document.body.style.zoom)||1;tx=(e.clientX-(r.left+r.width/2))*.35/z;ty=(e.clientY-(r.top+r.height/2))*.45/z;act=true;if(!raf)loop()});
  host.addEventListener('pointerleave',function(){tx=0;ty=0;act=false;if(!raf)loop()});
}
var MAG='.dc-cb,.m-check input[type=checkbox],.ct-btn,.d-view header .btn,.hm-more,.mh-more,.pf-btn,.mp-btn,.mc-btn,.dc-btn,.m-form button,.mm-cta,.m-fcta,.f-cta,.ck-ok,.ck-no';
function magnetAll(){if(fine&&!reduce)$$(MAG).forEach(magnet)}
magnetAll();

/* ---------- touch: a tap shows the same reaction as the desktop hover ----------
   The pressed element gets .tap for a moment (styles in fixes.css, @media (hover:none)). A link that leaves the page
   waits a quarter of a second, so the reaction is seen before the next page opens. */
(function(){
  var SEL='a,button,.m-c,.soc-c,.soc-tg,.lgo,.m-check input,.dc-cb';
  function press(el){if(!el)return;el.classList.add('tap');clearTimeout(el._tapT);el._tapT=setTimeout(function(){el.classList.remove('tap')},550)}
  var lastTouch=0;
  document.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;lastTouch=Date.now();var el=e.target.closest&&e.target.closest(SEL);press(el);
    var lg=e.target.closest&&e.target.closest('.lgo');if(lg)press(lg)},{passive:true});
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||Date.now()-lastTouch>800||reduce)return;
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
    var raw=a.getAttribute('href')||'';if(!raw||raw[0]==='#'||/^(mailto|tel|javascript):/i.test(raw))return;
    e.preventDefault();setTimeout(function(){location.href=a.href},260);
  });
})();

function fbFade(i){i.classList.toggle('fb-scr',i.scrollLeft>1);i.classList.toggle('fb-more',i.scrollWidth-i.clientWidth-i.scrollLeft>1)}
/* ---------- form fields: bracket placeholders (inline flow, so the brackets always hug the text) ---------- */
$$('.dc-in,.m-form input:not([type=checkbox])').forEach(function(inp){
  var ph=inp.getAttribute('placeholder')||'';var m=BR.exec(ph);if(!m)return;
  var o=document.createElement('span');o.className='fb-ov';o.setAttribute('aria-hidden','true');
  o.innerHTML='<span class="fb-l">[</span><span class="fb-t"></span><span class="fb-r">]</span>';
  inp.parentNode.insertBefore(o,inp.nextSibling);inp.classList.add('fb-in');
  if(!inp.getAttribute('aria-label'))inp.setAttribute('aria-label',m[1]);
  var L=o.querySelector('.fb-l'),T=o.querySelector('.fb-t');
  var hov=false;
  function place(){
    o.style.left=inp.offsetLeft+'px';o.style.top=inp.offsetTop+'px';o.style.width=inp.offsetWidth+'px';o.style.height=inp.offsetHeight+'px';
    var cs=getComputedStyle(inp);o.style.font=cs.font;o.style.letterSpacing=cs.letterSpacing;o.style.lineHeight='normal';o.style.paddingTop=cs.paddingTop;o.style.paddingBottom=cs.paddingBottom;o.style.alignItems='center';
    var cur=BR.exec(inp.getAttribute('placeholder')||'');
    var st=inp.value?'typed':(document.activeElement===inp?'focus':(hov?'hover':'idle'));
    o.dataset.st=st;
    T.textContent=inp.value?inp.value:(cur?cur[1]:m[1]);
    var pl=(L.offsetWidth+parseFloat(cs.fontSize)*.25);inp.style.textIndent='0';inp.style.setProperty('padding-left',pl+'px','important');inp.style.setProperty('--pl',pl+'px');
    fbFade(inp);
  }
  ['input','focus','blur','keyup','select'].forEach(function(ev){inp.addEventListener(ev,place)});inp.addEventListener('scroll',function(){fbFade(inp)});
  inp.addEventListener('mouseenter',function(){hov=true;place()});inp.addEventListener('mouseleave',function(){hov=false;place()});
  addEventListener('resize',place);new MutationObserver(place).observe(R,{attributes:true,attributeFilter:['data-lang']});
  if(inp.form)inp.form.addEventListener('reset',function(){setTimeout(place,0)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);place();setTimeout(place,600);
});

/* a dot takes the impulse: one white stroke starts at the lower point facing where the impulse came from (bottom-right
   when it travels left), runs on along the circle — up that side, over the top, down the far side — and ends at the
   lower point on the far side (bottom-left), right where the next dot's stroke starts. The lit trail grows from 0,
   then its tail follows and it shrinks away at the end point. dir: -1 = impulse travels left, +1 = right (mirrored).
   Returns the time (ms) the head needs to reach the end point = when the next dot starts. */
var DT_DUR=300,DT_HALF=Math.round(DT_DUR*.7);
function traceDot(d,dir){
  var s=d.querySelector('svg.dt-arc');
  if(!s){d.insertAdjacentHTML('beforeend','<svg class="dt-arc" viewBox="0 0 12 12" aria-hidden="true"><path d="M9.889 9.889A5.5 5.5 0 1 0 2.111 9.889"/></svg>');s=d.querySelector('svg.dt-arc')}
  s.style.transform=dir>0?'scaleX(-1)':'';
  var p=s.querySelector('path'),L=25.92,K=[],N=24;
  for(var i=0;i<=N;i++){var t=i/N,h=Math.min(1,t/.7)*L,tl=Math.max(0,Math.min(1,(t-.3)/.7))*L,seg=Math.max(0,h-tl);
    K.push({strokeDasharray:seg.toFixed(2)+' '+(L*2).toFixed(2),strokeDashoffset:(-tl).toFixed(2),offset:t})}
  if(p._a)p._a.cancel();p._a=p.animate(K,{duration:DT_DUR,easing:'linear'});
  return DT_HALF}
window.traceDot=traceDot;window.DT_HALF=DT_HALF;
/* ---------- slider dots: the filled circle slides to the next dot, stretching into a drop on the way ----------
   The new index comes from the slider (.on), so arrows, autoplay, swipe and dot clicks all behave the same. The leading edge
   of the drop runs ahead, the trailing edge follows a beat later (morph), then the circle settles with a small bounce. */
$$('.sl-dots').forEach(function(box){
  var R=6,cur=null,idx=-1,tm=null;
  function dl(){return [].slice.call(box.querySelectorAll('.sl-dot'))}
  function onIdx(){return dl().findIndex(function(d){return d.classList.contains('on')})}
  function put(i,anim){var d=dl()[i];if(!d)return;
    if(!cur){cur=document.createElement('i');cur.className='dt-cur';box.appendChild(cur);anim=false}
    var cx=d.offsetLeft+d.offsetWidth/2,cy=d.offsetTop+d.offsetHeight/2,w=box.clientWidth;
    cur.classList.toggle('dt-now',!anim);
    cur.classList.toggle('dt-r',anim&&i>idx);cur.classList.toggle('dt-l',anim&&i<idx);
    cur.style.top=(cy-R)+'px';cur.style.left=(cx-R)+'px';cur.style.right=(w-cx-R)+'px';
    if(!anim)void cur.offsetWidth;
    clearTimeout(tm);
    if(anim&&!reduce)tm=setTimeout(function(){cur.classList.remove('dt-land');void cur.offsetWidth;cur.classList.add('dt-land')},330);
    idx=i}
  function upd(){var i=onIdx();if(i<0||i===idx)return;put(i,idx>=0)}
  cur=null;
  box.addEventListener('animationend',function(e){if(e.target===cur)cur.classList.remove('dt-land')});
  new MutationObserver(upd).observe(box,{subtree:true,attributes:true,attributeFilter:['class']});
  addEventListener('resize',function(){if(idx>=0)put(idx,false)});
  addEventListener('load',function(){if(idx>=0)put(idx,false)});
  setTimeout(function(){var i=onIdx();if(i>=0&&idx<0)put(i,false)},50);
});

/* ---------- footer wordmark: letters lean toward the pointer ---------- */
if(fine&&!reduce)$$('.f-big').forEach(function(big){
  var mx=-1e4,my=0,inside=false,raf=0,cur=[];
  function tick(){
    var sp=$$('.sp',big);if(!sp.length){raf=requestAnimationFrame(tick);return}
    var moving=false;
    sp.forEach(function(s,i){var r=s.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
      var dx=(mx-cx)/(r.width*1.4),dy=(my-cy)/r.height,k=inside?Math.exp(-(dx*dx)):0;
      var ty=-k*14+(inside?dy*k*6:0),rot=inside?Math.max(-6,Math.min(6,-dx*k*5)):0;
      var c=cur[i]||(cur[i]={y:0,r:0});c.y+=(ty-c.y)*.12;c.r+=(rot-c.r)*.12;
      if(Math.abs(ty-c.y)+Math.abs(rot-c.r)>.02)moving=true;
      s.style.transform='translateY('+c.y.toFixed(2)+'px) rotate('+c.r.toFixed(2)+'deg)';});
    raf=(moving||inside)?requestAnimationFrame(tick):0;
  }
  big.addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;inside=true;if(!raf)raf=requestAnimationFrame(tick)});
  big.addEventListener('pointerleave',function(){inside=false;if(!raf)raf=requestAnimationFrame(tick)});
});

/* ---------- cards in one row share the same height ---------- */
function eqRows(){
  var cards=$$('.cv .col > .c32, .cv .g2 > .c32').filter(function(c){return c.offsetParent});
  cards.forEach(function(c){c.style.minHeight=''});
  for(var pass=0;pass<3;pass++){
    var rows={};
    cards.forEach(function(c){var p=c.parentNode,k=(p.offsetTop||0)+c.offsetTop;(rows[k]=rows[k]||[]).push(c)});
    Object.keys(rows).forEach(function(k){var r=rows[k];if(r.length<2)return;var h=Math.max.apply(null,r.map(function(c){return c.offsetHeight}));r.forEach(function(c){c.style.minHeight=h+'px'})});
  }
}
eqRows();addEventListener('load',eqRows);addEventListener('resize',eqRows);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(eqRows);
new MutationObserver(function(){setTimeout(eqRows,60)}).observe(R,{attributes:true,attributeFilter:['data-lang']});

/* ---------- form validation in the site's own style (instead of the browser bubble) ---------- */
var MSG={en:{req:'Fill in this field',box:'Please accept the policy',tel:'Check the number',mail:'Check the email'},ru:{req:'Заполните поле',box:'Подтвердите согласие',tel:'Проверьте номер',mail:'Проверьте email'}};
$$('form.dc-form, form.m-form').forEach(function(form){
  form.setAttribute('novalidate','');
  function hint(el,txt){
    var h=document.createElement('span');h.className='fv-hint';h.setAttribute('role','alert');h.textContent=txt;
    /* error text: on the right of the field, on the field's own line; for the consent box, right after the policy sentence */
    if(el.type==='checkbox'){var tx=(el.closest('.m-check')&&el.closest('.m-check').querySelector('p'))||(el.nextElementSibling&&el.nextElementSibling.tagName==='P'?el.nextElementSibling:null);
      var host=el.closest('.m-check')||(tx&&tx.parentNode)||el.parentNode;if(getComputedStyle(host).position==='static')host.style.position='relative';h.classList.add('fv-cb');host.appendChild(h);      if(tx){var tr=tx.getBoundingClientRect(),hr=host.getBoundingClientRect(),zz=parseFloat(document.body.style.zoom)||1;h.style.left=((tr.left-hr.left)/zz)+'px';h.style.top=((tr.bottom-hr.top)/zz+3)+'px';h.style.width=(tr.width/zz)+'px'}}
    else{el.parentNode.appendChild(h);h.classList.add('fv-r');
      /* the bracket now hugs the word, so the hint is free to sit at the field's own far right edge, clear of the word and the bracket alike */
      h.style.left=(el.offsetLeft+el.offsetWidth)+'px';
      /* sit on the same baseline as the field's text: measure the bracket glyph line and line the hint's baseline up with it */
      var ovl=el.nextElementSibling&&el.nextElementSibling.querySelector?el.nextElementSibling.querySelector('.fb-l'):null,z=parseFloat(document.body.style.zoom)||1;
      var f1=parseFloat(getComputedStyle(el).fontSize),f2=parseFloat(getComputedStyle(h).fontSize),pr=el.offsetParent?el.offsetParent.getBoundingClientRect():{top:0};
      if(ovl){var lr=ovl.getBoundingClientRect(),base=(lr.bottom-pr.top)/z-0.24*f1;h.style.top=(base-0.97*f2)+'px';h.style.height=(1.2*f2)+'px';}
      else{h.style.top=(el.offsetTop+el.offsetHeight+2)+'px';h.style.height='auto'}}  /* the message sits under the field's line (all layouts) so it never covers the closing bracket / asterisk */
    var ov=el.nextElementSibling&&el.nextElementSibling.classList.contains('fb-ov')?el.nextElementSibling:null;
    el.classList.add('fv-bad');if(ov)ov.classList.add('fv-bad');
    function clear(){h.classList.add('out');setTimeout(function(){h.remove()},300);el.classList.remove('fv-bad');if(ov)ov.classList.remove('fv-bad');el.removeEventListener('input',clear);el.removeEventListener('change',clear)}
    el.addEventListener('input',clear);el.addEventListener('change',clear);
  }
  form.addEventListener('submit',function(e){
    $$('.fv-hint',form).forEach(function(h){h.remove()});
    var L=MSG[lang()],bad=null;
    $$('input',form).forEach(function(i){
      if(i.classList.contains('f-hp'))return;
      var miss=i.required&&(i.type==='checkbox'?!i.checked:!i.value.trim());
      var v=i.value.trim(),badTel=!miss&&i.type==='tel'&&v&&(!/^\+?[\d\s()\-]{6,20}$/.test(v)||v.replace(/\D/g,'').length<10||v.replace(/\D/g,'').length>15);
      var badMail=!miss&&i.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if(miss||badTel||badMail){hint(i,i.type==='checkbox'?L.box:(badTel?L.tel:(badMail?L.mail:L.req)));bad=bad||i}
    });
    if(bad){e.preventDefault();e.stopImmediatePropagation();if(bad.type!=='checkbox')bad.focus({preventScroll:true})}
  },true);
});

/* glyph metrics helper for optical centring */
var hm={cv:document.createElement('canvas'),
  m:function(el,str){var cs=getComputedStyle(el),x=hm.cv.getContext('2d');x.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;var t=str||(el.textContent||'').trim()||'H',mm=x.measureText(t);return {fa:mm.fontBoundingBoxAscent,fd:mm.fontBoundingBoxDescent,aa:mm.actualBoundingBoxAscent,ad:mm.actualBoundingBoxDescent,lh:parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.2}},
  /* distance from the element box to the ink of its first/last line (in screen px) */
  glyph:function(el){var lns=$$('.ln',el).filter(function(l){return l.offsetParent});var f=lns[0]||el,l=lns[lns.length-1]||el;
    var z=parseFloat(document.body.style.zoom)||1,r=el.getBoundingClientRect();
    /* offsets ignore transforms, so the reveal animation cannot skew the measurement */
    var off=function(n){var y=0;while(n&&n!==el){y+=n.offsetTop;n=n.offsetParent}return y};
    var fr={top:r.top+off(f)*z,height:f.offsetHeight*z},lr={height:l.offsetHeight*z};lr.bottom=r.top+(off(l)+l.offsetHeight)*z;
    var a=hm.m(f),b=hm.m(l);
    var ft=fr.top+((fr.height/z-(a.fa+a.fd))/2+(a.fa-a.aa))*z, lb=lr.bottom-((lr.height/z-(b.fa+b.fd))/2+b.fd-Math.max(0,b.ad))*z;
    return {top:ft-r.top,bottom:r.bottom-lb}},
  top:function(el){var ch=$$('span',el).filter(function(c){return c.offsetParent})[0]||el;var r=ch.getBoundingClientRect(),m=hm.m(ch,/[A-ZА-Я]/.test(ch.textContent.trim()[0])?'H':'o'),z=parseFloat(document.body.style.zoom)||1;return r.top+((r.height/z-(m.fa+m.fd))/2+(m.fa-m.aa))*z},
  bottom:function(el){var lg=el.querySelector('.m-logo,.logo');if(lg&&lg.offsetParent){var r=lg.getBoundingClientRect(),m=hm.m(lg),z=parseFloat(document.body.style.zoom)||1;return r.bottom-((r.height/z-(m.fa+m.fd))/2+m.fd)*z}return el.getBoundingClientRect().bottom}};
/* ---------- phone hero: title sits exactly halfway between the header and the tags ---------- */
function centerHero(){
  /* tags sit as far above the hero's bottom edge as the header letters sit below the top edge */
  (function(){var head=document.querySelector('.m-head'),hero=document.querySelector('.mh-hero'),lg=head&&head.querySelector('.m-logo');if(!hero||!lg||!hero.offsetParent)return;
    var z=parseFloat(document.body.style.zoom)||1,top1=hm.top(lg)-head.getBoundingClientRect().top;
    $$('.mh-tags',hero).filter(function(t){return t.offsetParent}).forEach(function(t){var sp=$$('span',t)[0]||t,r=sp.getBoundingClientRect(),m=hm.m(sp,'o');
      var base=r.top+((r.height/z-(m.fa+m.fd))/2+m.fa)*z,gap=hero.getBoundingClientRect().bottom-base;
      var cur=parseFloat(getComputedStyle(t).top)||0;t.style.setProperty('top',(cur+(gap-top1)/z)+'px','important')})})();
  var head=document.querySelector('.m-head'),tags=$$('.mh-tags').filter(function(t){return t.offsetParent})[0];
  $$('.mh-title').filter(function(t){return t.offsetParent}).forEach(function(t){
    if(!head||!tags)return;
    var z=parseFloat(document.body.style.zoom)||1,par=t.offsetParent.getBoundingClientRect();
    /* centre the visible letters, not the line boxes: measure cap tops/baselines of the first and last lines */
    var hb=hm.bottom(head),tt=hm.top(tags),r=t.getBoundingClientRect();
    var g=hm.glyph(t),gt=r.top+g.top,gb=r.bottom-g.bottom;
    var shift=(hb+tt)/2-(gt+gb)/2; t.style.top=((parseFloat(t.style.top)||(r.top-par.top)/z)+shift/z)+'px';
  });
}
centerHero();addEventListener('load',centerHero);[1500,3500,7000,9500].forEach(function(t){setTimeout(centerHero,t)});addEventListener('resize',centerHero);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(centerHero);
new MutationObserver(function(){setTimeout(centerHero,80)}).observe(R,{attributes:true,attributeFilter:['data-lang']});

/* ---------- socials geometry (every layout) ----------
   One SVG per layout holds every line of the block: the solid rules, the dashed connectors between neighbouring
   circles and the dashed outer arcs; all of them use the same colour (var(--line), like the circle outlines) and width.
   Connector (socPath): from the middle it runs as a straight diagonal (steeper than the old tangent X), then a cubic
   Bézier bends it — G1-continuous, the handle at the joint lies on the straight line — so that it meets the circle at
   a shallow angle (β, still heading inwards, so the curve never leaves the band between the rules) and carries on underneath it. The part inside a circle is cut away by a mask (holes = the circle
   interiors), so the dashes really disappear under the outline instead of stopping at it. The two connectors of a pair
   are point-symmetric, so they cross exactly at the midpoint, where the dash pattern is centred on a gap.
   Scroll drawing (socDraw): each line is revealed along its own length through a solid copy in a mask
   (stroke-dashoffset), progress follows the scroll: rules first, then the connectors, then the arcs; scrolling back
   erases them. prefers-reduced-motion: everything is simply shown. */
var socN=0;
function socPath(A,B,v,f){/* plain straight diagonals at (almost exactly) the inner-tangent angle, no bends: set a hair
   flatter so each one cuts just inside the circle's edge and runs on underneath it (hidden by the circle mask) */
  var r=A.r,D=Math.hypot(B.cx-A.cx,B.cy-A.cy),ph=Math.asin(Math.min(1,1.84*r/D)),d=[Math.cos(ph),v*Math.sin(ph)],
    M=[(A.cx+B.cx)/2,(A.cy+B.cy)/2],
    /* run from the crossing to where the line meets the circle, plus a little way underneath it */
    mx=M[0]-A.cx,my=M[1]-A.cy,bb=(mx*d[0]+my*d[1]),cc=mx*mx+my*my-r*r,dis=Math.max(0,bb*bb-cc),L=(bb-Math.sqrt(dis))+.3*r,
    P=[M[0]-d[0]*L,M[1]-d[1]*L],Q=[M[0]+d[0]*L,M[1]+d[1]*L];
  return 'M'+f(P[0])+' '+f(P[1])+'L'+f(Q[0])+' '+f(Q[1])}
/* o: {cls,W,H,sw,dash,rules:[y],x0,x1,circles:[{cx,cy,r}],pairs:[[A,B]],arcs:[d],ow (outline width)} */
function socGeo(o){var f=function(n){return (+n).toFixed(2)},id='sg'+(++socN),big='x="-4000" y="-4000" width="'+(o.W+8000)+'" height="'+(o.H+8000)+'"',
    defs='<mask id="'+id+'h" maskUnits="userSpaceOnUse" '+big+'><rect '+big+' fill="#fff"/>'+o.circles.map(function(c){return '<circle cx="'+f(c.cx)+'" cy="'+f(c.cy)+'" r="'+f(c.r-(o.ow||1)/2)+'" fill="#000"/>'}).join('')+'</mask>',
    body='',k=0,
    dashed=function(d,cls,st){var m=id+'d'+(k++);defs+='<mask id="'+m+'" maskUnits="userSpaceOnUse" '+big+'><path class="gd-m" data-st="'+st+'" d="'+d+'" fill="none" stroke="#fff" stroke-width="'+f(o.sw*4)+'"/></mask>';
      return '<g mask="url(#'+m+')"><path class="'+cls+'" d="'+d+'"/></g>'};
  o.rules.forEach(function(y,i){body+='<path class="gd gd-r" data-st="r'+i+'" d="M'+f(o.x0)+' '+f(y)+'H'+f(o.x1)+'"/>'});
  /* the circle outlines are drawn too, together with the rest of the line work (the icons come in after) */
  o.circles.forEach(function(c){body+='<path class="gd gd-c" data-st="c" d="M'+f(c.cx)+' '+f(c.cy-c.r+(o.ow||1)/2)+'a'+f(c.r-(o.ow||1)/2)+' '+f(c.r-(o.ow||1)/2)+' 0 1 1 0 '+f(2*c.r-(o.ow||1))+'a'+f(c.r-(o.ow||1)/2)+' '+f(c.r-(o.ow||1)/2)+' 0 1 1 0 '+f(-(2*c.r-(o.ow||1)))+'"/>'});
  var dsh='';o.pairs.forEach(function(pr){[1,-1].forEach(function(v){dsh+=dashed(socPath(pr[0],pr[1],v,f),'sx','x')})});
  o.arcs.forEach(function(d){dsh+=dashed(d,'ga','a')});
  return '<svg class="'+o.cls+' gd-svg" width="'+o.W+'" height="'+o.H+'" viewBox="0 0 '+o.W+' '+o.H+'" aria-hidden="true" fill="none" stroke-width="'+o.sw+'" style="stroke:var(--line)" shape-rendering="geometricPrecision"><defs>'+defs+'</defs>'+
    body+'<g mask="url(#'+id+'h)" stroke-dasharray="'+o.dash.join(' ')+'">'+dsh+'</g></svg>'}
/* the two connectors cross at their midpoints: shift each dash pattern so the crossing falls in the middle of a gap */
function socSx(root){$$('path.sx',root).forEach(function(p){var g=p.closest('[stroke-dasharray]'),da=g?(g.getAttribute('stroke-dasharray')||'').split(/[ ,]+/).map(parseFloat):[];
  if(da.length<2||!p.getTotalLength)return;var P=da[0]+da[1],L=p.getTotalLength();if(!L)return;
  p.setAttribute('stroke-dashoffset',(((da[0]+da[1]/2-L/2)%P+P)%P).toFixed(2))})}
/* scroll-linked drawing of one block (box = the element whose position drives the progress) */
var socBoxes=[];
function socDraw(box){if(socBoxes.indexOf(box)<0)socBoxes.push(box);
  var items=[];$$('.gd-svg .gd, .gd-svg .gd-m',box).forEach(function(p){var L=p.getTotalLength?p.getTotalLength():0;p.style.strokeDasharray=L+' '+(L+2);var sv=p.ownerSVGElement,W=(sv&&sv.viewBox&&sv.viewBox.baseVal&&sv.viewBox.baseVal.width)||1,bx=0;try{bx=p.getBBox().x}catch(e){}
    items.push({p:p,L:L,st:p.getAttribute('data-st'),fx:Math.max(0,Math.min(1,bx/W))})});
  box._gd=items;socTick()}
var socRaf=0;
function socUpd(){socRaf=0;socBoxes.forEach(function(box){if(!box._gd||!box.offsetParent&&box.getClientRects().length===0)return;
  var r=box.getBoundingClientRect(),vh=innerHeight,pr=reduce?1:Math.max(0,Math.min(1,(vh*.95-r.top)/(r.height*.55+vh*.3)));
  box._maxPr=Math.max(box._maxPr||0,pr);pr=box._maxPr;
  var nr=box._gd.filter(function(i){return i.st&&i.st[0]==='r'}).length||1;
  var gi=Math.max(0,Math.min(1,(pr-.8)/.2));box.style.setProperty('--gi',(gi<.5?4*gi*gi*gi:1-Math.pow(-2*gi+2,3)/2).toFixed(3));
  /* everything is drawn from left to right: each line starts when the sweep reaches its left end */
  box._gd.forEach(function(i){var a,b;if(i.st[0]==='r'){var k=+i.st.slice(1);a=k*.05;b=a+.55}else{var len=i.st==='c'?.2:i.st==='x'?.26:.2;a=.04+i.fx*.5;b=a+len}
    var q=Math.max(0,Math.min(1,(pr-a)/(b-a)));q=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;
    i.p.style.strokeDashoffset=(i.L*(1-q)).toFixed(2)})})}
function socTick(){if(!socRaf)socRaf=requestAnimationFrame(socUpd)}
addEventListener('scroll',socTick,{passive:true});rsReg(socTick);

/* ---------- tablet socials: one 1920×718 frame (scaled), circles r=152.5: Telegram above Behance, LinkedIn to the right ---------- */
(function(){var s=document.querySelector('#socials-t .soc');if(!s||s.querySelector('.soc-deco'))return;
  var r=152.5,tg={cx:1012.5,cy:252.5,r:r},be={cx:1012.5,cy:557.5,r:r},li={cx:1652.5,cy:557.5,r:r};
  s.insertAdjacentHTML('afterbegin',socGeo({cls:'soc-deco',W:1920,H:718,sw:2,dash:[23,23],rules:[100,405,710],x0:0,x1:1920,circles:[tg,be,li],pairs:[[be,li]],ow:2,
    arcs:['M707.5 100A152.5 152.5 0 0 1 707.5 405','M707.5 405A152.5 152.5 0 0 1 707.5 710','M1957.5 405A152.5 152.5 0 0 0 1957.5 710']}));
  var sv=s.querySelector('svg.soc-deco');sv.setAttribute('preserveAspectRatio','none');socSx(s);socDraw(s);})();

/* ---------- socials decoration rebuilt geometrically: dashed arcs tangent to the rules, X = inner common tangents of the two circles ---------- */
/* desktop socials: the line drawing is built as inline vector SVG from the real circle positions
   (the old <img> was a raster recoloured by a filter: jagged dashes, and its arcs could miss the circles by a pixel) */
(function(){var soc=document.querySelector('#socials .soc');if(!soc)return;var img=soc.querySelector('img.soc-lines');
  function draw(){var z=parseFloat(document.body.style.zoom)||1,sr=soc.getBoundingClientRect();
    /* layout geometry (offset*), not getBoundingClientRect: the circles are scaled to 0 for their draw-in, which would
       collapse the measured radius and drop the rules through the circle centres */
    var g=function(sel){var e=soc.querySelector(sel);if(!e)return null;var x=0,y=0,n=e;while(n&&n!==soc){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}
      if(n!==soc){var r=e.getBoundingClientRect();return {cx:(r.left-sr.left+r.width/2)/z,cy:(r.top-sr.top+r.height/2)/z,r:e.offsetWidth/2}}
      return {cx:x+e.offsetWidth/2,cy:y+e.offsetHeight/2,r:e.offsetWidth/2}};
    var tg=g('.soc-tg'),be=g('.soc-be'),li=g('.soc-in');if(!tg||!be||!li||!tg.r)return;
    var W=soc.offsetWidth,H=soc.offsetHeight,f=function(n){return n.toFixed(2)};
    var arc=function(c,dx,side){var x=c.cx+dx;return '<path d="M'+f(x)+' '+f(c.cy-c.r)+'A'+f(c.r)+' '+f(c.r)+' 0 0 '+side+' '+f(x)+' '+f(c.cy+c.r)+'"/>'};
    /* inner common tangents of Behance and LinkedIn: they cross between the circles, segments run tangent point to tangent point */
    var ad=function(c,dx,side){var x=c.cx+dx;return 'M'+f(x)+' '+f(c.cy-c.r)+'A'+f(c.r)+' '+f(c.r)+' 0 0 '+side+' '+f(x)+' '+f(c.cy+c.r)};
    var svg=socGeo({cls:'soc-geo-d',W:W,H:H,sw:1.4,dash:[23,23],rules:[tg.cy-tg.r,tg.cy+tg.r,be.cy+be.r],x0:-400,x1:W+400,circles:[tg,be,li],pairs:[[be,li]],ow:1.4,
      arcs:[ad(tg,-2*tg.r,1),ad(be,-2*be.r,1),ad(li,2*li.r,0),ad(li,4*li.r,0)]});
    var old=soc.querySelector('svg.soc-geo-d');if(old)old.outerHTML=svg;else soc.insertAdjacentHTML('afterbegin',svg);socSx(soc);socDraw(soc);
    if(img)img.style.display='none';
  }
  draw();addEventListener('load',draw);addEventListener('resize',draw);
})();

/* ---------- "why me" block: bottom decorations sit on the bottom edge of the last card row; the globe stays still ---------- */
function decoAlign(){$$('.cv.hm').forEach(function(cv){
  var cs=$$('.c32',cv).filter(function(c){return !c.classList.contains('d')});if(!cs.length)return;
  var off=function(n){var y=0;while(n&&n!==cv){y+=n.offsetTop;n=n.offsetParent}return y};var bot=Math.max.apply(null,cs.map(function(c){return off(c)+c.offsetHeight}));
  $$('.deco.br-bl,.deco.spin,.deco.still',cv).forEach(function(d){d.classList.remove('spin');d.classList.add('still');d.style.top=(bot-d.offsetHeight)+'px'});
})}
decoAlign();addEventListener('load',decoAlign);rsReg(decoAlign);[600,1500,3000].forEach(function(t){setTimeout(decoAlign,t)});
new MutationObserver(function(){setTimeout(decoAlign,120)}).observe(R,{attributes:true,attributeFilter:['data-lang']});
/* touch: slider images take colour while centred */
if(!matchMedia('(hover:hover)').matches&&'IntersectionObserver' in window){var sio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('bw-on',e.isIntersecting)})},{rootMargin:'0px -30% 0px -30%'});$$('.sl-item,.cv .wk,.m-work,.pf-img').forEach(function(i){sio.observe(i)})}

/* ---------- footer e-mail: same letter roll as the header logo ---------- */
$$('.f-mail,.m-mail').forEach(function(a){if(a.querySelector('.rl'))return;var t=a.textContent.trim();a.setAttribute('aria-label',t);a.textContent='';
  t.split('').forEach(function(ch,i){var s=document.createElement('span');s.className=ch==='@'?'rl at':'rl';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i);s.textContent=ch;a.appendChild(s)});a.classList.add('roll')});

/* ---------- phone socials: the three circles in one row, big enough to tap, linked by dashed diagonals ----------
   360-wide frame (scaled to the screen): circles r=48 centred at 60/180/300 touch both rules; in each gap the two
   inner common tangents of the neighbouring circles cross — that is the dashed X */
(function(){var g=document.querySelector('.m-circles .sg-in');if(!g||g.querySelector('.sg-geo'))return;
  var C=[60,180,300].map(function(x){return {cx:x,cy:48,r:48}});
  g.insertAdjacentHTML('afterbegin',socGeo({cls:'sg-geo',W:360,H:96,sw:.7,dash:[4.5,3.2],rules:[.35,95.65],x0:-400,x1:760,circles:C,pairs:[[C[0],C[1]],[C[1],C[2]]],ow:1,
    arcs:['M12 0A48 48 0 0 0 12 96','M348 0A48 48 0 0 1 348 96']}));socSx(g);socDraw(g.closest('.m-circles')||g);
  var cs=$$('.m-c',g),pos={tg:132},ord=[];cs.forEach(function(c){ord.push(c)});
  /* Behance left, Telegram in the middle, LinkedIn right */
  var tg=cs.filter(function(c){return c.classList.contains('tg')})[0],rest=cs.filter(function(c){return c!==tg});
  [[rest[0],12],[tg,132],[rest[1],252]].forEach(function(p){if(p[0]){p[0].style.left=p[1]+'px';p[0].style.top='0'}});
})();

/* ---------- socials (every layout): first the lines draw out from the middle, then the circles grow from 0 ---------- */
(function(){var boxes=$$('.m-circles,.social .soc');boxes.forEach(function(b){b.classList.add('dr')});
  if(reduce||!('IntersectionObserver' in window)){boxes.forEach(function(b){b.classList.add('drawn')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('drawn');io.unobserve(t);
    /* once drawn, drop the draw-in styles so the circles' own hover transitions (fill, icon colour, ring) work without delay */
    setTimeout(function(){t.classList.remove('dr','drawn')},2700)}})},{rootMargin:'0px 0px -15% 0px'});
  boxes.forEach(function(b){io.observe(b)});
})();

/* ---------- cookies notice + Yandex Metrica (loaded only after "accept"; counter id lives in metrika.json) ---------- */
(function(){
  var KEY='mariart-cookies',st=null;try{st=localStorage.getItem(KEY)}catch(e){}
  var cfg=window.MARIART_METRIKA||{},id=String(cfg.id||'').replace(/\D/g,'');
  function metrika(){if(!id||window.ym)return;
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+id,'ym');
    ym(+id,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});}
  if(st==='yes'){metrika();return}
  if(st==='no')return;
  var T={ru:{t:'Сайт использует cookie и Яндекс Метрику, чтобы понимать, как им пользуются. Подробнее — в ',p:'политике конфиденциальности',ok:'принять',no:'отказаться'},
         en:{t:'This site uses cookies and Yandex Metrica to understand how it is used. Details in the ',p:'privacy policy',ok:'accept',no:'decline'}};
  var b=document.createElement('div');b.className='ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','cookies');
  function fill(){var L=T[lang()]||T.en;b.innerHTML='<p class="ck-t">'+L.t+'<a href="#" class="ck-pol">'+L.p+'</a>.</p><div class="ck-b"><button type="button" class="ck-ok">'+L.ok+'</button><button type="button" class="ck-no">'+L.no+'</button></div>';
    b.querySelector('.ck-pol').addEventListener('click',function(e){e.preventDefault();var d=document.getElementById(lang()==='ru'?'pol-ru':'pol-us');if(d&&d.showModal)d.showModal()});
    b.querySelector('.ck-ok').addEventListener('click',function(){done('yes')});b.querySelector('.ck-no').addEventListener('click',function(){done('no')});magnetAll();}
  function done(v){try{localStorage.setItem(KEY,v)}catch(e){}if(v==='yes')metrika();b.classList.remove('on');setTimeout(function(){b.remove()},600)}
  fill();document.body.appendChild(b);setTimeout(function(){b.classList.add('on')},2600);
  new MutationObserver(fill).observe(R,{attributes:true,attributeFilter:['data-lang']});
})();

/* phone/tablet header takes the colour of the first block under it (black hero -> black header, grey page -> grey header) */
(function(){var h=document.querySelector('.m-head');if(!h)return;
  function bgOf(el){while(el&&el!==document.body){var c=getComputedStyle(el).backgroundColor;if(c&&c!=='transparent'&&!/rgba\(\d+, \d+, \d+, 0\)/.test(c))return c;el=el.parentElement}return getComputedStyle(document.body).backgroundColor}
  function paint(){var n=h.nextElementSibling;while(n&&(!n.offsetHeight||/^(SCRIPT|STYLE)$/.test(n.tagName)))n=n.nextElementSibling;if(!n)return;
    var probe=n,deep=n;for(var i=0;i<4&&deep.firstElementChild;i++){deep=deep.firstElementChild;var c=getComputedStyle(deep).backgroundColor;if(c&&!/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(c)&&deep.offsetWidth>=n.offsetWidth*.9){probe=deep;break}}
    h.style.setProperty('background',bgOf(probe),'important')}
  paint();addEventListener('load',paint);addEventListener('resize',paint);
})();

/* desktop footer: white [contacts] button (same as in the header) under the e-mail; the [contacts] link leaves the middle column */
(function(){var f=document.querySelector('footer:not(.m-foot) .f-first'),hb=document.querySelector('.d-view header .btn');if(!f||!hb||f.querySelector('.f-cta'))return;
  var b=hb.cloneNode(true);b.classList.add('f-cta');b.classList.remove('hd-in');b.removeAttribute('style');f.appendChild(b);
  $$('footer:not(.m-foot) .f-nav a[href="contacts.html"]').forEach(function(a){var li=a.closest('li');(li||a).remove()});
  /* the language switch takes the freed place in the middle column */
  var nav=document.querySelector('footer:not(.m-foot) .f-nav'),lg=document.querySelector('footer:not(.m-foot) .f-first .lgx');
  if(nav&&lg){var li=document.createElement('li');li.className='f-lgli';li.appendChild(lg);nav.appendChild(li);var row=document.querySelector('footer:not(.m-foot) .f-first .f-row');if(row&&!row.querySelector('*:not(:empty)'))row.style.display='none';}
})();

/* phone/tablet footer: policy goes to the right column; the language switch takes the [contacts] place; white contacts button under the e-mail */
(function(){var ft=document.querySelector('footer.m-foot');if(!ft||ft.querySelector('.m-fcta'))return;
  var ul=ft.querySelector('.m-navs ul'),lg=ft.querySelector('.m-frow .lgx');
  $$('a[href="contacts.html"]',ul).forEach(function(a){var li=a.closest('li');(li||a).remove()});
  function mv(){var lg=ft.querySelector('.m-frow .lgx');if(!ul||!lg||ft.querySelector('.m-lgli'))return;var li=document.createElement('li');li.className='m-lgli';li.appendChild(lg);ul.appendChild(li);var row=ft.querySelector('.m-frow');if(row)row.style.display='none'}
  mv();addEventListener('load',mv);setTimeout(mv,400);setTimeout(mv,1500);
  var mail=ft.querySelector('.m-mail');if(mail){var b=document.createElement('a');b.className='m-fcta';b.href='contacts.html';mail.after(b);
    var tx=function(){b.textContent=lang()==='ru'?'контакты':'contacts';var z=parseFloat(document.body.style.zoom)||1;b.style.setProperty('--mailw',(mail.getBoundingClientRect().width/z)+'px')};tx();addEventListener('load',tx);addEventListener('resize',tx);setTimeout(tx,800);new MutationObserver(tx).observe(R,{attributes:true,attributeFilter:['data-lang']});}
})();

/* ---------- accessibility: names, landmarks, heading levels, keyboard access ---------- */
(function(){
  function a11y(){var ru=lang()==='ru';
    /* consent checkboxes get a name */
    $$('.dc-cb,.m-check input[type=checkbox]').forEach(function(c){c.setAttribute('aria-label',ru?'Согласие на обработку персональных данных и с политикой конфиденциальности':'Consent to the processing of personal data and the privacy policy')});
    /* image-only project links are named after their project */
    $$('a.mp-img,a.pf-img,a.wk,a.m-work').forEach(function(a){if(a.textContent.trim())return;var it=a.closest('.mp-it,.pf-it')||a.parentNode,h=it&&it.querySelector('h3,b,.m-cap');var t=(h&&h.textContent.trim())||(a.querySelector('img')&&a.querySelector('img').alt)||'';if(t)a.setAttribute('aria-label',t)});
  }
  a11y();new MutationObserver(function(){setTimeout(a11y,50)}).observe(R,{attributes:true,attributeFilter:['data-lang']});
  /* horizontally scrollable strips can be reached and scrolled from the keyboard */
  $$('.m-works,.mj-posters').forEach(function(el){el.setAttribute('tabindex','0');el.setAttribute('role','region');el.setAttribute('aria-label',(el.classList.contains('mj-posters')?(lang()==='ru'?'Постеры':'Posters'):(lang()==='ru'?'Работы':'Works')))});
  /* big display titles that are divs act as level-2 headings */
  $$('.cv .h61').forEach(function(h){if(!h.getAttribute('role')){h.setAttribute('role','heading');h.setAttribute('aria-level','2')}});
  /* the project page has no <h1>: its hero title is the page heading */
  $$('.pj-t1,.mj-hero > .mj-t:not(.mj-t2)').forEach(function(h){h.setAttribute('role','heading');h.setAttribute('aria-level','1')});
  /* phone/tablet view: landmarks */
  var mv=document.querySelector('.m-view');if(mv){var hd=mv.querySelector('.m-head');if(hd)hd.setAttribute('role','banner');var ft=mv.querySelector('.m-foot');if(ft)ft.setAttribute('role','contentinfo');
    var first=null;[].forEach.call(mv.children,function(c){if(c===hd||c===ft||/^(SCRIPT|STYLE|DIALOG)$/.test(c.tagName)||c.classList.contains('mm'))return;if(!first){first=c}});
    [].forEach.call(mv.children,function(c){if(c===hd||c===ft||c.classList.contains('mm')||/^(SCRIPT|STYLE|DIALOG)$/.test(c.tagName))return;if(!c.getAttribute('role'))c.setAttribute('role',c===first?'main':'region');if(c.getAttribute('role')==='region'&&!c.getAttribute('aria-label')){var hh=c.querySelector('h1,h2,.m-label');c.setAttribute('aria-label',hh?hh.textContent.replace(/[\[\]]/g,'').trim().slice(0,60):'section')}});}
  var mmc=document.querySelector('.mm-card');if(mmc){mmc.setAttribute('role','dialog');mmc.setAttribute('aria-label',lang()==='ru'?'Меню':'Menu')}
  /* dialogs take focus themselves on open, so no focus ring jumps onto the close button */
  $$('dialog.pol').forEach(function(d){d.setAttribute('tabindex','-1');d.setAttribute('autofocus','')});
})();

/* every button: same magnetic pull (buttons created above by script included) */
magnetAll();setTimeout(magnetAll,1500);
})();

/* ---------- desktop "discuss" block fits the screen height ---------- */
(function(){var dc=document.querySelector('.discuss .dc');if(!dc)return;
  function fit(){var z=parseFloat(document.body.style.zoom)||1,H=innerHeight/z,W=Math.min(1920,H*1920/1010);
    dc.style.setProperty('--dcw',W.toFixed(1)+'px')}
  fit();addEventListener('resize',fit);addEventListener('load',fit);
})();

/* ---------- consent box: bottom edge on the baseline of the first line of its sentence (every layout) ---------- */
(function(){var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},R=document.documentElement;var cbs=$$('.dc-cb,.m-check input[type=checkbox]');if(!cbs.length)return;
  function txt(cb){var p=(cb.closest('.m-check')&&cb.closest('.m-check').querySelector('p'))||(cb.parentNode.querySelector('.dc-cbt'));if(!p)return null;
    return $$('span',p).filter(function(s){return s.offsetParent&&/lang-|only/.test(s.className)})[0]||p}
  function al(){cbs.forEach(function(cb){if(!cb.offsetParent)return;var t=txt(cb);if(!t)return;
    var mk=document.createElement('i');mk.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';t.insertBefore(mk,t.firstChild);
    var z=parseFloat(document.body.style.zoom)||1,base=mk.getBoundingClientRect().bottom;mk.remove();
    cb.style.removeProperty('top');var r=cb.getBoundingClientRect(),sc=parseFloat(getComputedStyle(cb).scale)||1,bot=r.top+r.height/2+(r.height/sc)/2;
    var cur=parseFloat(getComputedStyle(cb).top)||0;cb.style.setProperty('top',(cur+(base-bot)/z).toFixed(2)+'px','important')})}
  al();addEventListener('resize',al);addEventListener('load',al);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(al);
  new MutationObserver(function(){setTimeout(al,60)}).observe(R,{attributes:true,attributeFilter:['data-lang']});
})();

/* ---------- slider arrows: micro-interaction after aaroniker's "Arrow micro interaction" (CodePen BbPpOj) ----------
   on press the circle is traced once around and erased again while it spins, the arrow shoots out in its direction,
   its head folds flat, and it slides back in from the other side */
(function(){var bs=document.querySelectorAll('.sl-arrows .sl-btn');if(!bs.length)return;
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(bs,function(b){if(b.querySelector('.ar-ring'))return;
    b.classList.add('ar');if(b.classList.contains('sl-prev'))b.classList.add('ar-l');
    b.insertAdjacentHTML('afterbegin','<i class="ar-i" aria-hidden="true"></i><svg class="ar-ring" viewBox="0 0 44 44" aria-hidden="true"><circle r="20" cy="22" cx="22"/></svg>');
    b.addEventListener('click',function(){if(rm||b.classList.contains('ar-go'))return;b.classList.add('ar-go');setTimeout(function(){b.classList.remove('ar-go')},1600)});
  });
})();

/* ---------- custom cursor stays visible over modal dialogs (privacy policy): a modal sits in the browser's top layer,
   above any z-index, so while one is open the cursor element moves inside it ---------- */
(function(){function sync(){var c=document.getElementById('cur');if(!c)return;
    var d=Array.prototype.filter.call(document.querySelectorAll('dialog[open]'),function(x){return x.matches(':modal')})[0];
    var home=d||document.body;if(c.parentNode!==home)home.appendChild(c)}
  new MutationObserver(sync).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['open']});
})();

/* ---------- slider controls layout + the ring that flies from an arrow into the dot it selects ---------- */
(function(){var A=document.querySelector('.sl-arrows');if(!A)return;
  var pv=A.querySelector('.sl-prev'),nx=A.querySelector('.sl-next'),ds=A.querySelector('.sl-dots');if(!pv||!nx||!ds)return;
  var G=16;
  function lay(){var nl=nx.offsetLeft,w=ds.offsetWidth;if(!w)return;var dl=nl-G-w;
    ds.style.setProperty('left',dl+'px','important');ds.style.setProperty('top',(nx.offsetTop+(nx.offsetHeight-ds.offsetHeight)/2)+'px','important');
    pv.style.setProperty('left',(dl-G-pv.offsetWidth)+'px','important')}
  lay();addEventListener('resize',lay);addEventListener('load',lay);setTimeout(lay,300);
  /* any press on the controls hands the slider over to the visitor: autoplay pauses for a while */
  ['pointerdown','keydown'].forEach(function(ev){A.addEventListener(ev,function(){window.__slPause=Date.now()+9000},true)});
})();
}catch(e){if(window.console)console.error(e)}

/* poster slider: one slide per series, whole posters (never cropped); the small posters switch the big one */
try{ (function(){
  var roots=[].slice.call(document.querySelectorAll('.cps'));
  if(!roots.length)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  roots.forEach(function(root){
    var view=root.querySelector('.cps-view'),track=root.querySelector('.cps-track'),slides=[].slice.call(root.querySelectorAll('.cps-slide')),n=slides.length,
        prev=root.querySelector('.cps-prev'),next=root.querySelector('.cps-next'),count=root.querySelector('.cps-count'),cur=0;
    if(!view||!track||!n)return;
    function pad(k){return (k<10?'0':'')+k}
    function show(k,instant){
      cur=((k%n)+n)%n;
      track.style.transition=(instant||reduce)?'none':'';
      track.style.transform='translate3d('+(-cur*100)+'%,0,0)';
      if(count)count.textContent=pad(cur+1)+' / '+pad(n);
      slides.forEach(function(s,i){
        s.setAttribute('aria-hidden',i===cur?'false':'true');
        [].forEach.call(s.querySelectorAll('button'),function(b){b.tabIndex=(i===cur)?0:-1});
      });
      [cur,(cur+1)%n].forEach(function(i){var im=slides[i].querySelector('.cps-big');if(im&&im.loading==='lazy')im.loading='eager'});
    }
    /* arrows: the same build as the slider of the works (ring + arrow, traced/shot out on press) */
    [prev,next].forEach(function(b){
      if(!b||b.querySelector('.ar-ring'))return;
      b.classList.add('ar');if(b===prev)b.classList.add('ar-l');
      b.insertAdjacentHTML('afterbegin','<i class="ar-i" aria-hidden="true"></i><svg class="ar-ring" viewBox="0 0 44 44" aria-hidden="true"><circle r="20" cy="22" cx="22"/></svg>');
      b.addEventListener('click',function(){if(reduce||b.classList.contains('ar-go'))return;b.classList.add('ar-go');setTimeout(function(){b.classList.remove('ar-go')},1600)});
    });
    if(prev)prev.addEventListener('click',function(){show(cur-1)});
    if(next)next.addEventListener('click',function(){show(cur+1)});
    view.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'){e.preventDefault();show(cur-1)}
      else if(e.key==='ArrowRight'){e.preventDefault();show(cur+1)}
    });
    /* drag with a mouse / swipe with a finger (vertical scrolling stays with the page) */
    var sx=null,dx=0,id=null;
    function scale(){var r=view.getBoundingClientRect(),w=view.clientWidth;return (w&&r.width)?r.width/w:1}
    view.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&e.button!==0)return;
      if(e.target.closest&&e.target.closest('button'))return;
      sx=e.clientX;dx=0;id=e.pointerId;
    });
    view.addEventListener('pointermove',function(e){
      if(sx===null||e.pointerId!==id)return;
      dx=e.clientX-sx;
      if(Math.abs(dx)>6){
        try{view.setPointerCapture(id)}catch(_){}
        track.style.transition='none';
        track.style.transform='translate3d(calc('+(-cur*100)+'% + '+(dx/scale())+'px),0,0)';
      }
    });
    function end(e){
      if(sx===null||(e&&e.pointerId!==id))return;
      var d=dx/scale();sx=null;
      try{view.releasePointerCapture(id)}catch(_){}
      if(Math.abs(d)>60)show(cur+(d<0?1:-1));else show(cur);
    }
    view.addEventListener('pointerup',end);
    view.addEventListener('pointercancel',end);
    /* the small posters are alternative versions of the same poster */
    slides.forEach(function(s){
      var ths=[].slice.call(s.querySelectorAll('.cps-th')),big=s.querySelector('.cps-big'),main=s.querySelector('.cps-main');
      ths.forEach(function(b){
        b.addEventListener('click',function(){
          if(b.getAttribute('aria-pressed')==='true')return;
          ths.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
          var full=b.getAttribute('data-full'),alt=b.getAttribute('data-alt')||'',thumb=b.getAttribute('data-thumb');
          if(thumb)s.style.setProperty('--bg','url('+thumb+')');
          big.style.opacity='0';
          var im=new Image();
          im.onload=im.onerror=function(){big.src=full;big.alt=alt;requestAnimationFrame(function(){big.style.opacity='1'})};
          im.src=full;
        });
      });
    });
    /* phone / tablet: the poster gets the height that is left on the screen after the text and the controls,
       so the whole slider is visible at once and the arrows are always reachable */
    if(root.classList.contains('cps-m')){
      var fit=function(){
        var z=parseFloat(getComputedStyle(document.body).zoom)||1,cvh=innerHeight/z,infoH=0;
        slides.forEach(function(s){var i=s.querySelector('.cps-info');if(i)infoH=Math.max(infoH,i.offsetHeight)});
        var cw=view.clientWidth;if(!cw)return;
        var ph=Math.max(200,Math.min(cvh-infoH-142-24,cw*1.4142,600));
        root.style.setProperty('--ph',Math.round(ph)+'px');
      };
      fit();
      addEventListener('resize',fit);addEventListener('orientationchange',fit);
      if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
      if(window.ResizeObserver){var ro=new ResizeObserver(fit);slides.forEach(function(s){var i=s.querySelector('.cps-info');if(i)ro.observe(i)})}
    }
    show(0,true);
  });
})(); }catch(e){if(window.console)console.error(e)}
