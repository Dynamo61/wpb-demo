
const defaults = {
  name: "Account Holder",
  currency: "USD",
  balance: 12500,
  last4: "2048",
  fee: 12.5,
  tx: []
};

const get = () => ({
  ...defaults,
  ...JSON.parse(localStorage.getItem("wpbDemo") || "{}")
});

const save = data =>
  localStorage.setItem("wpbDemo", JSON.stringify(data));

const $ = id => document.getElementById(id);

let state = get();

const fmt = (amount, currency = "USD") =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency
  }).format(Number(amount) || 0);

function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function sync() {
  state = get();

  $("holderGreeting").textContent = state.name;
  $("holderName").textContent = state.name;
  $("receiveHolder").textContent = state.name;
  $("balance").textContent = fmt(state.balance, state.currency);
  $("last4").textContent = state.last4;

  document.querySelectorAll(".currency-label").forEach(el => {
    el.textContent = state.currency;
  });

  renderTransactions();
}

function renderTransactions() {
  const list = $("transactions");

  list.innerHTML = state.tx.length
    ? state.tx.map(t => `
      <div class="tx">
        <div>
          <b>${esc(t.recipient)}</b>
          <small>${esc(t.bank)} · ${esc(t.date)} · Pending test</small>
        </div>
        <strong>${fmt(t.amount, state.currency)}</strong>
      </div>
    `).join("")
    : '<p class="muted">No recent activity.</p>';
}

$("loginBtn").onclick = () => {
  if (!$("username").value.trim() || !$("password").value.trim()) {
    alert("Enter a username and password.");
    return;
  }

  $("login").classList.add("hidden");
  $("app").classList.remove("hidden");
  sync();
};

$("logoutBtn").onclick = () => {
  $("app").classList.add("hidden");
  $("login").classList.remove("hidden");
  $("password").value = "";
};

document.querySelectorAll("[data-tab]").forEach(button => {
  button.onclick = () => {
    ["transfer", "receive", "activity"].forEach(tab => {
      $(tab + "Panel").classList.toggle(
        "hidden",
        tab !== button.dataset.tab
      );
    });
  };
});

$("transferForm").onsubmit = event => {
  event.preventDefault();

  const transaction = {
    bank: $("bank").value.trim(),
    account: $("account").value.trim(),
    recipient: $("recipient").value.trim(),
    amount: Number($("amount").value),
    note: $("note").value.trim(),
    date: new Date().toLocaleString(),
    reference: "WPB-TEST-" + Date.now().toString().slice(-8)
  };

  if (
    !transaction.bank ||
    !transaction.account ||
    !transaction.recipient ||
    !Number.isFinite(transaction.amount) ||
    transaction.amount <= 0
  ) {
    alert("Please complete all required fields.");
    return;
  }

  const fee = Math.max(0, Number(state.fee) || 0);
  const total = transaction.amount + fee;

  const details = [
    ["Recipient", transaction.recipient],
    ["Bank", transaction.bank],
    ["Account", "••••" + transaction.account.slice(-4)],
    ["Amount", fmt(transaction.amount, state.currency)],
    ["Date", transaction.date],
    ["Reference", transaction.reference]
  ];

  $("receiptDetails").innerHTML = details.map(([label, value]) => `
    <div class="detail">
      <span>${label}</span>
      <b>${esc(value)}</b>
    </div>
  `).join("");

  $("receiptFee").textContent = fmt(fee, state.currency);
  $("receiptTotal").textContent = fmt(total, state.currency);

  $("receiptModal").classList.remove("hidden");

  transaction.status = "PENDING TEST TRANSACTION";
  transaction.fee = fee;
  transaction.total = total;

  state.tx.unshift(transaction);
  save(state);
  sync();

  $("transferForm").reset();
};

$("closeReceipt").onclick = () => {
  $("receiptModal").classList.add("hidden");
};

$("printBtn").onclick = () => window.print();

$("copyDemo").onclick = async () => {
  const text =
    "WPB TEST ACCOUNT\n" +
    "Account Holder: " + state.name + "\n" +
    "Test Account: 0000 0000 2048";

  try {
    await navigator.clipboard.writeText(text);
    $("copyDemo").textContent = "Details copied";
  } catch {
    $("copyDemo").textContent = "Copy unavailable";
  }
};

sync();
