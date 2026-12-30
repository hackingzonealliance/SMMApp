import { useState } from "react";
import { Plus, Zap, LayoutGrid, Package, LifeBuoy, Search } from "lucide-react";
import PlatformIcon from "../components/PlatformIcon.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { platforms } from "../data/platforms.js";
import { services } from "../data/services.js";
import { panelStats } from "../data/mock.js";
import { inr, num } from "../utils/format.js";

export default function Home({ app }) {
  const [query, setQuery] = useState("");
  const popular = services.filter(s => s.popular).slice(0, 6);
  const firstName = app.user.name.split(" ")[0];
  return (
    <>
      <div className="hero">
        <div className="hello">Namaste, {firstName}</div>
        <h1>Grow every<br /><span className="dim">channel.</span></h1>
      </div>
      <div className="balance-card">
        <div className="label">Wallet balance</div>
        <div className="balance-amount">{inr(app.balance)}</div>
        <div className="balance-sub">{app.user.level} member · {num(app.user.orders)} orders completed</div>
        <div className="balance-actions">
          <button className="btn btn-primary" onClick={() => app.go("wallet")}><Plus size={18} /> Add funds</button>
          <button className="btn btn-glass" onClick={() => app.go("order")}>New order</button>
        </div>
      </div>
      <div className="quick">
        <button onClick={() => app.go("order")}><span className="qicon"><Zap size={20} /></span>New order</button>
        <button onClick={() => app.go("services")}><span className="qicon"><LayoutGrid size={20} /></span>Services</button>
        <button onClick={() => app.go("orders")}><span className="qicon"><Package size={20} /></span>My orders</button>
        <button onClick={() => app.go("support")}><span className="qicon"><LifeBuoy size={20} /></span>Support</button>
      </div>
      <form className="search" onSubmit={e => { e.preventDefault(); app.openServices({ query }); }}>
        <Search size={19} />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search services, try telegram members" autoComplete="off" />
        <button className="go" aria-label="Search"><Search size={19} /></button>
      </form>
      <div className="section-title"><h2>Platforms</h2><button onClick={() => app.openServices({})}>All services</button></div>
      <div className="platform-grid">
        {platforms.map(p => (
          <button key={p.id} className="platform-card" onClick={() => app.openServices({ platform: p.id })}>
            <span className="picon" style={{ background: p.color + "22", color: p.color }}>
              <PlatformIcon id={p.id} />
            </span>
            <h3>{p.name}</h3><p>{p.tagline}</p>
          </button>
        ))}
      </div>
      <div className="stats">
        <div className="stat"><b>{panelStats.ordersToday}</b><span>Orders today</span></div>
        <div className="stat"><b>{panelStats.users}</b><span>Happy users</span></div>
        <div className="stat"><b>{panelStats.services}</b><span>Services</span></div>
        <div className="stat"><b>{panelStats.avgStart}</b><span>Avg. start</span></div>
      </div>
      <div className="ticker" aria-hidden="true"><div className="ticker-track">
        {[0,1].map(k => <span key={k} style={{display:"contents"}}>
          <span><i className="dot" /><b>5,000</b> Telegram members delivered</span>
          <span><i className="dot" /><b>20,000</b> post views completed</span>
          <span><i className="dot" /><b>2,000</b> Instagram followers delivered</span>
          <span><i className="dot" /><b>1,000</b> WhatsApp channel followers</span>
          <span><i className="dot" /><b>50,000</b> TikTok views completed</span>
        </span>)}
      </div></div>
      <div className="section-title"><h2>Popular right now</h2><button onClick={() => app.openServices({})}>See all</button></div>
      <div className="service-list">
        {popular.map(s => <ServiceCard key={s.id} service={s} onOpen={app.openServiceSheet} />)}
      </div>
    </>
  );
}
