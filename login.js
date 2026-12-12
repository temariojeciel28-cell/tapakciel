/* Tapakciel – login / register page logic */
const $=s=>document.querySelector(s);
const LS={get(k,f){try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const hash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return String(h)};   // demo only – not real security
const auth=$("#auth"),next=new URLSearchParams(location.search).get("next");
/* add a notification for this account (shown on the profile page and as a bell badge in the shop) */
function notify(email,title,body,tab){const l=LS.get("tc_notifs",[]);l.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,6),email,title,body,tab:tab||"",date:new Date().toISOString(),read:false});LS.set("tc_notifs",l.slice(0,100))}
function chat(email,from,text,no){const l=LS.get("tc_chat",[]);l.push({id:Date.now()+"-"+Math.random().toString(36).slice(2,6),email,from,text,no:no||"",date:new Date().toISOString(),read:from==="me"});LS.set("tc_chat",l.slice(-300))}
const emailOk=e=>/\S+@\S+\.\S+/.test(e);

/* Switch between Sign in and Create account (the green blade slides across) */
function mode(up,focus=true){
 auth.classList.toggle("is-up",up);$("#paneIn").inert=up;$("#paneUp").inert=!up;
 $("#mIn").textContent=$("#mUp").textContent="";
 if(focus)setTimeout(()=>$(up?"#upName":"#inEmail").focus(),650)}
document.addEventListener("click",e=>{
 const m=e.target.closest("[data-mode]");if(m)mode(m.dataset.mode==="up");
 const t=e.target.closest(".eye");if(t){const i=$("#"+t.dataset.t),show=i.type==="password";i.type=show?"text":"password";t.textContent=show?"Hide":"Show"}});

/* First-time welcome: notification + chat greeting + promo code */
function welcome(em,n){
 notify(em,"Welcome to Tapakciel!","Use code TAPAK10 for 10% off your first order. Track every order under My Purchases.","");
 chat(em,"shop",`Hi ${n.split(" ")[0]}! Welcome to Tapakciel. Ask us anything here about orders, sizes or delivery.`,"")}

/* Save the session, then go back to the shop (or straight to checkout) */
function finish(user,keep,msgEl){
 try{sessionStorage.removeItem("tc_session")}catch(e){}
 if(keep)LS.set("tc_session",user);else{LS.set("tc_session",null);try{sessionStorage.setItem("tc_session",JSON.stringify(user))}catch(e){}}
 msgEl.className="msg ok";msgEl.textContent="Welcome, "+user.name.split(" ")[0]+"! Taking you back…";
 setTimeout(()=>{location.href=({checkout:"index.html#checkout",profile:"profile.html",notifications:"profile.html#notifications",purchases:"profile.html#purchases"})[next]||"index.html"},800)}

$("#fIn").onsubmit=e=>{e.preventDefault();
 const em=$("#inEmail").value.trim().toLowerCase(),pw=$("#inPass").value,users=LS.get("tc_users",{}),msg=$("#mIn");msg.className="msg";
 if(!emailOk(em))return msg.textContent="Enter a valid email address.";
 if(!pw)return msg.textContent="Enter your password.";
 if(users[em]&&users[em].provider)return msg.textContent=`This account uses ${PROV[users[em].provider].name}. Use the ${PROV[users[em].provider].name} button below.`;
 if(!users[em]||users[em].pw!==hash(pw))return msg.textContent="Wrong email or password.";
 finish({name:users[em].name,email:em},$("#keep").checked,msg)};

$("#fUp").onsubmit=e=>{e.preventDefault();
 const n=$("#upName").value.trim(),em=$("#upEmail").value.trim().toLowerCase(),pw=$("#upPass").value,users=LS.get("tc_users",{}),msg=$("#mUp");msg.className="msg";
 if(n.length<2)return msg.textContent="Please enter your full name.";
 if(!emailOk(em))return msg.textContent="Enter a valid email address.";
 if(pw.length<6)return msg.textContent="Password must be at least 6 characters.";
 if(users[em])return msg.textContent="This email is already registered. Try signing in.";
 users[em]={name:n,pw:hash(pw)};LS.set("tc_users",users);
 welcome(em,n);
 finish({name:n,email:em},true,msg)};

/* ---- Continue with Google / Facebook / X (DEMO) ----
   A real social login needs this site to be registered with each provider (client ID) and a server to check the result.
   Here the provider's login screen is simulated, so no real account is used. */
const GI=document.querySelector('[data-prov=google] svg').outerHTML,FI=document.querySelector('[data-prov=facebook] svg').outerHTML,XI=document.querySelector('[data-prov=x] svg').outerHTML;
const PROV={google:{name:"Google",lbl:"Gmail address",ph:"you@gmail.com",icon:GI},facebook:{name:"Facebook",lbl:"Facebook email",ph:"you@example.com",icon:FI},x:{name:"X",lbl:"X account email",ph:"you@example.com",icon:XI}};
let prov=null;
function openPv(k){prov=k;const p=PROV[k];$("#pvT").textContent="Continue with "+p.name;$("#pvL").textContent=p.lbl;$("#pvEmail").placeholder=p.ph;$("#pvLogo").innerHTML=p.icon;
 $("#pvEmail").value=$("#pvName").value="";$("#mPv").textContent="";$("#pv").hidden=false;setTimeout(()=>$("#pvEmail").focus(),50)}
function closePv(){$("#pv").hidden=true;prov=null}
document.addEventListener("click",e=>{const b=e.target.closest(".sbtn");if(b)openPv(b.dataset.prov)});
$("#pvX").onclick=closePv;$("#pv").onclick=e=>{if(e.target.id==="pv")closePv()};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#pv").hidden)closePv()});
$("#fPv").onsubmit=e=>{e.preventDefault();
 const em=$("#pvEmail").value.trim().toLowerCase(),n=$("#pvName").value.trim(),users=LS.get("tc_users",{}),msg=$("#mPv"),u=users[em];msg.className="msg";
 if(!emailOk(em))return msg.textContent="Enter a valid email address.";
 if(u&&!u.provider)return msg.textContent="This email already has a password account. Please sign in with your password.";
 if(u&&u.provider!==prov)return msg.textContent=`This email is linked to ${PROV[u.provider].name}. Continue with ${PROV[u.provider].name} instead.`;
 if(!u){if(n.length<2)return msg.textContent="First time here? Enter your name to create your account.";
  users[em]={name:n,provider:prov};LS.set("tc_users",users);welcome(em,n)}
 finish({name:users[em].name,email:em,provider:prov},true,msg)};

mode(location.hash==="#register",false);
addEventListener("hashchange",()=>mode(location.hash==="#register",false));   // login.html#register opens Create account
