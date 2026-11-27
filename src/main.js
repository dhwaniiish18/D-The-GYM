
/* ===== CENTRAL PHOTO DATA: add photographs here only. ===== */
import "./style.css";
import {CATS,GALLERY,BEFORE_AFTER,IMG,PROGRAM_PHOTOS,UNISEX_PHOTOS,GYM_PHOTOS} from "./data/gallery.js";
import {PROGRAM_GROUPS,PLANS,WHY,FAQ} from "./data/content.js";
import {REVIEWS,GOOGLE} from "./data/reviews.js";
import {INSTAGRAM} from "./data/social.js";
import {answer,GREETING,QUICK,CHAT,SYSTEM_PROMPT,LIMITED_NOTE} from "./data/knowledge.js";
document.documentElement.style.setProperty("--logo",`url("${IMG.logo}")`);
const WA="919999880082",ADDR="E-2/241, Above Axis Bank, 2nd Floor, Near Metro Pillar No. 169, Shastri Nagar, Delhi";
/* ===== END DATA ===== */
const $=s=>document.querySelector(s),bg=(el,u)=>{if(u){el.style.backgroundImage=`url("${u}")`;el.textContent=""}};
bg($("#hero"),IMG.hero);bg($("#coachImg"),IMG.coach);bg($("#asiaImg"),IMG.asia);
$("#dir").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Dronacharya's The Gym, "+ADDR);
$("#mb").onclick=e=>{const o=$("#nav").classList.toggle("open");e.target.setAttribute("aria-expanded",o)};$("#nav").onclick=e=>{if(e.target.tagName=="A")$("#nav").classList.remove("open")};
/* gallery */
let cat="All",cur=[],idx=0;
function draw(){const c=$("#chips");c.innerHTML="";["All",...CATS.filter(k=>GALLERY.some(g=>g.cat==k))].forEach(k=>{const b=document.createElement("button");b.textContent=k;b.setAttribute("aria-pressed",k==cat);b.onclick=()=>{cat=k;draw()};c.append(b)});
cur=GALLERY.filter(g=>cat=="All"||g.cat==cat);const g=$("#grid");g.innerHTML="";
if(!cur.length){g.innerHTML='<div class="empty">Photographs for this category are being added.</div>';return}
cur.forEach((p,i)=>{const f=document.createElement("figure");f.tabIndex=0;f.innerHTML=`<img loading="lazy" src="${p.src}" alt="${p.alt||p.cat}"><figcaption>${p.cat}</figcaption>`;f.onclick=()=>open(i);f.onkeydown=e=>{if(e.key=="Enter")open(i)};g.append(f)})}
function open(i){idx=(i+cur.length)%cur.length;const p=cur[idx];$("#lbi").src=p.src;$("#lbi").alt=p.alt||p.cat;$("#lbc").textContent=p.cat+" · "+(idx+1)+"/"+cur.length;$("#lb").classList.add("on")}
$("#lbx").onclick=()=>$("#lb").classList.remove("on");$("#lbp").onclick=()=>open(idx-1);$("#lbn").onclick=()=>open(idx+1);
addEventListener("keydown",e=>{if(!$("#lb").classList.contains("on"))return;if(e.key=="Escape")$("#lbx").click();if(e.key=="ArrowLeft")open(idx-1);if(e.key=="ArrowRight")open(idx+1)});draw();
/* before/after */
const ba=$("#ba");if(!BEFORE_AFTER.length)$("#transform").hidden=true
BEFORE_AFTER.forEach(t=>{const d=document.createElement("div");d.className="cmp";d.innerHTML=`<img loading="lazy" src="${t.after}" alt="After: ${t.label||""}"><img class="top" loading="lazy" src="${t.before}" alt="Before: ${t.label||""}"><input type="range" min="0" max="100" value="50" aria-label="Compare before and after">`;d.querySelector("input").oninput=e=>d.querySelector(".top").style.clipPath=`inset(0 ${100-e.target.value}% 0 0)`;ba.append(d)});
/* programs */
PROGRAM_GROUPS.forEach(({group,items})=>{const h=document.createElement("h3"),grid=document.createElement("div"),og=document.createElement("optgroup");h.className="pg";h.textContent=group;grid.className="pgrid";og.label=group;$("#g").append(og);$("#cards").append(h,grid);
 items.forEach(([t,d])=>{const ph=PROGRAM_PHOTOS[group+"|"+t],v=group+": "+t,c=document.createElement("article");c.className="card";
  c.innerHTML=`<figure class="ph${ph?"":" empty"}">${ph?`<img src="${ph.src}" alt="${ph.alt}" loading="lazy" style="object-position:${ph.pos||"center"}">`:""}</figure><h3>${t}</h3><p>${d}</p><button class="t" type="button">Explore program</button>`;
  c.querySelector("button").onclick=()=>{$("#g").value=v;$("#enquiry").scrollIntoView({behavior:"smooth"})};grid.append(c);og.append(new Option(t,v))})});
/* plans */
PLANS.forEach(([n,p])=>{const c=document.createElement("div");c.className="price"+(n=="1 Year"?" best":"");c.innerHTML=`<h3>${n}</h3><div class="p">${p}</div><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent("Hello, I’m interested in the "+n+" membership ("+p+") at Dronacharya’s The Gym.")}">Join now</a>`;$("#plansEl").append(c);$("#m").add(new Option(n+" — "+p,n+" — "+p))});
/* form */
$("#f").onsubmit=e=>{e.preventDefault();let bad=0;const chk=(el,ok,msg)=>{el.setAttribute("aria-invalid",!ok);el.parentElement.querySelector(".err").textContent=ok?"":msg;if(!ok)bad++};
const n=$("#n"),ph=$("#ph"),g=$("#g"),m=$("#m"),num=ph.value.replace(/[\s+\-]/g,"").replace(/^91(?=\d{10}$)/,"");
chk(n,n.value.trim().length>=2,"Enter your name.");chk(ph,/^[6-9]\d{9}$/.test(num),"Enter a valid 10-digit Indian mobile number.");chk(g,!!g.value,"Choose a fitness goal.");chk(m,!!m.value,"Choose a membership.");
const ok=$("#ok");if(bad){ok.style.color="#ff8a7a";ok.textContent="Please fix the highlighted fields.";return}
const t=`Hello, I’d like to join Dronacharya’s The Gym.\nName: ${n.value.trim()}\nPhone: ${num}\nGoal: ${g.value}\nMembership: ${m.value}\nMessage: ${$("#msg").value.trim()||"-"}`;
ok.style.color="";ok.textContent="Opening WhatsApp with your details…";window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,"_blank","noopener")};
/* counters + back to top */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);const el=x.target,to=+el.dataset.n,s=performance.now();(function f(t){const k=Math.min((t-s)/1600,1);el.textContent=Math.round(to*(1-Math.pow(1-k,3)))+(k==1?"+":"");if(k<1)requestAnimationFrame(f)})(s)}),{threshold:.6});document.querySelectorAll("[data-n]").forEach(e=>io.observe(e));
addEventListener("scroll",()=>$("#top").classList.toggle("on",scrollY>700));$("#top").onclick=()=>scrollTo({top:0,behavior:"smooth"});

/* women + reviews */
const wp=$("#wpics");UNISEX_PHOTOS.forEach(p=>{const i=document.createElement("img");i.loading="lazy";i.src=p.src;i.alt=p.alt;wp.append(i)});
$("#wwa").href=`https://wa.me/${WA}?text=${encodeURIComponent("Hello, I’d like to know about women’s training at Dronacharya’s The Gym.")}`;
const gu=GOOGLE.url||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Dronacharya's The Gym, "+ADDR);
$("#rread").href=gu;$("#rwrite").href=GOOGLE.writeUrl||gu;
if(GOOGLE.rating)$("#rsum").textContent=`${GOOGLE.rating} ★ rating`+(GOOGLE.count?` from ${GOOGLE.count} Google reviews`:" on Google");
const rl=$("#rlist");rl.hidden=!REVIEWS.length;
const add=r=>{const q=document.createElement("blockquote"),s=document.createElement("div"),p=document.createElement("p"),b=document.createElement("b");q.className="rv";s.className="stars";s.textContent="★".repeat(r.rating||5);s.setAttribute("aria-label",(r.rating||5)+" out of 5 stars");p.textContent=r.text;b.textContent=r.name+(r.when?" · "+r.when:"");q.append(s,p,b);rl.append(q)};REVIEWS.forEach(add);
/* chatbot */
const cp=$("#cp"),cm=$("#cm"),hist=[];
function say(t,w){const d=document.createElement("div");d.className=w;t.split(/(https?:\/\/\S+)/).forEach(x=>{if(/^https?:/.test(x)){const a=document.createElement("a");a.href=x;a.target="_blank";a.rel="noopener";a.textContent=x.replace(/^https?:\/\//,"");d.append(a)}else d.append(x)});cm.append(d);cm.scrollTop=cm.scrollHeight}
let aiDown=false;
async function aiReply(msgs){
 const w=[...msgs];while(w.length&&w[0].role!="user")w.shift();if(!w.length)return null;
 if(window.__PREVIEW__){const s=await window.claude?.use?.("sample");if(!s)return null;
  const o=await s(w.map((x,i)=>i?x:{role:"user",content:SYSTEM_PROMPT+"\n\nThe conversation starts now. Visitor: "+x.content}),{cache:false});return (o.text||"").trim()||null}
 if(!CHAT.useAI)return null;
 const x=await fetch(CHAT.endpoint,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:w})});
 return x.ok?((await x.json()).reply||null):null}
async function ask(q){say(q,"me");hist.push({role:"user",content:q});
 const ty=document.createElement("div");ty.className="bot typing";ty.textContent="…";cm.append(ty);cm.scrollTop=cm.scrollHeight;
 let r=null;try{r=await aiReply(hist.slice(-20))}catch(e){}
 ty.remove();
 if(r){aiDown=false;$("#cs").textContent="AI fitness assistant"}else{r=(aiDown?"":LIMITED_NOTE+"\n\n")+answer(q);aiDown=true;$("#cs").textContent="Limited mode: AI offline"}
 hist.push({role:"assistant",content:r});say(r,"bot")}
function openChat(q){cp.hidden=false;$("#cb").setAttribute("aria-expanded","true");if(!cm.children.length)say(GREETING,"bot");q?ask(q):$("#ci").focus()}
function closeChat(){cp.hidden=true;$("#cb").setAttribute("aria-expanded","false");$("#cb").focus()}
QUICK.forEach(([l,q])=>{const b=document.createElement("button");b.type="button";b.textContent=l;b.onclick=()=>ask(q);$("#cq").append(b)});
$("#cb").onclick=()=>cp.hidden?openChat():closeChat();$("#cx").onclick=closeChat;$("#wask").onclick=()=>openChat("Is it a unisex gym? Do you train women?");
$("#cf").onsubmit=e=>{e.preventDefault();const i=$("#ci"),q=i.value.trim();if(q){i.value="";ask(q)}};
addEventListener("keydown",e=>{if(e.key=="Escape"&&!cp.hidden&&!$("#lb").classList.contains("on"))closeChat()});

/* v2: loader, nav, reveal, content, links */
const JOIN=`https://wa.me/${WA}?text=${encodeURIComponent("Hello, I am interested in joining Dronacharya’s The Gym. Please share the membership details.")}`;
["#hwa","#fwa","#cwa","#ewa"].forEach(s=>$(s).href=JOIN);
WHY.forEach(([t,d],i)=>{const e=document.createElement("div");e.className="why";e.innerHTML=`<span>${String(i+1).padStart(2,"0")}</span><h3>${t}</h3><p>${d}</p>`;$("#whyEl").append(e)});
FAQ.forEach(([q,a])=>{const e=document.createElement("details");e.innerHTML=`<summary>${q}</summary><p>${a}</p>`;$("#faqEl").append(e)});
$("#fprog").innerHTML=PROGRAM_GROUPS.map(g=>`<li><a href="#programs">${g.group}</a></li>`).join("");
const pics=(el,list)=>list.forEach(p=>{const i=document.createElement("img");i.loading="lazy";i.src=p.src;i.alt=p.alt||p.cat||"";el.append(i)});
$("#gym").hidden=!GYM_PHOTOS.length;pics($("#gymgrid"),GYM_PHOTOS);pics($("#sgrid"),GALLERY.slice(0,4));
if(!window.__PREVIEW__){const f=document.createElement("iframe");f.src="https://www.google.com/maps?q="+encodeURIComponent("Dronacharya's The Gym, "+ADDR)+"&output=embed";f.title="Dronacharya’s The Gym on Google Maps";f.loading="lazy";$("#map").append(f)}
$("#cs").textContent=CHAT.useAI?"AI fitness assistant":"Automated gym assistant";
if(GOOGLE.useApi)fetch("/api/reviews").then(r=>r.json()).then(d=>{if(d.reviews?.length){rl.innerHTML="";rl.hidden=false;d.reviews.forEach(add);if(d.rating)$("#rsum").textContent=`${d.rating} ★ rating`+(d.count?` from ${d.count} Google reviews`:"")}}).catch(()=>{});
const nv=document.querySelector("nav"),hl=$(".hlogo");addEventListener("scroll",()=>{nv.classList.toggle("solid",scrollY>40);if(scrollY<900)hl.style.transform=`translateY(${scrollY*.12}px)`},{passive:true});
const lk=[...document.querySelectorAll('#nav a[href^="#"]')],so=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)lk.forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+x.target.id))}),{rootMargin:"-45% 0px -50% 0px"});lk.forEach(a=>{const s=document.querySelector(a.getAttribute("href"));s&&so.observe(s)});
const ro=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");ro.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll("section h2,.card,.price,.stat,.frame,.wpics img,.rv,.why,details,.tl li,.pills li,.igc").forEach(e=>{e.classList.add("rvl");e.style.setProperty("--d",Math.min([...e.parentElement.children].indexOf(e),6)*70+"ms");ro.observe(e)});
if(matchMedia("(pointer:fine)").matches)document.querySelectorAll(".btn").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});
const ld=$("#ld"),hide=()=>{ld.classList.add("off");setTimeout(()=>ld.remove(),800)};addEventListener("load",()=>setTimeout(hide,700));setTimeout(hide,3500);

/* v4: social links + optional live Instagram feed */
document.querySelectorAll(".igcoach").forEach(a=>a.href=INSTAGRAM.coach);
document.querySelectorAll(".glink:not(#rread):not(#rwrite)").forEach(a=>a.href=gu);
if(INSTAGRAM.useFeed&&!window.__PREVIEW__)fetch("/api/instagram-feed").then(r=>r.json()).then(d=>{if(!d.posts?.length)return;$("#igfeed").hidden=false;d.posts.slice(0,6).forEach(p=>{const a=document.createElement("a"),i=document.createElement("img");a.href=p.permalink;a.target="_blank";a.rel="noopener noreferrer";i.loading="lazy";i.src=p.image;i.alt=(p.caption||"Instagram post").slice(0,110);a.append(i);$("#igfeedgrid").append(a)})}).catch(()=>{});
