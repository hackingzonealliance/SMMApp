import { RefreshCw } from "lucide-react";
import { serviceById } from "../data/services.js";
import { inr, num } from "../utils/format.js";

const FILTERS = ["all", "pending", "processing", "completed", "partial", "cancelled"];

export default function Orders({ app }) {
  const list = app.orders.filter(o => app.ordersFilter === "all" || o.status === app.ordersFilter);
  const openDetail = o => {
    const s = serviceById(o.serviceId);
    const pct = o.qty ? Math.round(o.done / o.qty * 100) : 0;
    app.openSheet(
      <>
        <div className="oc-top">
          <span className="oc-id">Order #{o.id} · {o.date}</span>
          <span className={`status st-${o.status}`}>{o.status}</span>
        </div>
        <h2 style={{ marginTop: 12 }}>{s?.name}</h2>
        <p className="sub" style={{ wordBreak: "break-all" }}>{o.link}</p>
        <div className={`progress ${o.status === "completed" ? "done" : ""}`} style={{ marginTop: 16 }}>
          <i style={{ width: pct + "%" }} />
        </div>
        <div style={{ marginTop: 14 }}>
          <div className="summary-row"><span>Quantity</span><b>{num(o.qty)}</b></div>
          <div className="summary-row"><span>Delivered</span><b>{num(o.done)} ({pct}%)</b></div>
          <div className="summary-row"><span>Remaining</span><b>{num(o.qty - o.done)}</b></div>
          <div className="summary-row"><span>Start count</span><b>{num(o.start)}</b></div>
          <div className="summary-row"><span>Charge</span><b>{inr(o.charge)}</b></div>
          <div className="summary-row"><span>Refill guarantee</span><b>{s?.refill}</b></div>
        </div>
        <div className="sheet-actions">
          <button className="btn btn-glass" onClick={() => { app.closeSheet(); app.toast("Refill requested for order #" + o.id); }}>
            <RefreshCw size={17} /> Refill</button>
          <button className="btn btn-glass" style={{ color: "var(--red)" }} onClick={() => {
            if (o.status === "completed" || o.status === "cancelled") { app.toast("This order can no longer be cancelled"); return; }
            app.setOrders(list2 => list2.map(x => x.id === o.id ? { ...x, status: "cancelled" } : x));
            app.closeSheet(); app.toast("Order #" + o.id + " cancelled, refund to wallet");
          }}>Cancel order</button>
        </div>
        <button className="btn btn-accent btn-block" style={{ marginTop: 10 }} onClick={() => {
          app.setOrderDraft(d => ({ ...d, platform: s.platform, serviceId: s.id, qty: o.qty, link: o.link }));
          app.closeSheet(); app.go("order");
        }}>Order again</button>
      </>);
  };
  return (
    <>
      <div className="page-head">
        <h1>Your <span className="dim">orders.</span></h1>
        <p>Live progress on every order. Tap one for details.</p>
      </div>
      <div className="chips">
        {FILTERS.map(f => (
          <button key={f} className={`chip ${app.ordersFilter === f ? "on" : ""}`}
            style={{ textTransform: "capitalize" }} onClick={() => app.setOrdersFilter(f)}>{f}</button>
        ))}
      </div>
      {list.length ? (
        <div className="service-list orders-grid">
          {list.map(o => {
            const s = serviceById(o.serviceId);
            const pct = o.qty ? Math.round(o.done / o.qty * 100) : 0;
            return (
              <button key={o.id} className="order-card" onClick={() => openDetail(o)}>
                <div className="oc-top">
                  <span className="oc-id">#{o.id}</span><span className="oc-id">{o.date}</span>
                  <span className={`status st-${o.status}`}>{o.status}</span>
                </div>
                <div className="oc-name">{s?.name}</div>
                <div className="oc-link">{o.link}</div>
                <div className={`progress ${o.status === "completed" ? "done" : ""}`}><i style={{ width: pct + "%" }} /></div>
                <div className="oc-foot">
                  <span><b>{num(o.done)}</b> / {num(o.qty)} delivered</span><span>{inr(o.charge)}</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="empty">
          <h3>No {app.ordersFilter} orders</h3>
          <p>Orders you place will show up here with live progress.</p>
          <button className="btn btn-accent" style={{ marginTop: 16 }} onClick={() => app.go("order")}>Place an order</button>
        </div>
      )}
    </>
  );
}
