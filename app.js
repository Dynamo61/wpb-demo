const defaults={name:"Account Holder",currency:"USD",balance:12500,last4:"2048",fee:12.5,tx:[]};
const get=()=>({...defaults,...JSON.parse(localStorage.getItem("wpbDemo")||"{}")});
const save=o=>localStorage.setItem("wpbDemo",JSON.stringify(o));
const fmt=(n,c)=>new Intl.NumberFormat("en-US",{style:"currency",currency:c||"USD"}).format(Number(n)||0);
let state=get();
const $=id=>document.getElementById(id);
function sync(){state=get();$("holderGreeting").textContent=state.name;$("holderName").textContent=state.name;$("receiveHolder").textContent=state.name;$("balance").textContent=fmt(state.balance,state.currency);$("last4").textContent=state.last4;$("feeDisplay").textContent=fmt(state.fee,state.currency);document.querySelectorAll(".currency-label").forEach(x=>x.textContent=state.currency);renderTx();}
function renderTx(){const html=state.tx.length?state.tx.map(t=>`<div class="tx"><div><b>${esc(t.recipient)}</b><small>${esc(t.bank)} · ${esc(t.date)} · SIMULATED</small></div><strong>${fmt(t.amount,state.currency)}</strong></div>`).join(""):'<p class="muted">No demo activity yet.</p>';$("transactions").innerHTML=html;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("loginBtn").onclick=()=>{if(!$("username").value.trim()||!$("password").value.trim()){alert("Enter any demo username and password.");return;}$("login").classList.add("hidden");$("app").classList.remove("hidden");sync();};
$("logoutBtn").onclick=()=>{$("app").classList.add("hidden");$("login").classList.remove("hidden");$("password").value="";};
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{["transfer","receive","activity"].forEach(t=>$(t+"Panel").classList.toggle("hidden",t!==b.dataset.tab));});
$("transferForm").onsubmit=e=>{e.preventDefault();const t={bank:$("bank").value.trim(),account:$("account").value.trim(),recipient:$("recipient").value.trim(),amount:Number($("amount").value),note:$("note").value.trim(),date:new Date().toLocaleString()};if(!Number.isFinite(t.amount)||t.amount<=0)return;const details=[["Recipient bank",t.bank],["Account number",t.account],["Account holder",t.recipient],["Amount",fmt(t.amount,state.currency)],["Payment note",t.note||"—"],["Date",t.date],["Reference","WPB-DEMO-"+Date.now().toString().slice(-8)]];$("receiptDetails").innerHTML=details.map(([k,v])=>`<div class="detail"><span>${k}</span><b>${esc(v)}</b></div>`).join("");$("receiptFee").textContent=fmt(state.fee,state.currency);$("receiptModal").classList.remove("hidden");state.tx.unshift(t);save(state);sync();$("transferForm").reset();};
$("closeReceipt").onclick=()=>$("receiptModal").classList.add("hidden");$("printBtn").onclick=()=>window.print();
$("copyDemo").onclick=()=>{navigator.clipboard?.writeText("Western Private Bank (WPB Demo)\\nAccount Holder: "+state.name+"\\nDemo account: 0000 0000 2048");$("copyDemo").textContent="Demo details copied";};
sync();