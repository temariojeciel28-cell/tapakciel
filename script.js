/* Tapakciel – store logic */
const LS={get(k,f){try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* Session: "Keep me signed in" stores it in localStorage, otherwise in sessionStorage (set by login.js) */
function getSession(){const s=LS.get("tc_session",null);if(s)return s;try{return JSON.parse(sessionStorage.getItem("tc_session"))}catch(e){return null}}
/* ---- Products: n=name c=category p=price s=stock img=photo ---- */
const P=[
{id:1,n:"Classic Double Monk Strap",c:"Men's Shoes",p:3299,s:8,col:"#3b2418",t:"monk",img:"m1.jpg"},
{id:2,n:"Wingtip Brogue Oxford",c:"Men's Shoes",p:3199,s:3,col:"#1c1c1f",t:"oxford",img:"m2.jpg"},
{id:3,n:"Patina Cap-Toe Oxford",c:"Men's Shoes",p:3699,s:12,col:"#7a3b22",t:"oxford",img:"m3.jpg"},
{id:4,n:"Tan Semi-Brogue Oxford",c:"Men's Shoes",p:2799,s:0,col:"#5a2d1a",t:"oxford",img:"m4.jpg"},
{id:5,n:"Aubergine Whole-Cut Oxford",c:"Men's Shoes",p:3499,s:6,col:"#111114",t:"oxford",img:"m5.jpg"},
{id:6,n:"Black Single Monk Strap",c:"Men's Shoes",p:2999,s:10,col:"#8a5230",t:"monk",img:"m6.jpg"},
{id:7,n:"Cap-Toe Double Monk Strap",c:"Men's Shoes",p:3399,s:2,col:"#2a1a12",t:"monk",img:"m7.jpg"},
{id:8,n:"Black Patent Dress Oxford",c:"Men's Shoes",p:2599,s:14,col:"#4a2a1a",t:"oxford",img:"m8.jpg"},
{id:9,n:"Slate Patent Oxford",c:"Men's Shoes",p:2499,s:5,col:"#1b1b1d",t:"oxford",img:"m9.jpg"},
{id:10,n:"Navy Wingtip Brogue",c:"Men's Shoes",p:3299,s:0,col:"#0d0d0f",t:"oxford",img:"m10.jpg"},
{id:11,n:"Cognac Wingtip Brogue",c:"Men's Shoes",p:2899,s:9,col:"#6b5a47",t:"oxford",img:"m11.jpg"},
{id:12,n:"Hand-Burnished Wingtip",c:"Men's Shoes",p:3799,s:7,col:"#5b2e1c",t:"oxford",img:"m12.jpg"},
{id:13,n:"Woven Block Heel Mule",c:"Women's Sandals",p:1599,s:20,col:"#c28a52",t:"block",img:"s1.jpg"},
{id:14,n:"Gold Crystal Strappy Heels",c:"Women's Sandals",p:1999,s:2,col:"#8c4a2a",t:"heel",img:"s2.jpg"},
{id:15,n:"Brown Cage Ankle-Strap Heels",c:"Women's Sandals",p:1899,s:15,col:"#2f4a3a",t:"heel",img:"s3.jpg"},
{id:16,n:"Black Ankle-Strap Heels",c:"Women's Sandals",p:1699,s:0,col:"#d6b27a",t:"heel",img:"s4.jpg"},
{id:17,n:"Leather Block Heel Sandals",c:"Women's Sandals",p:1499,s:8,col:"#b3392f",t:"block",img:"s5.jpg"},
{id:18,n:"Black Crystal T-Strap Heels",c:"Women's Sandals",p:2099,s:11,col:"#d9a066",t:"heel",img:"s6.jpg"},
{id:19,n:"Pearl Platform Block Heels",c:"Women's Sandals",p:1799,s:13,col:"#efe2c8",t:"block",img:"s7.jpg"},
{id:20,n:"Floral Accent Ankle-Strap Heels",c:"Women's Sandals",p:1899,s:4,col:"#c4522d",t:"heel",img:"s8.jpg"},
{id:21,n:"Silver Coral Embellished Heels",c:"Women's Sandals",p:2199,s:6,col:"#e3c28f",t:"heel",img:"s9.jpg"},
{id:22,n:"Gold Metallic Heeled Mules",c:"Women's Sandals",p:1599,s:3,col:"#c9a24a",t:"heel",img:"s10.jpg"},
{id:23,n:"Aqua Knot Ankle-Tie Heels",c:"Women's Sandals",p:1699,s:0,col:"#7a4b2a",t:"heel",img:"s11.jpg"},
{id:24,n:"Gold Lace-Up Flat Sandals",c:"Women's Sandals",p:1199,s:25,col:"#1f4d3a",t:"flat",img:"s12.jpg"}
];
const SIZES={"Men's Shoes":[40,41,42,43,44,45,46],"Women's Sandals":[35,36,37,38,39,40,41]};
{const sv=LS.get("tc_stock",{});P.forEach(p=>{if(sv[p.id]!==undefined)p.s=sv[p.id]})}   // restore saved stock
const $=s=>document.querySelector(s),peso=n=>"₱"+n.toLocaleString("en-PH");
let cart=LS.get("tc_cart",[]),cat="all",avail=false,sel={},promo=0,user=getSession(),qf=null,qlabel="",onlyWish=false,term="";const wish=new Set(LS.get("tc_wish",[]));

/* ---- Catalog: filter, search, sort ---- */
function card(p){const out=p.s===0;
 return `<article class="card ${out?"out":""}"><div class="pic"><img src="${p.img}" alt="${p.n}" loading="lazy">${out?'<span class="tag">Sold out</span>':p.s<=3?`<span class="tag low">Only ${p.s} left</span>`:""}<button class="heart ${wish.has(p.id)?"on":""}" onclick="heart(${p.id})" aria-label="Save to wishlist">♥</button></div><div class="info"><small>${p.c}</small><h3>${p.n}</h3><div class="pr"><b>${peso(p.p)}</b><span>${out?"Unavailable":p.s+" in stock"}</span></div><div class="sizes">${SIZES[p.c].map(z=>`<button class="sz ${sel[p.id]===z?"on":""}" ${out?"disabled":""} onclick="pick(${p.id},${z})">${z}</button>`).join("")}</div><button class="add" ${out?"disabled":""} onclick="add(${p.id})">${out?"Unavailable":"Add to cart"}</button></div></article>`}
/* ---- Search: matches name, category and type; every word must match (start of a word); plurals work ---- */
const norm=s=>s.toLowerCase().replace(/['’]/g,"");
function hit(p,q){const ws=norm(q).split(/[\s-]+/).filter(Boolean);if(!ws.length)return true;
 const hw=norm(p.n+" "+p.c+" "+p.t).split(/[\s-]+/);
 return ws.every(w=>hw.some(h=>h.startsWith(w)||(w.length>3&&w.endsWith("s")&&h.startsWith(w.slice(0,-1)))))}
function render(){
 const q=term,so=$("#sort").value;
 const l=P.filter(p=>(cat==="all"||p.c===cat)&&(!avail||p.s>0)&&(!qf||qf(p))&&(!onlyWish||wish.has(p.id))&&hit(p,q));
 if(so)l.sort((a,b)=>so==="lo"?a.p-b.p:b.p-a.p);
 $("#grid").innerHTML=l.length?l.map(card).join(""):'<div class="empty">No products found. Try another word, like loafer, sandals or men.</div>';
 $("#shop h2.sec").textContent=term?`${l.length} result${l.length===1?"":"s"} for “${term}”`:"Shop the collection";
 $("#best").innerHTML=[1,5,13,17].map(id=>card(P.find(p=>p.id===id))).join("");
 const f=term?"Search: “"+term+"”":onlyWish?"Saved items":qf?qlabel:"";$("#qclr").hidden=!f;$("#qclr").textContent="✕ "+f}
function pick(id,z){sel[id]=z;render()}
function syncChips(){document.querySelectorAll(".chip[data-go]").forEach(b=>b.classList.toggle("on",!qf&&!onlyWish&&b.dataset.go===cat))}
function go(c){cat=c;qf=null;onlyWish=false;term="";$("#q").value="";wishUI();syncChips();render();$("#shop").scrollIntoView({behavior:"smooth"})}

/* ---- Cart: stock-limited quantities and totals ---- */
function stockLeft(p){return p.s-cart.filter(i=>i.id===p.id).reduce((a,i)=>a+i.q,0)}
function add(id){const p=P.find(x=>x.id===id),z=sel[id];
 if(!z)return toast("Please choose a size first");
 if(stockLeft(p)<=0)return toast("No more stock for "+p.n);
 const it=cart.find(i=>i.id===id&&i.z===z);it?it.q++:cart.push({id,z,q:1});toast("Added to cart");upd()}
function chg(k,d){const it=cart[k],p=P.find(x=>x.id===it.id);if(d>0&&stockLeft(p)<=0)return toast("Stock limit reached");it.q+=d;if(it.q<=0)cart.splice(k,1);upd()}
function rm(k){cart.splice(k,1);upd()}
function totals(){const sub=cart.reduce((a,i)=>a+i.q*P.find(x=>x.id===i.id).p,0),ship=sub===0||sub>=3000?0:150,disc=Math.round(sub*promo);return{sub,ship,disc,tot:sub-disc+ship}}
function upd(){
 LS.set("tc_cart",cart);$("#count").textContent=cart.reduce((a,i)=>a+i.q,0);
 $("#items").innerHTML=cart.length?cart.map((i,k)=>{const p=P.find(x=>x.id===i.id);return `<div class="row"><img src="${p.img}" alt=""><div><b>${p.n}</b><small>Size ${i.z} · ${peso(p.p)}</small><div class="qty"><button onclick="chg(${k},-1)">−</button>${i.q}<button onclick="chg(${k},1)">+</button></div></div><div class="rt"><b>${peso(p.p*i.q)}</b><button class="rm" onclick="rm(${k})">Remove</button></div></div>`}).join(""):'<div class="empty">Your cart is empty</div>';
 const t=totals();
 $("#foot").innerHTML=cart.length?`<div class="sum"><span>Subtotal</span><span>${peso(t.sub)}</span></div>${t.disc?`<div class="sum"><span>Promo (${Math.round(promo*100)}% off)</span><span>−${peso(t.disc)}</span></div>`:""}<div class="sum"><span>Shipping</span><span>${t.ship?peso(t.ship):"Free"}</span></div><div class="sum t"><span>Total</span><span>${peso(t.tot)}</span></div><button class="solid" onclick="openCo()">Checkout</button>`:"";
 renderSummary();render()}

/* ---- Checkout order summary + receipt ---- */
const escH=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderSummary(){const t=totals(),n=cart.reduce((a,i)=>a+i.q,0),pm=(document.querySelector("input[name=pm]:checked")||{}).value||"",cod=pm==="Cash on Delivery";
 $("#osCount").textContent=n+(n===1?" item":" items");
 $("#osItems").innerHTML=cart.map(i=>{const p=P.find(x=>x.id===i.id);return `<li class="os-row"><img src="${p.img}" alt=""><div><b>${p.n}</b><small>Size ${i.z} · ${peso(p.p)} × ${i.q}</small></div><span>${peso(p.p*i.q)}</span></li>`}).join("");
 $("#osTotals").innerHTML=`<div><span>Subtotal</span><span>${peso(t.sub)}</span></div>${t.disc?`<div class="ok"><span>Promo (${Math.round(promo*100)}% off)</span><span>−${peso(t.disc)}</span></div>`:""}<div><span>Shipping</span><span>${t.ship?peso(t.ship):"Free"}</span></div><div><span>Pay with</span><span>${escH(pm)}</span></div><div class="g"><span>${cod?"Pay on delivery":"Total to pay"}</span><span>${peso(t.tot)}</span></div>`;
 $("#place").textContent="Place order · "+peso(t.tot)}
function receiptHTML(r){const cod=r.pm==="Cash on Delivery",n=r.items.reduce((a,i)=>a+i.q,0),t=r.t,
 row=(l,v)=>`<div class="rc-r"><span>${l}</span><span>${v}</span></div>`;
 return `<div class="rc">
 <div class="rc-head text-center"><div class="logo rc-logo">TAPAKCIEL</div><p class="mute mb-1">Shoes for men · Sandals for women</p><p class="rc-thanks">Thank you for shopping with us!</p></div>
 <hr class="rc-hr"><h3 class="rc-h">ORDER RECEIPT</h3>
 ${row("Order number",escH(r.no))}${row("Date",r.date.toLocaleString("en-PH",{dateStyle:"medium",timeStyle:"short"}))}${row("Customer",escH(r.name))}${row("Mobile",escH(r.phone))}${row("Address",escH(r.addr))}${row("Email",escH(r.email))}${row("Payment",escH(r.pm)+(r.info?" ("+escH(r.info)+")":""))}
 <hr class="rc-hr">
 <div class="rc-r rc-th"><span>Product</span><span>Subtotal</span></div>
 ${r.items.map(i=>`<div class="rc-it"><span>${escH(i.n)}<small>Size ${i.z} · ${peso(i.p)} × ${i.q}</small></span><span>${peso(i.p*i.q)}</span></div>`).join("")}
 <div class="pt-2">${row("Subtotal",peso(t.sub))}${t.disc?row("Promo (TAPAK10)","−"+peso(t.disc)):""}${row("Shipping",t.ship?peso(t.ship):"Free")}${row("Total items",n)}</div>
 <div class="rc-r rc-gt"><span>Grand Total:</span><span>${peso(t.tot)}</span></div>
 <div class="rc-r"><span>Payment Status:</span><span><b class="rc-st ${cod?"cod":""}">${cod?"Pay on delivery":"Pending payment"}</b></span></div>
 <p class="rc-note">${cod?`Please prepare ${peso(t.tot)} in exact cash for our rider.`:`Complete your ${escH(r.pm)} payment under My Purchases › To Pay.`}<br>Demo store: no real payment is made.</p>
 </div>`}
$("#printRc").onclick=()=>window.print();

/* Remember each order so it shows in My Orders on the profile page */
function notify(email,title,body,tab){const l=LS.get("tc_notifs",[]);l.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,6),email,title,body,tab:tab||"",date:new Date().toISOString(),read:false});LS.set("tc_notifs",l.slice(0,100))}
function chat(email,from,text,no){const l=LS.get("tc_chat",[]);l.push({id:Date.now()+"-"+Math.random().toString(36).slice(2,6),email,from,text,no:no||"",date:new Date().toISOString(),read:from==="me"});LS.set("tc_chat",l.slice(-300))}
function saveOrder(no,t,pm,info){const cod=pm==="Cash on Delivery",all=LS.get("tc_orders",[]);   // cash on delivery goes straight to "To Ship"; online payments wait in "To Pay"
 all.unshift({no,email:user.email,date:new Date().toISOString(),total:t.tot,sub:t.sub,ship:t.ship,disc:t.disc,pm,pmInfo:info||"",name:$("#name").value.trim(),addr:$("#addr").value.trim(),phone:$("#phone").value.trim(),status:cod?"ship":"pay",items:cart.map(i=>{const p=P.find(x=>x.id===i.id);return{id:p.id,n:p.n,img:p.img,z:i.z,q:i.q,p:p.p}})});LS.set("tc_orders",all.slice(0,50));
 notify(user.email,"Order "+no+" placed",cod?"Your order is in To Ship. Please prepare the exact cash for delivery.":"Please complete your payment under My Purchases › To Pay.",cod?"ship":"pay");
 const f=profile().nick||user.name.split(" ")[0];
 chat(user.email,"shop",cod?`Hi ${f}! We received your order ${no}. Please prepare ${peso(t.tot)} in exact cash for our rider. We will message you once it is packed.`:`Hi ${f}! Order ${no} is waiting for your ${pm} payment of ${peso(t.tot)}. Open My Purchases › To Pay and tap Pay now.`,no);authUI()}   // refresh the bell badge right away
/* ---- Modals ---- */
function show(id){$(id).classList.add("show");$("#ov").classList.add("show")}
function closeAll(){clearPay();["#drawer","#checkout","#done"].forEach(x=>$(x).classList.remove("show"));$("#ov").classList.remove("show")}
function openCo(){if(!user){location.href="login.html?next=checkout";return}
 closeAll();{const p=profile();$("#name").value=$("#name").value||p.name||user.name;$("#phone").value=$("#phone").value||p.phone||"";$("#addr").value=$("#addr").value||p.address||""}$("#err").textContent="";payPanel();show("#checkout")}
$("#place").onclick=()=>{
 const n=$("#name").value.trim(),ph=$("#phone").value.replace(/\D/g,""),a=$("#addr").value.trim();
 if(!n||!a)return $("#err").textContent="Please enter your name and address.";
 if(ph.length<10)return $("#err").textContent="Enter a valid mobile number.";
 const pm=document.querySelector('input[name=pm]:checked').value,t=totals(),pi=payInfo(pm);
 if(pi.err)return $("#err").textContent=pi.err;
 cart.forEach(i=>{P.find(x=>x.id===i.id).s-=i.q});LS.set("tc_stock",Object.fromEntries(P.map(p=>[p.id,p.s])));
 const no="TCL-"+Math.floor(100000+Math.random()*900000);
 const rc={no,date:new Date(),name:n,phone:$("#phone").value.trim(),addr:a,email:user.email,pm,info:pi.info,t,items:cart.map(i=>{const p=P.find(x=>x.id===i.id);return{n:p.n,z:i.z,q:i.q,p:p.p}})};   // keep a copy: the cart is emptied below
 saveOrder(no,t,pm,pi.info);clearPay();$("#receipt").innerHTML=receiptHTML(rc);$("#payNow").hidden=pm==="Cash on Delivery";
 cart=[];sel={};promo=0;$("#promo").value="";upd();closeAll();show("#done")};

/* ---- Payment details: each method asks for its own information. Only a masked summary (e.g. "Visa •••• 4242") is kept with the order. ---- */
function digits(s){return String(s).replace(/\D/g,"")}
function luhn(n){let s=0,d=false;for(let i=n.length-1;i>=0;i--){let x=+n[i];if(d){x*=2;if(x>9)x-=9}s+=x;d=!d}return s%10===0}
function brand(n){return/^4/.test(n)?"Visa":/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(n)?"Mastercard":/^3[47]/.test(n)?"Amex":/^35/.test(n)?"JCB":"Card"}
function payPanel(){const v=document.querySelector("input[name=pm]:checked").value;
 document.querySelectorAll("[data-pd]").forEach(x=>x.hidden=x.dataset.pd!==v);$("#err").textContent="";
 const w=v==="GCash"?$("#gcNum"):v==="Maya"?$("#myNum"):null;if(w&&!w.value)w.value=$("#phone").value;renderSummary()}   // pre-fill the wallet number from the mobile number
function clearPay(){["gcNum","gcName","myNum","myName","cdName","cdNum","cdExp","cdCvv","bkName","bkNum"].forEach(i=>{const e=document.getElementById(i);if(e)e.value=""});const b=document.getElementById("bkBank");if(b)b.value=""}
function payInfo(pm){const bad=m=>({err:m});
 if(pm==="GCash"||pm==="Maya"){const g=pm==="GCash";let n=digits($(g?"#gcNum":"#myNum").value);if(n.startsWith("63"))n="0"+n.slice(2);
  if(!/^09\d{9}$/.test(n))return bad(`Enter a valid ${pm} mobile number, e.g. 09123456789.`);
  if($(g?"#gcName":"#myName").value.trim().length<2)return bad(`Enter the name on your ${pm} account.`);
  return{info:"•••• "+n.slice(-4)}}
 if(pm==="Credit/Debit Card"){const n=digits($("#cdNum").value),e=$("#cdExp").value.trim(),m=e.match(/^(0[1-9]|1[0-2])\/(\d{2})$/),now=new Date();
  if($("#cdName").value.trim().length<2)return bad("Enter the name on your card.");
  if(n.length<13||n.length>19||!luhn(n))return bad("Enter a valid card number.");
  if(!m)return bad("Enter the expiry date as MM/YY.");
  if(+m[2]<now.getFullYear()%100||(+m[2]===now.getFullYear()%100&&+m[1]<now.getMonth()+1))return bad("This card has expired.");
  if(!/^\d{3,4}$/.test($("#cdCvv").value))return bad("Enter the 3 or 4 digit CVV.");
  return{info:brand(n)+" •••• "+n.slice(-4)}}
 if(pm==="Bank Transfer"){const b=$("#bkBank").value,n=digits($("#bkNum").value);
  if(!b)return bad("Choose your bank.");
  if($("#bkName").value.trim().length<2)return bad("Enter the account name.");
  if(n.length<10||n.length>16)return bad("Enter a valid account number (10 to 16 digits).");
  return{info:b+" •••• "+n.slice(-4)}}
 return{info:""}}
document.querySelectorAll("input[name=pm]").forEach(r=>r.onchange=payPanel);
$("#cdNum").oninput=function(){this.value=digits(this.value).slice(0,19).replace(/(.{4})/g,"$1 ").trim()};
$("#cdExp").oninput=function(){let d=digits(this.value).slice(0,4);if(d.length===1&&+d>1)d="0"+d;this.value=d.length>2?d.slice(0,2)+"/"+d.slice(2):d};
$("#cdCvv").oninput=function(){this.value=digits(this.value).slice(0,4)};
$("#bkNum").oninput=function(){this.value=digits(this.value).slice(0,16)};
$("#applyPromo").onclick=()=>{promo=$("#promo").value.trim().toUpperCase()==="TAPAK10"?.1:0;$("#err").textContent=promo?"":"Invalid promo code.";if(promo)toast("10% off applied");upd()};
$("#cartBtn").onclick=()=>show("#drawer");$("#closeCart").onclick=closeAll;$("#ov").onclick=closeAll;$("#doneBtn").onclick=closeAll;
$("#back").onclick=()=>{closeAll();show("#drawer")};

/* ---- Account: login/register live on login.html; here we only show state and log out ---- */
function profile(){return LS.get("tc_profiles",{})[user&&user.email]||{}}
function authUI(){const p=user?profile():{},a=$("#av"),nu=user?LS.get("tc_notifs",[]).filter(x=>x.email===user.email&&!x.read).length:0;$("#nc").textContent=nu;$("#nc").hidden=!nu;$("#ul").textContent=user?(p.nick||user.name.split(" ")[0]):"";a.hidden=!p.photo;if(p.photo)a.src=p.photo;$("#userBtn svg").style.display=p.photo?"none":"";$("#userBtn").title=user?"My profile":"Login"}
$("#userBtn").onclick=()=>{location.href=user?"profile.html":"login.html"};
$("#bellBtn").onclick=()=>{location.href=user?"profile.html#notifications":"login.html?next=notifications"};


/* ---- Keep the shop in sync with log in/out (other tabs, back button) and show the message left by profile.html ---- */
addEventListener("storage",e=>{if(e.key==="tc_session"){user=getSession();authUI()}});   // logged out (or in) in another tab
addEventListener("pageshow",e=>{if(e.persisted){user=getSession();authUI()}});            // back button / cached page
try{const f=sessionStorage.getItem("tc_flash");if(f){sessionStorage.removeItem("tc_flash");toast(f)}}catch(e){}   // message left by profile.html

/* ---- Hero slider ---- */
const HS=[1,17,6,22].map(id=>P.find(p=>p.id===id));let hi=0,ht;
$("#slides").innerHTML=HS.map((p,i)=>`<img class="${i?"":"on"}" src="${p.img}" alt="${p.n}">`).join("");
$("#dots").innerHTML=HS.map((p,i)=>`<button data-i="${i}" aria-label="Slide ${i+1}"></button>`).join("");
function slide(i){hi=(i+HS.length)%HS.length;document.querySelectorAll("#slides img").forEach((x,k)=>x.classList.toggle("on",k===hi));document.querySelectorAll("#dots button").forEach((x,k)=>x.classList.toggle("on",k===hi));$("#cap").textContent=HS[hi].n+" · "+peso(HS[hi].p)}
function auto(){clearInterval(ht);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)ht=setInterval(()=>slide(hi+1),4000)}
$("#dots").onclick=e=>{const b=e.target.closest("button");if(b){slide(+b.dataset.i);auto()}};slide(0);auto();

/* ---- Misc ---- */
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){e.preventDefault();go(g.dataset.go)}});
/* ---- Search: type a keyword and press Enter to jump to the matching products ---- */
function runSearch(){
 term=$("#q").value.trim();
 if(term){cat="all";qf=null;onlyWish=false;wishUI();syncChips()}   // search the whole shop, not just the chosen category
 render();$("#shop").scrollIntoView({behavior:"smooth"})}
$("#q").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();runSearch();if(matchMedia("(pointer:coarse)").matches)$("#q").blur()}};   // phones: hide the keyboard
$("#q").oninput=()=>{if(!$("#q").value.trim()&&term){term="";render()}};   // emptying the box brings back every product
$("#sort").onchange=render;
$("#avail").onclick=function(){avail=!avail;this.classList.toggle("on",avail);render()};
/* ---- Dark / light switch: remembers the choice, otherwise follows the device setting ---- */
function isDark(){const t=document.documentElement.dataset.theme;return t?t==="dark":matchMedia("(prefers-color-scheme:dark)").matches}
function setTheme(dark){document.documentElement.dataset.theme=dark?"dark":"light";try{localStorage.setItem("tc_theme",dark?"dark":"light")}catch(e){}
 const b=$("#theme");b.setAttribute("aria-pressed",dark);b.title=dark?"Switch to light mode":"Switch to dark mode";b.setAttribute("aria-label",b.title)}
$("#theme").onclick=()=>setTheme(!isDark());
{const b=$("#theme");b.setAttribute("aria-pressed",isDark());b.title=isDark()?"Switch to light mode":"Switch to dark mode";b.setAttribute("aria-label",b.title)}
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),1800)}
document.querySelector('.chip[data-go="all"]').classList.add("on");authUI();wishUI();upd();
if(location.hash==="#checkout"){history.replaceState(null,"",location.pathname);if(user&&cart.length)openCo()}

/* ---- Wishlist, category tiles, newsletter ---- */
function wishUI(){$("#wc").textContent=wish.size;$("#wc").hidden=!wish.size;$("#wishBtn").classList.toggle("on",onlyWish)}
function heart(id){wish.has(id)?wish.delete(id):(wish.add(id),toast("Saved to wishlist"));LS.set("tc_wish",[...wish]);wishUI();render()}
$("#wishBtn").onclick=()=>{if(!wish.size&&!onlyWish)return toast("Tap the ♥ on a product to save it");onlyWish=!onlyWish;qf=null;cat="all";wishUI();syncChips();render();$("#shop").scrollIntoView({behavior:"smooth"})};
$("#qclr").onclick=()=>{qf=null;onlyWish=false;term="";$("#q").value="";wishUI();syncChips();render()};
const FL=[{k:"men",l:"Men's Shoes",f:p=>p.c==="Men's Shoes"},{k:"women",l:"Women's Sandals",f:p=>p.c==="Women's Sandals"},{k:"monk",l:"Monk Straps",f:p=>p.t==="monk"},{k:"oxford",l:"Oxfords & Brogues",f:p=>p.t==="oxford"},{k:"block",l:"Block Heels",f:p=>p.t==="block"},{k:"under",l:"Under ₱1,800",f:p=>p.p<1800}];
$("#cats").innerHTML=FL.map(x=>{const p=P.find(y=>x.f(y)&&y.s>0)||P.find(x.f);return `<button class="ct" data-f="${x.k}"><span><img src="${p.img}" alt=""></span>${x.l}</button>`}).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;const x=FL.find(y=>y.k===b.dataset.f);
 if(x.k==="men"||x.k==="women")return go(x.l);
 cat="all";qf=x.f;qlabel=x.l;onlyWish=false;term="";$("#q").value="";wishUI();syncChips();render();$("#shop").scrollIntoView({behavior:"smooth"})});
$("#sub").onclick=()=>{const v=$("#email").value;if(/\S+@\S+\.\S+/.test(v)){toast("Thanks for subscribing!");$("#email").value=""}else toast("Please enter a valid email")};

/* ---- Rotating words in the hero ---- */
const RT=["Formal shoes for men","Easy sandals for women","Comfort in every step","Made for everyday Cebu"];let ri=0;const rot=$("#rot");rot.textContent=RT[0];
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(()=>{rot.style.opacity=0;rot.style.transform="translateY(6px)";setTimeout(()=>{ri=(ri+1)%RT.length;rot.textContent=RT[ri];rot.style.opacity=1;rot.style.transform="none"},350)},2600);
