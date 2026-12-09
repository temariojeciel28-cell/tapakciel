const P=[
{id:1,n:"Marquina Oxford",c:"Men's Shoes",p:4200,s:8,col:"#3b2418",t:"shoe",img:"m1.jpg"},
{id:2,n:"Alcala Derby",c:"Men's Shoes",p:3650,s:3,col:"#1c1c1f",t:"shoe",img:"m2.jpg"},
{id:3,n:"Rizal Penny Loafer",c:"Men's Shoes",p:3200,s:12,col:"#7a3b22",t:"loafer",img:"m3.jpg"},
{id:4,n:"Legazpi Monk Strap",c:"Men's Shoes",p:4800,s:0,col:"#5a2d1a",t:"loafer",img:"m4.jpg"},
{id:5,n:"Aguinaldo Cap-Toe",c:"Men's Shoes",p:4500,s:6,col:"#111114",t:"shoe",img:"m5.jpg"},
{id:6,n:"Luna Brogue",c:"Men's Shoes",p:3900,s:10,col:"#8a5230",t:"shoe",img:"m6.jpg"},
{id:7,n:"Bonifacio Whole-Cut",c:"Men's Shoes",p:5200,s:2,col:"#2a1a12",t:"shoe",img:"m7.jpg"},
{id:8,n:"Dagohoy Tassel Loafer",c:"Men's Shoes",p:3400,s:14,col:"#4a2a1a",t:"loafer",img:"m8.jpg"},
{id:9,n:"Magsaysay Double Monk",c:"Men's Shoes",p:4950,s:5,col:"#1b1b1d",t:"loafer",img:"m9.jpg"},
{id:10,n:"Silang Patent Tuxedo",c:"Men's Shoes",p:5500,s:0,col:"#0d0d0f",t:"loafer",img:"m10.jpg"},
{id:11,n:"Mabini Suede Derby",c:"Men's Shoes",p:3800,s:9,col:"#6b5a47",t:"shoe",img:"m11.jpg"},
{id:12,n:"Quezon Wingtip",c:"Men's Shoes",p:4650,s:7,col:"#5b2e1c",t:"shoe",img:"m12.jpg"},
{id:13,n:"Bohol Leather Slide",c:"Women's Sandals",p:1450,s:20,col:"#c28a52",t:"slide",img:"s1.jpg"},
{id:14,n:"Mactan Fisherman",c:"Women's Sandals",p:1890,s:2,col:"#8c4a2a",t:"sandal",img:"s2.jpg"},
{id:15,n:"Siquijor Strap Sandal",c:"Women's Sandals",p:1650,s:15,col:"#2f4a3a",t:"sandal",img:"s3.jpg"},
{id:16,n:"Oslob Cork Slide",c:"Women's Sandals",p:1250,s:0,col:"#d6b27a",t:"slide",img:"s4.jpg"},
{id:17,n:"Mayon Block Heel",c:"Women's Sandals",p:2450,s:8,col:"#b3392f",t:"heel",img:"s5.jpg"},
{id:18,n:"Kawasan Wedge",c:"Women's Sandals",p:2150,s:11,col:"#d9a066",t:"wedge",img:"s6.jpg"},
{id:19,n:"Moalboal Pearl Slide",c:"Women's Sandals",p:1590,s:13,col:"#efe2c8",t:"slide",img:"s7.jpg"},
{id:20,n:"Camotes Ankle Strap",c:"Women's Sandals",p:1990,s:4,col:"#c4522d",t:"sandal",img:"s8.jpg"},
{id:21,n:"Panglao Espadrille Wedge",c:"Women's Sandals",p:2290,s:6,col:"#e3c28f",t:"wedge",img:"s9.jpg"},
{id:22,n:"Sinulog Metallic Heel",c:"Women's Sandals",p:2790,s:3,col:"#c9a24a",t:"heel",img:"s10.jpg"},
{id:23,n:"Badian Braided Sandal",c:"Women's Sandals",p:1750,s:0,col:"#7a4b2a",t:"sandal",img:"s11.jpg"},
{id:24,n:"Malapascua Flat Slide",c:"Women's Sandals",p:1190,s:25,col:"#1f4d3a",t:"slide",img:"s12.jpg"}
];
const SIZES={"Men's Shoes":[40,41,42,43,44,45,46],"Women's Sandals":[35,36,37,38,39,40,41]};
let cart=[],cat="all",avail=false,sel={},qf=null,qk="",promo=0;const wish=new Set();
const $=s=>document.querySelector(s),peso=n=>"₱"+n.toLocaleString("en-PH");
function shoe(p){const c=p.col;let u;
 if(p.t==="heel")u=`<path d="M24 62Q60 76 120 70L176 52Q192 50 190 62Q186 70 170 72L128 80Q60 86 24 72Z" fill="#e8d9bd"/><rect x="30" y="70" width="12" height="24" rx="3" fill="${c}"/><path d="M84 70Q104 34 134 62" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M150 56Q168 44 178 56" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 else if(p.t==="wedge")u=`<path d="M24 72L190 54L186 70L150 90L24 90Z" fill="${c}"/><path d="M24 72L190 54" stroke="#0003" stroke-width="3"/><path d="M80 68Q104 30 136 60" stroke="#fff8" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M146 58Q166 44 180 56" stroke="#fff8" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 else if(p.t==="sandal")u=`<path d="M20 74Q20 64 60 67L170 62Q194 62 190 76Q188 87 160 87L50 87Q20 87 20 74Z" fill="#e8d9bd"/><path d="M62 68Q92 30 128 64" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M118 63Q150 40 168 62" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="96" cy="46" r="4" fill="#d9b25f"/>`;
 else if(p.t==="slide")u=`<path d="M20 74Q20 64 60 67L170 62Q194 62 190 76Q188 87 160 87L50 87Q20 87 20 74Z" fill="#e8d9bd"/><path d="M60 68Q80 36 120 40Q165 44 168 62Z" fill="${c}"/><path d="M82 52L150 54" stroke="#0003" stroke-width="2"/>`;
 else u=`<path d="M14 70Q12 42 44 40L84 36Q108 56 150 56Q192 58 190 72L190 79L14 79Z" fill="${c}"/><path d="M84 36Q96 30 110 36" stroke="#fff4" stroke-width="3" fill="none"/>${p.t==="shoe"?'<path d="M94 44l14 8M104 42l14 8M114 46l14 8" stroke="#ffffff88" stroke-width="2.5"/>':'<rect x="108" y="50" width="22" height="8" rx="3" fill="#0004"/>'}<rect x="14" y="77" width="177" height="9" rx="4" fill="#15110f"/><rect x="128" y="86" width="26" height="6" fill="#15110f"/>`;
 return `<svg viewBox="0 0 204 100">${u}</svg>`}
function pic(p){return p.img?`<img src="${p.img}" alt="${p.n}" loading="lazy">`:shoe(p)}
function status(p){return p.s===0?["Sold out","out","Unavailable"]:p.s<=3?["Only "+p.s+" left","low","Available"]:["In stock","in","Available"]}
const BEST=[1,5,9,13,17,22],SALE=[2,6,10,14,18,23];
const QF={loafer:p=>p.t==="loafer",heels:p=>p.t==="heel"||p.t==="wedge",slides:p=>p.t==="slide",under:p=>p.p<2000,sale:p=>SALE.includes(p.id)};
const rate=p=>`<span class="star">★</span> ${(4.3+(p.id*7%8)/10).toFixed(1)} (${80+p.id*53%700} sold)`;
const old=p=>SALE.includes(p.id)?` <s>${peso(Math.round(p.p*1.2/10)*10)}</s>`:"";
const best=p=>BEST.includes(p.id)?'<span class="best">★ Best Seller</span>':SALE.includes(p.id)?'<span class="best sale">SALE</span>':"";
function render(){
 const q=$("#q").value.toLowerCase(),so=$("#sort").value;
 let l=P.filter(p=>(cat==="all"||p.c===cat)&&(!avail||p.s>0)&&p.n.toLowerCase().includes(q)&&(!qf||qf(p)));
 if(so)l.sort((a,b)=>so==="lo"?a.p-b.p:b.p-a.p);
 $("#grid").innerHTML=l.length?l.map(p=>{const[st,k,av]=status(p),out=p.s===0;
  return `<article class="card ${out?"soldout":""}"><div class="pic"><span class="tag ${k}">${st}</span><button class="heart ${wish.has(p.id)?"on":""}" onclick="heart(${p.id})" aria-label="Wishlist">♥</button>${best(p)}${pic(p)}</div><div class="info"><span class="cat">${p.c}</span><h3>${p.n}</h3><div class="rate">${rate(p)}</div><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="price">${peso(p.p)}${old(p)}</span><span class="stock">${av} · ${p.s} in stock</span></div><div class="sizes">${SIZES[p.c].map(z=>`<button class="sz ${sel[p.id]===z?"on":""}" ${out?"disabled":""} onclick="pick(${p.id},${z})">${z}</button>`).join("")}</div><button class="add" ${out?"disabled":""} onclick="add(${p.id})">${out?"Unavailable":"Add to cart"}</button></div></article>`}).join(""):`<div class="empty">No shoes found.</div>`}
function pick(id,z){sel[id]=z;render()}
function stockLeft(p){return p.s-cart.filter(i=>i.id===p.id).reduce((a,i)=>a+i.q,0)}
function add(id){const p=P.find(x=>x.id===id),z=sel[id];
 if(!z)return toast("Please choose a size first");
 if(stockLeft(p)<=0)return toast("No more stock for "+p.n);
 const it=cart.find(i=>i.id===id&&i.z===z);it?it.q++:cart.push({id,z,q:1});
 toast(p.n+" (size "+z+") added");upd()}
function chg(i,d){const it=cart[i],p=P.find(x=>x.id===it.id);
 if(d>0&&stockLeft(p)<=0)return toast("Stock limit reached");
 it.q+=d;if(it.q<=0)cart.splice(i,1);upd()}
function rm(i){cart.splice(i,1);upd()}
function totals(){const sub=cart.reduce((a,i)=>a+i.q*P.find(x=>x.id===i.id).p,0),ship=sub===0||sub>=3000?0:150,disc=Math.round(sub*promo);return{sub,ship,disc,tot:sub-disc+ship}}
function upd(){
 $("#count").textContent=cart.reduce((a,i)=>a+i.q,0);{const b=$("#count");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}
 $("#items").innerHTML=cart.length?cart.map((i,k)=>{const p=P.find(x=>x.id===i.id);return `<div class="row">${pic(p)}<div><b>${p.n}</b><small>Size ${i.z} · ${peso(p.p)}</small><div class="qty"><button onclick="chg(${k},-1)">−</button>${i.q}<button onclick="chg(${k},1)">+</button></div></div><div style="text-align:right"><b>${peso(p.p*i.q)}</b><button class="rm" onclick="rm(${k})">Remove</button></div></div>`}).join(""):`<div class="empty">Your cart is empty 👞</div>`;
 const t=totals();
 $("#foot").innerHTML=cart.length?`<div class="sum"><span>Subtotal</span><span>${peso(t.sub)}</span></div>${t.disc?`<div class="sum"><span>Promo (${Math.round(promo*100)}% off)</span><span>−${peso(t.disc)}</span></div>`:""}<div class="sum"><span>Shipping</span><span>${t.ship?peso(t.ship):"Free"}</span></div><div class="sum t"><span>Total</span><span>${peso(t.tot)}</span></div><button class="primary" onclick="openCo()">Proceed to checkout</button>`:"";
 render()}
function show(id,on=true){$(id).classList.toggle("show",on);$("#ov").classList.toggle("show",on)}
function closeAll(){["#drawer","#checkout","#done"].forEach(x=>$(x).classList.remove("show"));$("#ov").classList.remove("show")}
function openCo(){closeAll();$("#ctotal").textContent=peso(totals().tot);$("#err").textContent="";show("#checkout")}
$("#place").onclick=()=>{
 const n=$("#name").value.trim(),ph=$("#phone").value.replace(/\D/g,""),a=$("#addr").value.trim();
 if(!n||!a)return $("#err").textContent="Please enter your name and address.";
 if(ph.length<10)return $("#err").textContent="Enter a valid mobile number.";
 const pm=document.querySelector('input[name=pm]:checked').value,t=totals();
 cart.forEach(i=>{P.find(x=>x.id===i.id).s-=i.q});
 const no="TCL-"+Math.floor(100000+Math.random()*900000);
 $("#doneMsg").textContent=`Order ${no} · ${peso(t.tot)} via ${pm}. ${pm==="Cash on Delivery"?"Prepare exact cash upon delivery.":"Payment instructions will be sent to "+ph+"."} Thank you, ${n.split(" ")[0]}!`;
 cart=[];sel={};promo=0;$("#promo").value="";upd();closeAll();show("#done")};
$("#cartBtn").onclick=()=>show("#drawer");
$("#closeCart").onclick=closeAll;$("#ov").onclick=closeAll;$("#doneBtn").onclick=closeAll;
$("#back").onclick=()=>{closeAll();show("#drawer")};
$("#q").oninput=render;$("#sort").onchange=render;
document.querySelectorAll(".chip[data-c]").forEach(b=>b.onclick=()=>{
 if(b.dataset.c==="avail"){avail=!avail;b.classList.toggle("on",avail)}
 else{cat=b.dataset.c;qf=null;qk="";syncQ();document.querySelectorAll(".chip[data-c]").forEach(x=>{if(x.dataset.c!=="avail")x.classList.toggle("on",x===b)})}
 render()});
$("#theme").onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).getPropertyValue("color-scheme").includes("dark");r.dataset.theme=d?"light":"dark"};
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),1800)}
upd();

function syncQ(on){document.querySelectorAll(".qchip").forEach(x=>x.classList.toggle("on",x.dataset.q===on))}
function sync(c){document.querySelectorAll(".chip[data-c]").forEach(x=>{if(x.dataset.c!=="avail")x.classList.toggle("on",x.dataset.c===c)})}
function heart(id){wish.has(id)?wish.delete(id):(wish.add(id),toast("Saved to wishlist ♥"));render()}
document.addEventListener("click",e=>{
 const g=e.target.closest("[data-go]"),k=e.target.closest("[data-q]");
 if(g){e.preventDefault();cat=g.dataset.go;qf=null;qk="";sync(cat);syncQ();render();$("#shop").scrollIntoView({behavior:"smooth"})}
 else if(k){e.preventDefault();const key=k.dataset.q;qk=qk===key&&k.classList.contains("qchip")?"":key;qf=qk?QF[qk]:null;cat="all";sync("all");syncQ(qk);render();$("#shop").scrollIntoView({behavior:"smooth"})}
});
$("#applyPromo").onclick=()=>{const c=$("#promo").value.trim().toUpperCase();if(c==="TAPAK10"){promo=.1;$("#err").textContent="";toast("Promo applied: 10% off")}else{promo=0;$("#err").textContent="Invalid promo code."}$("#ctotal").textContent=peso(totals().tot);upd()};
$("#sub").onclick=()=>{const v=$("#email").value;if(/\S+@\S+\.\S+/.test(v)){toast("Salamat! You're subscribed 💌");$("#email").value=""}else toast("Please enter a valid email")};

/* ---- Motion & interactivity ---- */
const _render=render;let sig="";
render=function(){_render();const s=[cat,qk,avail,$("#q").value,$("#sort").value].join("|");if(s!==sig){sig=s;document.querySelectorAll(".card").forEach((c,i)=>{c.classList.add("pop");c.style.animationDelay=Math.min(i*45,450)+"ms"})}};
render();
const HS=[1,17,6,22,3].map(id=>P.find(p=>p.id===id));let hi=0,ht;
$(".slides").innerHTML=HS.map((p,i)=>`<img class="sl ${i?"":"on"}" src="${p.img}" alt="${p.n}">`).join("");
$("#dots").innerHTML=HS.map((p,i)=>`<button aria-label="Slide ${i+1}" data-i="${i}"></button>`).join("");
function slide(i){hi=(i+HS.length)%HS.length;document.querySelectorAll(".sl").forEach((x,k)=>x.classList.toggle("on",k===hi));document.querySelectorAll("#dots button").forEach((x,k)=>x.classList.toggle("on",k===hi));const p=HS[hi];$("#fl").innerHTML=`${p.c==="Men's Shoes"?"👞 Men's":"👡 Women's"} · New Arrival<br><b>${p.n}</b> · ${peso(p.p)}`}
function auto(){clearInterval(ht);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)ht=setInterval(()=>slide(hi+1),3500)}
$("#prev").onclick=()=>{slide(hi-1);auto()};$("#next").onclick=()=>{slide(hi+1);auto()};
$("#dots").onclick=e=>{const b=e.target.closest("button");if(b){slide(+b.dataset.i);auto()}};
const hv=$(".hv");hv.onmouseenter=()=>clearInterval(ht);hv.onmouseleave=auto;
let tx=0;hv.ontouchstart=e=>{tx=e.touches[0].clientX};hv.ontouchend=e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>40){slide(hi+(dx<0?1:-1));auto()}};
slide(0);auto();
const RT=["Handcrafted formal shoes","Breezy island sandals","Comfort for every step","Style they notice"];let ri=0;const rot=$("#rot");rot.textContent=RT[0];
setInterval(()=>{rot.style.opacity=0;rot.style.transform="translateY(6px)";setTimeout(()=>{ri=(ri+1)%RT.length;rot.textContent=RT[ri];rot.style.opacity=1;rot.style.transform="none"},350)},2600);
document.querySelectorAll("[data-n]").forEach(el=>{const to=+el.dataset.n,dd=+el.dataset.d,t0=performance.now();(function f(t){const k=Math.min((t-t0)/1200,1);el.textContent=(to*k).toFixed(dd);if(k<1)requestAnimationFrame(f)})(t0)});
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll(".sec,.cats,.promo,.trust,.fg,.bar").forEach(e=>{e.classList.add("rv");io?io.observe(e):e.classList.add("shown")});

const sd=$(".slides");
if(matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 hv.addEventListener("mousemove",e=>{const r=hv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;sd.style.transform=`perspective(900px) rotateY(${x*14}deg) rotateX(${-y*14}deg) scale(1.02)`});
 hv.addEventListener("mouseleave",()=>{sd.style.transform=""})}
