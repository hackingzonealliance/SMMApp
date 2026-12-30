import { useState } from "react";
import { Copy, Send, Wallet, LifeBuoy, Globe, FileText, ShieldCheck, ChevronRight, Check } from "lucide-react";
import Avatar from "../components/Avatar.jsx";
import { inr, num } from "../utils/format.js";
import { shareReferral } from "../utils/telegram.js";

function Toggle({ title, sub, initial, toast }) {
  const [on, setOn] = useState(initial);
  return (
    <div className="toggle-row">
      <div className="t-main"><h4>{title}</h4><p>{sub}</p></div>
      <button className={`switch ${on ? "on" : ""}`} aria-label={title}
        onClick={() => { setOn(!on); toast(title + (!on ? " on" : " off")); }} />
    </div>
  );
}

export default function Account({ app }) {
  const refLink = "https://t.me/BoostoraBot?start=" + app.user.referralCode;
  const legal = (title, sections) => app.openSheet(
    <div className="legal">
      <h2>{title}</h2>
      {sections.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
      <button className="btn btn-accent btn-block" style={{ marginTop: 22 }} onClick={app.closeSheet}>Got it</button>
    </div>);
  return (
    <>
      <div className="page-head"><h1>Your <span className="dim">account.</span></h1></div>
      <div className="profile-card">
        <Avatar user={app.user} />
        <div style={{ minWidth: 0 }}>
          <h3>{app.user.name}</h3>
          <p>@{app.user.username}</p>
        </div>
        <div className="level-badge">{app.user.level}<span>member</span></div>
      </div>
      <div className="card" style={{ marginTop: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 700 }}>
          <span>Progress to Platinum</span><span style={{ color: "var(--amber)" }}>{app.user.levelProgress}%</span>
        </div>
        <div className="level-bar"><i style={{ width: app.user.levelProgress + "%" }} /></div>
        <p style={{ color: "var(--muted)", fontSize: 12.5, marginTop: 9 }}>
          Platinum unlocks 5% off every order and priority start.</p>
        <div className="stats" style={{ marginTop: 14, gridTemplateColumns: "repeat(3,1fr)" }}>
          <div className="stat"><b>{inr(app.balance)}</b><span>Balance</span></div>
          <div className="stat"><b>{num(app.user.orders)}</b><span>Orders</span></div>
          <div className="stat"><b>{inr(app.user.spent)}</b><span>Total spent</span></div>
        </div>
      </div>
      <div className="section-title"><h2>Refer and earn</h2></div>
      <div className="card">
        <p style={{ color: "var(--muted)", fontSize: 13.5, lineHeight: 1.55 }}>
          Friends who join with your link give you <b style={{ color: "var(--text)" }}>10% of every deposit</b>, forever.
          You have {app.user.referrals} referrals and earned {inr(app.user.referralEarnings)} so far.</p>
        <div className="referral-link" style={{ marginTop: 14 }}>
          <input className="input" readOnly value={refLink} />
          <button className="btn btn-accent" style={{ padding: "12px 18px" }} onClick={async () => {
            try { await navigator.clipboard.writeText(refLink); } catch { /* clipboard blocked */ }
            app.toast("Referral link copied");
          }}><Copy size={17} /> Copy</button>
        </div>
        <button className="btn btn-glass btn-block" style={{ marginTop: 10 }}
          onClick={() => { if (!shareReferral(refLink)) app.toast("Referral link copied"); }}>
          <Send size={17} /> Share with friends</button>
      </div>
      <div className="section-title"><h2>Settings</h2></div>
      <div className="card" style={{ paddingTop: 6, paddingBottom: 14 }}>
        <Toggle title="Order notifications" sub="Message when an order completes or needs refill." initial toast={app.toast} />
        <Toggle title="Offer alerts" sub="Price drops and bonus deposit days." initial={false} toast={app.toast} />
        <Toggle title="Auto refill" sub="Request refill automatically when drops are detected." initial toast={app.toast} />
      </div>
      <div className="section-title"><h2>More</h2></div>
      <div className="menu-list">
        <button className="menu-item" onClick={() => app.go("wallet")}>
          <span className="micon"><Wallet size={18} /></span>
          <span>Wallet<small>Balance, add funds, transactions</small></span>
          <span className="chev"><ChevronRight size={17} /></span></button>
        <button className="menu-item" onClick={() => app.go("support")}>
          <span className="micon"><LifeBuoy size={18} /></span>
          <span>Support<small>Tickets and answers</small></span>
          <span className="chev"><ChevronRight size={17} /></span></button>
        <button className="menu-item" onClick={() => app.openSheet(
          <>
            <h2>Language</h2><p className="sub">Interface language for the panel.</p>
            <div className="menu-list" style={{ marginTop: 16 }}>
              {["English", "हिन्दी", "Hinglish"].map((l, i) => (
                <button key={l} className="menu-item" onClick={() => {
                  app.closeSheet();
                  app.toast(l === "English" ? "Language set to English" : l + " coming soon");
                }}><span>{l}</span>
                  {i === 0 && <span className="chev" style={{ color: "var(--accent)" }}><Check size={17} /></span>}
                </button>
              ))}
            </div>
          </>)}>
          <span className="micon"><Globe size={18} /></span>
          <span>Language<small>English</small></span>
          <span className="chev"><ChevronRight size={17} /></span></button>
        <button className="menu-item" onClick={() => legal("Terms of service", [
          ["Orders", "Keep your account or channel public while an order runs. Private or renamed links can pause delivery. Partial and cancelled orders refund the undelivered amount to your wallet balance."],
          ["Refills", "Services with a refill guarantee can be topped up free inside the refill period shown on the service. Refill does not apply after a username change."],
          ["Fair use", "Do not order for accounts you do not own or manage without permission. Abuse of the panel can lead to account restriction."]
        ])}>
          <span className="micon"><FileText size={18} /></span><span>Terms of service</span>
          <span className="chev"><ChevronRight size={17} /></span></button>
        <button className="menu-item" onClick={() => legal("Privacy policy", [
          ["What we store", "Only what the panel needs: your Telegram ID, username, order links and wallet history."],
          ["Passwords", "We never ask for your social media password. Every service works with a public link or username."],
          ["Sharing", "Your data is never sold. Order links are shared only with delivery providers to complete your order."],
          ["Deletion", "Ask support any time and we will delete your account data within 7 days."]
        ])}>
          <span className="micon"><ShieldCheck size={18} /></span><span>Privacy policy</span>
          <span className="chev"><ChevronRight size={17} /></span></button>
      </div>
      <p style={{ textAlign: "center", color: "var(--faint)", fontSize: 12, marginTop: 22 }}>
        Boostora · Grow every channel</p>
    </>
  );
}
