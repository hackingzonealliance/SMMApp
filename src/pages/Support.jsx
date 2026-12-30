import { useRef, useState } from "react";
import { Plus, ChevronDown } from "lucide-react";
import { faqs } from "../data/mock.js";
import { api } from "../api/index.js";

function Faq({ q, a }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef(null);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-q" onClick={() => setOpen(!open)}>{q}<ChevronDown size={17} /></button>
      <div className="faq-a" ref={bodyRef}
        style={{ maxHeight: open ? (bodyRef.current?.scrollHeight || 200) + "px" : 0 }}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Support({ app }) {
  const statusClass = s => s === "Answered" ? "st-completed" : s === "Open" ? "st-pending" : "st-cancelled";
  const openTicket = t => {
    let reply = "";
    app.openSheet(
      <>
        <div className="oc-top">
          <span className="oc-id">Ticket #{t.id} · {t.date}</span>
          <span className={`status ${statusClass(t.status)}`}>{t.status}</span>
        </div>
        <h2 style={{ marginTop: 12 }}>{t.subject}</h2>
        <div className="card" style={{ marginTop: 16 }}>
          <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.6 }}>
            <b style={{ color: "var(--text)" }}>Support:</b> Thanks for writing in. We checked your order
            and the remaining amount was refunded to your wallet. Anything else, reply here and we will sort it.</p>
        </div>
        <div className="field" style={{ marginTop: 16 }}><label>Reply</label>
          <textarea className="input" rows="3" placeholder="Write your reply"
            onChange={e => { reply = e.target.value; }} /></div>
        <button className="btn btn-accent btn-block" onClick={() => {
          if (!reply.trim()) { app.toast("Write a reply first"); return; }
          app.closeSheet(); app.toast("Reply sent on ticket #" + t.id);
        }}>Send reply</button>
      </>);
  };
  const newTicket = () => {
    let topic = "Order issue", subject = "", message = "";
    app.openSheet(
      <>
        <h2>New ticket</h2>
        <p className="sub">Tell us what happened. Add your order ID if it is about an order.</p>
        <div className="field" style={{ marginTop: 16 }}><label>Topic</label>
          <select className="select" onChange={e => { topic = e.target.value; }}>
            <option>Order issue</option><option>Payment not credited</option>
            <option>Refill request</option><option>Service question</option><option>Something else</option>
          </select></div>
        <div className="field"><label>Subject</label>
          <input className="input" placeholder="Short summary" onChange={e => { subject = e.target.value; }} /></div>
        <div className="field"><label>Message</label>
          <textarea className="input" rows="4" placeholder="Describe the issue"
            onChange={e => { message = e.target.value; }} /></div>
        <button className="btn btn-accent btn-block" onClick={async () => {
          if (!subject.trim() || !message.trim()) { app.toast("Subject and message are both needed"); return; }
          const t = await api.createTicket({ id: 1043 + Math.floor(Math.random() * 40), subject: subject.trim(), topic });
          app.setTickets(list => [t, ...list]);
          app.closeSheet(); app.toast("Ticket created, reply within 2 hours");
        }}>Create ticket</button>
      </>);
  };
  return (
    <>
      <div className="page-head">
        <h1>Support, <span className="dim">sorted.</span></h1>
        <p>Average first reply under 2 hours, every day.</p>
      </div>
      <button className="btn btn-accent btn-block" onClick={newTicket}><Plus size={18} /> New ticket</button>
      <div className="section-title"><h2>Your tickets</h2></div>
      <div className="service-list">
        {app.tickets.map(t => (
          <button key={t.id} className="order-card" onClick={() => openTicket(t)}>
            <div className="oc-top">
              <span className="oc-id">#{t.id} · {t.date}</span>
              <span className={`status ${statusClass(t.status)}`}>{t.status}</span>
            </div>
            <div className="oc-name">{t.subject}</div>
            <div className="oc-link">{t.messages} message{t.messages===1?"":"s"}</div>
          </button>
        ))}
      </div>
      <div className="section-title"><h2>Common questions</h2></div>
      <div>{faqs.map(f => <Faq key={f.q} {...f} />)}</div>
    </>
  );
}
