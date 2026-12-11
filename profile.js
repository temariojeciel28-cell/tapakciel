/* Tapakciel – My Account: profile + photo, My Purchases (To Pay / To Ship / To Receive / To Rate), notifications */
const $=s=>document.querySelector(s);
const LS={get(k,f){try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const peso=n=>"₱"+n.toLocaleString("en-PH");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function getSession(){const s=LS.get("tc_session",null);if(s)return s;try{return JSON.parse(sessionStorage.getItem("tc_session"))}catch(e){return null}}
function notify(email,title,body,tab){const l=LS.get("tc_notifs",[]);l.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,6),email,title,body,tab:tab||"",date:new Date().toISOString(),read:false});LS.set("tc_notifs",l.slice(0,100))}
function chat(email,from,text,no){const l=LS.get("tc_chat",[]);l.push({id:Date.now()+"-"+Math.random().toString(36).slice(2,6),email,from,text,no:no||"",date:new Date().toISOString(),read:from==="me"});LS.set("tc_chat",l.slice(-300))}
const RIDERS=["Kuya Mark","Kuya Rey","Ate Liza","Kuya Jun"];

/* ---------- Log out: set up first and on its own, so it still works if something else on the page fails ---------- */
function closeLogout(){$("#logoutM").classList.remove("show");$("#ov").classList.remove("show")}
function doLogout(){
 LS.set("tc_session",null);try{sessionStorage.removeItem("tc_session")}catch(e){}
 try{sessionStorage.setItem("tc_flash","You've been logged out")}catch(e){}
 location.replace("index.html")}
$("#logout").onclick=()=>{$("#logoutM").classList.add("show");$("#ov").classList.add("show");$("#logoutGo").focus()};
$("#logoutX").onclick=closeLogout;$("#logoutGo").onclick=doLogout;
$("#ov").addEventListener("click",closeLogout);
addEventListener("keydown",e=>{if(e.key==="Escape")closeLogout()});
addEventListener("storage",e=>{if(e.key==="tc_session"&&!getSession())location.replace("login.html?next=profile")});   // logged out in another tab
let user=getSession(),photo="";
if(!user)location.replace("login.html?next=profile");else try{init()}catch(err){console.error("Profile page error:",err)}

function init(){
 const profiles=()=>LS.get("tc_profiles",{}),me=()=>profiles()[user.email]||{};
 const msg=(t,ok)=>{const m=$("#msg");m.textContent=t;m.className="msg"+(ok?" ok":"")};
 let tt;const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2000)};

 /* ---------- avatar + profile form ---------- */
 function paint(el,src,name){el.textContent="";
  if(src){const i=document.createElement("img");i.src=src;i.alt="Profile photo";el.appendChild(i)}
  else el.textContent=(name||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase()}
 function header(){const p=me();paint($("#avSide"),p.photo,p.name||user.name);$("#sNick").textContent=p.nick||p.name||user.name;$("#sMail").textContent=user.email}
 const p0=me();photo=p0.photo||"";
 $("#nick").value=p0.nick||"";$("#name").value=p0.name||user.name;$("#email").value=user.email;$("#phone").value=p0.phone||"";
 $("#dob").value=p0.dob||"";$("#addr").value=p0.address||"";
 document.querySelectorAll('input[name=g]').forEach(r=>r.checked=r.value===p0.gender);
 $("#dob").max=new Date().toISOString().slice(0,10);
 paint($("#avBig"),photo,$("#name").value);header();

 $("#pick").onclick=()=>$("#file").click();
 $("#file").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  if(!/^image\/(jpeg|png|webp)$/.test(f.type))return msg("Please choose a JPG, PNG or WEBP image.");
  if(f.size>5*1024*1024)return msg("The image must be under 5 MB.");
  const r=new FileReader();
  r.onload=()=>{const im=new Image();
   im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement("canvas");c.width=c.height=240;
    c.getContext("2d").drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,240,240);
    photo=c.toDataURL("image/jpeg",.85);paint($("#avBig"),photo,$("#name").value);msg("Photo selected. Press Save to keep it.",true)};
   im.onerror=()=>msg("That file could not be read as an image.");im.src=r.result};
  r.readAsDataURL(f)};
 $("#rmPhoto").onclick=()=>{photo="";paint($("#avBig"),"",$("#name").value);msg("Photo removed. Press Save to confirm.",true)};
 $("#form").onsubmit=e=>{e.preventDefault();
  const nick=$("#nick").value.trim(),name=$("#name").value.trim(),phone=$("#phone").value.trim(),dob=$("#dob").value,addr=$("#addr").value.trim();
  const g=document.querySelector('input[name=g]:checked');
  if(nick&&!/^[\w .-]{2,20}$/.test(nick))return msg("Nickname: 2–20 letters, numbers, spaces, dots or dashes.");
  if(name.length<2)return msg("Please enter your full name.");
  if(phone&&!/^(09|\+?639)\d{9}$/.test(phone.replace(/[\s-]/g,"")))return msg("Enter a valid PH mobile number, e.g. 09123456789.");
  if(dob&&(dob>$("#dob").max||dob<"1900-01-01"))return msg("Enter a valid date of birth.");
  const all=profiles();all[user.email]={nick,name,phone,gender:g?g.value:"",dob,address:addr,photo};LS.set("tc_profiles",all);
  const users=LS.get("tc_users",{});if(users[user.email]){users[user.email].name=name;LS.set("tc_users",users)}
  user={...user,name};if(LS.get("tc_session",null))LS.set("tc_session",user);else try{sessionStorage.setItem("tc_session",JSON.stringify(user))}catch(x){}
  header();msg("");toast("Profile saved")};

 /* ---------- My Purchases: order life-cycle ---------- */
 /* pay -> ship -> receive -> rate -> done  (cancel is possible while paying or shipping) */
 const ST={pay:["To Pay","Waiting for your payment"],ship:["To Ship","The seller is preparing your order"],receive:["To Receive","Your parcel is on the way"],rate:["To Rate","Delivered, tell us what you think"],done:["Completed","Thank you for your review"],cancel:["Cancelled","This order was cancelled"]};
 const SVG=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 const ICON={pay:SVG('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>'),ship:SVG('<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),receive:SVG('<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>'),rate:SVG('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>')};
 let ptab="all",rateNo="",stars=0;
 const mine=()=>LS.get("tc_orders",[]).filter(o=>o&&o.email===user.email).map(o=>({...o,status:ST[o.status]?o.status:"pay",total:+o.total||0,items:(Array.isArray(o.items)?o.items:[]).map(i=>({...i,p:+i.p||0,q:+i.q||1}))}));   // old or incomplete orders no longer break the page
 const count=k=>mine().filter(o=>o.status===k).length;
 function update(no,fn){const all=LS.get("tc_orders",[]),o=all.find(x=>x.no===no&&x.email===user.email);if(o){fn(o);LS.set("tc_orders",all)}}
 const btn=(a,no,t,c="")=>`<button class="${c}" data-act="${a}" data-no="${no}">${t}</button>`;
 function actions(o){const n=o.no;switch(o.status){
  case"pay":return btn("chat",n,"Chat")+btn("pay",n,"Pay now","pri")+btn("cancel",n,"Cancel order");
  case"ship":return btn("chat",n,"Chat")+btn("ship",n,"Demo: seller ships order","demo")+btn("cancel",n,"Cancel order");
  case"receive":return btn("chat",n,"Chat rider")+btn("recv",n,"Order received","pri");
  case"rate":return btn("rate",n,"Rate","pri");
  default:return btn("again",n,"Buy again","pri")}}
 function purchases(){
  $("#steps").innerHTML=["pay","ship","receive","rate"].map(k=>{const c=count(k);return`<button class="step" data-pt="${k}"><span class="si">${ICON[k]}${c?`<i>${c}</i>`:""}</span>${ST[k][0]}</button>`}).join("");
  const tabs=[["all","All"],["pay","To Pay"],["ship","To Ship"],["receive","To Receive"],["rate","To Rate"],["done","Completed"],["cancel","Cancelled"]];
  $("#ptabs").innerHTML=tabs.map(([k,l])=>{const c=k==="all"?mine().length:count(k);return`<button role="tab" class="${ptab===k?"on":""}" data-pt="${k}">${l}${c?` (${c})`:""}</button>`}).join("");
  const l=mine().filter(o=>ptab==="all"||o.status===ptab);
  $("#orders").innerHTML=l.length?l.map(o=>`<article class="ord"><div class="oh"><b>${esc(o.no)}</b><span class="st st-${o.status}">${ST[o.status][0]}</span></div><div class="osub">${new Date(o.date).toLocaleDateString("en-PH",{year:"numeric",month:"short",day:"numeric"})} · ${ST[o.status][1]}</div>${o.items.map(i=>`<div class="oi"><img src="${esc(i.img)}" alt=""><div><b>${esc(i.n)}</b><small>Size ${i.z} · x${i.q}</small></div><span>${peso(i.p*i.q)}</span></div>`).join("")}<div class="of"><span>Pay with ${esc(o.pm)}</span><b>Total ${peso(o.total)}</b></div>${o.rider&&o.status==="receive"?`<div class="ridernote">Rider <b>${esc(o.rider)}</b> will text you at ${esc(o.phone||"your mobile number")} when near.</div>`:""}${o.pm==="Cash on Delivery"&&(o.status==="ship"||o.status==="receive")?`<div class="prep">Please prepare exact cash: <b>${peso(o.total)}</b></div>`:""}${o.rating?`<div class="rvw"><span class="star">${"★".repeat(o.rating.stars)+"☆".repeat(5-o.rating.stars)}</span> ${esc(o.rating.text||"")}</div>`:""}<div class="oa">${actions(o)}</div></article>`).join(""):`<p class="empty">No orders here yet. <a href="index.html">Start shopping</a></p>`;
  const open=count("pay")+count("ship")+count("receive")+count("rate");$("#pBadge").textContent=open;$("#pBadge").hidden=!open}

 document.addEventListener("click",e=>{
  const pt=e.target.closest("[data-pt]");if(pt){ptab=pt.dataset.pt;tab("purchases");return}
  const a=e.target.closest("[data-act]");if(!a)return;const no=a.dataset.no,act=a.dataset.act,em=user.email;
  if(act==="rate")return openRate(no);
  if(act==="again")return location.href="index.html";
  if(act==="chat"){return tab("chat")}
  const o0=mine().find(x=>x.no===no)||{},money=peso(o0.total||0),cod=o0.pm==="Cash on Delivery",f=first();
  if(act==="pay"){update(no,o=>o.status="ship");notify(em,"Payment received",`We received your payment for ${no}. The seller is preparing your order.`,"ship");say("shop",`Thank you, ${f}! We received your ${o0.pm} payment of ${money} for ${no}. We are packing your order now.`,no);toast("Payment received (demo, no real money)")}
  if(act==="ship"){const rider=RIDERS[parseInt(no.slice(4),10)%RIDERS.length];update(no,o=>{o.status="receive";o.rider=rider});
   notify(em,"Your order is on the way",`${no} has been shipped. Tap "Order received" when it arrives.`,"receive");
   say("shop",`Good news, ${f}! Your order ${no} is ready and has been handed to our rider.`,no);
   say("rider",`Hello ${f}! I'm ${rider}, your assigned rider for ${no}. I will text you at ${o0.phone||"your mobile number"} when I'm near. ${cod?`Please prepare ${money} in exact cash.`:"Your order is already paid, so there is nothing to pay on delivery."}`,no);
   notify(em,"Message from your rider",`${rider}: I'm your assigned rider for ${no}.`,"chat");toast("Order shipped")}
  if(act==="recv"){update(no,o=>o.status="rate");notify(em,"Order delivered",`${no} was delivered. How was it? Leave a rating.`,"rate");
   say("rider",`Delivered! Thank you, ${f}. Enjoy your new pair.`,no);say("shop",`Your order ${no} was delivered. We would love to hear how it went. Please rate it under My Purchases › To Rate.`,no);toast("Order received")}
  if(act==="cancel"){if(!confirm("Cancel this order?"))return;
   const o=mine().find(x=>x.no===no),sv=LS.get("tc_stock",{});if(o){o.items.forEach(i=>{if(i.id&&sv[i.id]!==undefined)sv[i.id]+=i.q});LS.set("tc_stock",sv)}   // put the items back in stock
   update(no,o=>o.status="cancel");notify(em,"Order cancelled",`${no} was cancelled and the items were returned to stock.`,"cancel");say("shop",`Hi ${f}, your order ${no} has been cancelled and the items went back to stock. We hope to see you again!`,no);toast("Order cancelled")}
  refresh()});

 /* rating pop-up */
 function openRate(no){rateNo=no;stars=0;$("#rateNo").textContent="Order "+no;$("#rateText").value="";$("#rateErr").textContent="";paintStars();$("#rateM").classList.add("show");$("#ov").classList.add("show")}
 function paintStars(){document.querySelectorAll("#stars button").forEach(b=>b.classList.toggle("on",+b.dataset.s<=stars))}
 function closeRate(){$("#rateM").classList.remove("show");$("#ov").classList.remove("show")}
 $("#stars").onclick=e=>{const b=e.target.closest("button");if(b){stars=+b.dataset.s;paintStars();$("#rateErr").textContent=""}};
 $("#rateX").onclick=closeRate;$("#ov").onclick=closeRate;
 $("#rateGo").onclick=()=>{if(!stars)return $("#rateErr").textContent="Please choose a star rating.";
  update(rateNo,o=>{o.status="done";o.rating={stars,text:$("#rateText").value.trim(),date:new Date().toISOString()}});
  notify(user.email,"Thanks for your review",`You rated ${rateNo} ${stars} out of 5 stars.`,"done");say("shop",`Thank you for the ${stars}-star review of ${rateNo}!`,rateNo);closeRate();toast("Review submitted");refresh()};

 /* ---------- Notifications ---------- */
 const ago=d=>{const s=(Date.now()-new Date(d))/1000;return s<60?"Just now":s<3600?Math.floor(s/60)+" min ago":s<86400?Math.floor(s/3600)+" hr ago":new Date(d).toLocaleDateString("en-PH",{month:"short",day:"numeric",year:"numeric"})};
 const myN=()=>LS.get("tc_notifs",[]).filter(n=>n.email===user.email);
 function notifs(){const l=myN(),u=l.filter(n=>!n.read).length;$("#nBadge").textContent=u;$("#nBadge").hidden=!u;
  $("#nlist").innerHTML=l.length?l.map(n=>`<article class="nt ${n.read?"":"unread"}" data-nid="${esc(n.id)}"><span class="dot"></span><div><b>${esc(n.title)}</b><p>${esc(n.body)}</p><small>${ago(n.date)}</small></div></article>`).join(""):'<p class="empty">No notifications yet.</p>'}
 function markRead(id){const all=LS.get("tc_notifs",[]);all.forEach(n=>{if(n.email===user.email&&(id===true||n.id===id))n.read=true});LS.set("tc_notifs",all)}
 $("#nlist").onclick=e=>{const a=e.target.closest("[data-nid]");if(!a)return;const n=myN().find(x=>x.id===a.dataset.nid);markRead(a.dataset.nid);
  if(n&&n.tab==="chat")tab("chat");else if(n&&n.tab){ptab=n.tab;tab("purchases")}else refresh()};
 $("#markAll").onclick=()=>{markRead(true);refresh();toast("All notifications marked as read")};

 /* ---------- Chat: messages from the shop and the rider, plus a simple auto-reply ---------- */
 const first=()=>me().nick||user.name.split(" ")[0];
 const say=(from,text,no)=>chat(user.email,from,text,no);
 const NAME={shop:"Tapakciel Shop",rider:"Rider",me:"You"};
 const myC=()=>LS.get("tc_chat",[]).filter(m=>m.email===user.email);
 function chatUI(){const l=myC(),u=l.filter(m=>!m.read).length;
  if(cur==="chat"&&u){const all=LS.get("tc_chat",[]);all.forEach(m=>{if(m.email===user.email)m.read=true});LS.set("tc_chat",all);return chatUI()}
  $("#cBadge").textContent=u;$("#cBadge").hidden=!u;if(cur!=="chat")return;
  const clock=d=>new Date(d).toLocaleTimeString("en-PH",{hour:"numeric",minute:"2-digit"});
  const who=m=>m.from==="rider"?((mine().find(o=>o.no===m.no)||{}).rider||"Rider"):NAME[m.from];
  $("#thread").innerHTML=l.length?l.map(m=>`<div class="cm ${m.from}"><div class="cav">${m.from==="me"?"":m.from==="shop"?"T":"R"}</div><div><div class="who">${esc(who(m))}${m.no?" · "+esc(m.no):""}</div><div class="bub">${esc(m.text)}</div><div class="tm">${clock(m.date)}</div></div></div>`).join(""):'<p class="empty">No messages yet. Say hello!</p>';
  $("#thread").scrollTop=$("#thread").scrollHeight}
 function botReply(text){const t=text.toLowerCase(),last=mine()[0];
  if(/where|track|status|deliver|rider/.test(t))return last?`Your latest order ${last.no} is "${ST[last.status][0]}": ${ST[last.status][1].toLowerCase()}.${last.rider&&last.status==="receive"?` Rider ${last.rider} will text you when near.`:""}`:"You don't have any orders yet. Browse the shop and place one, and we'll keep you updated here.";
  if(/cancel/.test(t))return "You can cancel an order while it is in To Pay or To Ship: open My Purchases and tap Cancel order. Once it is on the way, please contact the rider.";
  if(/pay|gcash|maya|cod|cash|price/.test(t))return "We accept GCash, Maya, card, bank transfer and cash on delivery. For cash on delivery, please prepare the exact amount for the rider.";
  if(/return|refund|exchange/.test(t))return "We offer easy 7-day returns on unworn items. Message us here with your order number and we will help you.";
  if(/size|fit/.test(t))return "Men's shoes come in sizes 40 to 46 and women's sandals in sizes 35 to 41. If you are between sizes, we suggest going one size up.";
  if(/^(hi|hello|hey|good)/.test(t))return `Hi ${first()}! How can we help you today?`;
  return "Thanks for your message! A teammate will reply soon. (Demo auto-reply)"}
 function send(text){text=text.trim();if(!text)return;say("me",text,"");chatUI();
  const ty=document.createElement("div");ty.className="typing";ty.textContent="Tapakciel Shop is typing…";$("#thread").appendChild(ty);$("#thread").scrollTop=$("#thread").scrollHeight;
  setTimeout(()=>{say("shop",botReply(text),"");chatUI()},800)}
 $("#send").onsubmit=e=>{e.preventDefault();const v=$("#msgIn").value;$("#msgIn").value="";send(v)};
 $("#quick").onclick=e=>{const b=e.target.closest("button");if(b)send(b.textContent)};

 /* ---------- tabs + routing (#profile, #purchases, #purchases-pay, #notifications) ---------- */
 let cur="profile";
 function refresh(){purchases();notifs();chatUI()}
 function tab(t){cur=t;document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));
  ["profile","purchases","notifications","chat"].forEach(k=>$("#tab-"+k).hidden=k!==t);refresh();
  history.replaceState(null,"","#"+(t==="purchases"&&ptab!=="all"?"purchases-"+ptab:t))}
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{if(b.dataset.tab==="purchases")ptab="all";tab(b.dataset.tab)});
 function route(){const h=location.hash.slice(1);
  if(h.startsWith("purchases")||h==="orders"){const k=h.split("-")[1];ptab=ST[k]?k:"all";tab("purchases")}
  else if(h==="notifications")tab("notifications");else if(h==="chat")tab("chat");else tab("profile")}
 route();addEventListener("hashchange",route);   // also works when you follow a #link while already on this page
}
