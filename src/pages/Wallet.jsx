import { useState } from "react";
import { Wallet as WalletIcon, ArrowUp, ArrowDown, RefreshCw } from "lucide-react";
import { api } from "../api/index.js";
import { inr } from "../utils/format.js";

const METHODS = [
  { id: "upi", name: "UPI", sub: "GPay, PhonePe, Paytm", color: "#2fd47c", glyph: "₹", bonus: "Instant" },
  { id: "card", name: "Card", sub: "Debit and credit cards", color: "#2ea6ff", glyph: "◧", bonus: "Instant" },
  { id: "usdt", name: "USDT", sub: "TRC20 and BEP20", color: "#26a17b", glyph: "₮", bonus: "+2% bonus" },
  { id: "ton", name: "TON", sub: "Toncoin via wallet", color: "#0098ea", glyph: "◆", bonus: "+2% bonus" },
  { id: "stars", name: "Telegram Stars", sub: "Pay inside Telegram", color: "#ffb224", glyph: "★", bonus: "Instant" },
  { id: "netbanking", name: "Net Banking", sub: "All major banks", color: "#7c5cff", glyph: "⌂", bonus: "Instant" }
];

export default function Wallet({ app }) {
  const [amount, setAmount] = useState(500);
  const [method, setMethod] = useState("upi");
  const m = METHODS.find(x => x.id === method);
  const pay = () => app.openSheet(
    <div className="success-wrap">
      <div className="success-ring" style={{ background: "rgba(46,166,255,.14)", color: "var(--accent)" }}>
        <WalletIcon size={38} />
      </div>
      <h2>{inr(amount)} via {m.name}</h2>
      <p className="sub">Payment gateway connects here when the API goes live. This is the UI flow only, no money moves yet.</p>
      <div className="sheet-actions">
        <button className="btn btn-glass" onClick={app.closeSheet}>Close</button>
        <button className="btn btn-accent" onClick={async () => {
          await api.addFunds(amount, m.name);
          app.setBalance(b => Math.round((b + amount) * 100) / 100);
          app.setTransactions(t => [{
            id: "TXN" + Math.floor(90000 + Math.random() * 999), type: "credit",
            label: "Added via " + m.name, amount, date: "Just now", status: "Success"
          }, ...t]);
          app.closeSheet();
          app.toast(inr(amount) + " added to wallet");
        }}>Simulate success</button>
      </div>
    </div>);
  return (
    <>
      <div className="page-head">
        <h1>Wallet <span className="dim">and funds.</span></h1>
        <p>Add money once, order anything in seconds.</p>
      </div>
      <div className="balance-card" style={{ marginTop: 0 }}>
        <div className="label">Available balance</div>
        <div className="balance-amount">{inr(app.balance)}</div>
        <div className="balance-sub">Spent so far {inr(app.user.spent)} · Referral earnings {inr(app.user.referralEarnings)}</div>
      </div>
      <div className="section-title"><h2>Add funds</h2></div>
      <div className="presets">
        {[100, 250, 500, 1000].map(a => (
          <button key={a} className={`preset ${amount === a ? "on" : ""}`} onClick={() => setAmount(a)}>{inr(a)}</button>
        ))}
      </div>
      <div className="field">
        <input className="input" type="number" min="10" placeholder="Custom amount in ₹"
          value={[100, 250, 500, 1000].includes(amount) ? "" : amount}
          onChange={e => { const v = Number(e.target.value); if (v >= 10) setAmount(v); }} />
        <div className="hint">Minimum ₹10. Crypto deposits get a 2% bonus.</div>
      </div>
      <div className="pay-grid">
        {METHODS.map(x => (
          <button key={x.id} className={`pay-card ${method === x.id ? "on" : ""}`} onClick={() => setMethod(x.id)}>
            <span className="pay-icon" style={{ background: x.color + "22", color: x.color }}>{x.glyph}</span>
            <h4>{x.name}</h4><p>{x.sub}</p>
            <span className="tag" style={{ marginTop: 9, display: "inline-block" }}>{x.bonus}</span>
          </button>
        ))}
      </div>
      <button className="btn btn-accent btn-block" style={{ marginTop: 18 }} onClick={pay}>Add {inr(amount)}</button>
      <div className="section-title"><h2>Transactions</h2></div>
      <div className="card" style={{ paddingTop: 6, paddingBottom: 6 }}>
        {app.transactions.map(t => (
          <div className="txn" key={t.id}>
            <span className={`txn-icon ${t.type}`}>
              {t.type === "debit" ? <ArrowUp size={19} /> : t.type === "refund" ? <RefreshCw size={19} /> : <ArrowDown size={19} />}
            </span>
            <div className="txn-main"><h4>{t.label}</h4><p>{t.date} · {t.id}</p></div>
            <span className={`txn-amt ${t.amount > 0 ? "pos" : ""}`}>{t.amount > 0 ? "+" : "−"}{inr(Math.abs(t.amount))}</span>
          </div>
        ))}
      </div>
    </>
  );
}
