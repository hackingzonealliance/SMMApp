import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { platforms } from "../data/platforms.js";
import { services, serviceById } from "../data/services.js";
import { api } from "../api/index.js";
import { inr, num } from "../utils/format.js";

export default function NewOrder({ app }) {
  const draft = app.orderDraft;
  const set = patch => app.setOrderDraft(d => ({ ...d, ...patch }));
  const [link, setLink] = useState(draft.link || "");
  const [placing, setPlacing] = useState(false);
  const svcs = services.filter(s => s.platform === draft.platform);
  const s = serviceById(draft.serviceId) || svcs[0];
  const qty = Math.min(Math.max(draft.qty, s.min), s.max);
  const price = useMemo(() => s.rate * qty / 1000, [s, qty]);
  const linkOk = link.trim().length >= 4 && !/\s/.test(link.trim());
  const step = s.min >= 100 ? 100 : 10;

  const pickPlatform = id => {
    const first = services.find(x => x.platform === id);
    set({ platform: id, serviceId: first.id, qty: Math.max(first.min, 1000) });
  };
  const pickService = id => {
    const svc = serviceById(Number(id));
    set({ serviceId: svc.id, qty: Math.max(svc.min, 1000) });
  };
  const syncQty = v => set({ qty: Math.min(Math.max(Math.round(v) || s.min, s.min), s.max) });

  const confirm = () => {
    if (!linkOk) { app.toast("Paste a valid link first"); return; }
    const enough = app.balance >= price;
    app.openSheet(
      <>
        <h2>Confirm your order</h2>
        <p className="sub">Check everything once. Delivery starts in about 12 minutes.</p>
        <div style={{ marginTop: 16 }}>
          <div className="summary-row"><span>Service</span><b style={{ textAlign: "right", maxWidth: "62%" }}>{s.name}</b></div>
          <div className="summary-row"><span>Link</span><b style={{ textAlign: "right", maxWidth: "62%", wordBreak: "break-all" }}>{link.trim()}</b></div>
          <div className="summary-row"><span>Quantity</span><b>{num(qty)}</b></div>
          {draft.drip && <div className="summary-row"><span>Drip-feed</span><b>{draft.runs} runs, every {draft.interval} min</b></div>}
          <div className="summary-row"><span>Refill</span><b>{draft.refill && s.refill !== "No refill" ? s.refill : "Off"}</b></div>
          <div className="summary-row total"><span>Total</span><b>{inr(price)}</b></div>
        </div>
        {!enough && <p className="sub" style={{ color: "var(--amber)", marginTop: 12 }}>
          Balance is short by {inr(price - app.balance)}. Add funds to continue.</p>}
        <div className="sheet-actions">
          <button className="btn btn-glass" onClick={app.closeSheet}>Back</button>
          <button className="btn btn-accent" disabled={placing} onClick={async () => {
            if (!enough) { app.closeSheet(); app.go("wallet"); return; }
            setPlacing(true);
            const id = app.nextOrderId();
            const order = await api.placeOrder({
              id, serviceId: s.id, link: link.trim(), qty,
              charge: Math.round(price * 100) / 100, start: 0
            });
            app.setBalance(b => Math.round((b - price) * 100) / 100);
            app.setOrders(o => [order, ...o]);
            setPlacing(false);
            app.openSheet(
              <div className="success-wrap">
                <div className="success-ring"><Check size={40} strokeWidth={2.6} /></div>
                <h2>Order placed</h2>
                <p className="sub">Order #{id} is in queue. {num(qty)} on the way to {link.trim()}.</p>
                <div className="sheet-actions">
                  <button className="btn btn-glass" onClick={() => { app.closeSheet(); app.go("home"); }}>Home</button>
                  <button className="btn btn-accent" onClick={() => { app.closeSheet(); app.setOrdersFilter("all"); app.go("orders"); }}>Track order</button>
                </div>
              </div>);
          }}>{placing ? "Placing order…" : enough ? "Place order" : "Add funds"}</button>
        </div>
      </>);
  };

  return (
    <>
      <div className="page-head">
        <h1>New <span className="dim">order.</span></h1>
        <p>Pick a service, paste your link, watch it grow.</p>
      </div>
      <div className="two-col-lg">
        <div>
          <div className="field"><label>Platform</label>
            <div className="chips" style={{ margin: 0, paddingLeft: 0, paddingRight: 0 }}>
              {platforms.map(p => (
                <button key={p.id} className={`chip ${draft.platform === p.id ? "on" : ""}`} onClick={() => pickPlatform(p.id)}>
                  <span className="cdot" style={{ background: p.color }} />{p.name}
                </button>
              ))}
            </div>
          </div>
          <div className="field"><label>Service</label>
            <select className="select" value={s.id} onChange={e => pickService(e.target.value)}>
              {svcs.map(x => <option key={x.id} value={x.id}>{x.name} — {inr(x.rate)}/1000</option>)}
            </select>
            <div className="hint">{s.desc} Speed {s.speed}, refill {s.refill}.</div>
          </div>
          <div className="field"><label>Link or username</label>
            <input className={`input ${link ? (linkOk ? "ok" : "err") : ""}`} value={link}
              onChange={e => setLink(e.target.value)} autoComplete="off"
              placeholder={draft.platform === "telegram" ? "https://t.me/yourchannel" : "Paste your public link"} />
            <div className="hint" style={linkOk ? { color: "var(--green)" } : undefined}>
              {linkOk ? "Link looks good." : "Keep the account or channel public while the order runs."}
            </div>
          </div>
          <div className="field"><label>Quantity</label>
            <div className="qty-row">
              <div className="stepper">
                <button onClick={() => syncQty(qty - step)} aria-label="Less">−</button>
                <input type="number" value={qty} min={s.min} max={s.max}
                  onChange={e => syncQty(Number(e.target.value))} />
                <button onClick={() => syncQty(qty + step)} aria-label="More">+</button>
              </div>
              <input type="range" min={s.min} max={Math.min(s.max, s.min * 50)} step={step}
                value={Math.min(qty, s.min * 50)} onChange={e => syncQty(Number(e.target.value))} />
            </div>
            <div className="hint">Minimum {num(s.min)} · Maximum {num(s.max)}</div>
          </div>
          <div className="card" style={{ paddingTop: 6, paddingBottom: 14 }}>
            <div className="toggle-row">
              <div className="t-main"><h4>Drip-feed</h4><p>Deliver slowly in small runs, looks fully natural.</p></div>
              <button className={`switch ${draft.drip ? "on" : ""}`} aria-label="Drip feed"
                onClick={() => set({ drip: !draft.drip })} />
            </div>
            {draft.drip && (
              <div style={{ padding: "12px 0 4px" }}>
                <div className="two-col">
                  <div className="field" style={{ margin: 0 }}><label>Runs</label>
                    <input className="input" type="number" min="2" max="100" value={draft.runs}
                      onChange={e => set({ runs: Number(e.target.value) })} /></div>
                  <div className="field" style={{ margin: 0 }}><label>Interval (minutes)</label>
                    <input className="input" type="number" min="5" max="1440" value={draft.interval}
                      onChange={e => set({ interval: Number(e.target.value) })} /></div>
                </div>
              </div>
            )}
            <div className="toggle-row">
              <div className="t-main"><h4>Refill guarantee</h4>
                <p>{s.refill === "No refill" ? "Not available on this service." : `Free top-up if numbers drop within ${s.refill}.`}</p></div>
              <button className={`switch ${draft.refill && s.refill !== "No refill" ? "on" : ""}`}
                aria-label="Refill guarantee" style={s.refill === "No refill" ? { opacity: .35 } : undefined}
                onClick={() => s.refill !== "No refill" && set({ refill: !draft.refill })} />
            </div>
          </div>
        </div>
        <div>
          <div className="card">
            <h3 style={{ fontFamily: "Sora", fontSize: 17, fontWeight: 800, marginBottom: 8 }}>Order summary</h3>
            <div className="summary-row"><span>Service</span><b style={{ textAlign: "right", maxWidth: "60%" }}>{s.name}</b></div>
            <div className="summary-row"><span>Rate per 1000</span><b>{inr(s.rate)}</b></div>
            <div className="summary-row"><span>Quantity</span><b>{num(qty)}</b></div>
            <div className="summary-row"><span>Wallet balance</span><b>{inr(app.balance)}</b></div>
            <div className="summary-row total"><span>Total</span><b>{inr(price)}</b></div>
            <button className="btn btn-accent btn-block" style={{ marginTop: 16 }} onClick={confirm}>Review order</button>
            <p style={{ textAlign: "center", marginTop: 10, color: "var(--faint)", fontSize: 12.5 }}>
              Average start time 12 minutes. Partial orders refund automatically.</p>
          </div>
        </div>
      </div>
    </>
  );
}
