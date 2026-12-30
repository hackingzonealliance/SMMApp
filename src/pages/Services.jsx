import { Search } from "lucide-react";
import ServiceCard from "../components/ServiceCard.jsx";
import { platforms, platformById } from "../data/platforms.js";
import { services } from "../data/services.js";

export default function Services({ app }) {
  const { platform, cat, query } = app.svcFilter;
  const set = patch => app.setSvcFilter(f => ({ ...f, ...patch }));
  const cats = ["all", ...new Set(services
    .filter(s => platform === "all" || s.platform === platform).map(s => s.cat))];
  const list = services.filter(s =>
    (platform === "all" || s.platform === platform) &&
    (cat === "all" || s.cat === cat) &&
    (!query || (s.name + " " + platformById(s.platform).name + " " + s.cat)
      .toLowerCase().includes(query.toLowerCase())));
  return (
    <>
      <div className="page-head">
        <h1>Services <span className="dim">that grow you.</span></h1>
        <p>{services.length} services across {platforms.length} platforms. Rates are per 1000.</p>
      </div>
      <form className="search" style={{ marginTop: 0 }} onSubmit={e => e.preventDefault()}>
        <Search size={19} />
        <input value={query} onChange={e => set({ query: e.target.value })}
          placeholder="Search members, views, followers" autoComplete="off" />
        <button className="go" aria-label="Search"><Search size={19} /></button>
      </form>
      <div className="chips" style={{ marginTop: 14 }}>
        <button className={`chip ${platform === "all" ? "on" : ""}`} onClick={() => set({ platform: "all", cat: "all" })}>All platforms</button>
        {platforms.map(p => (
          <button key={p.id} className={`chip ${platform === p.id ? "on" : ""}`}
            onClick={() => set({ platform: p.id, cat: "all" })}>
            <span className="cdot" style={{ background: p.color }} />{p.name}
          </button>
        ))}
      </div>
      <div className="chips">
        {cats.map(c => (
          <button key={c} className={`chip ${cat === c ? "on" : ""}`} onClick={() => set({ cat: c })}>
            {c === "all" ? "All categories" : c}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="service-list">
          {list.map(s => <ServiceCard key={s.id} service={s} onOpen={app.openServiceSheet} />)}
        </div>
      ) : (
        <div className="empty"><h3>No service found</h3><p>Try another word, like members or views.</p></div>
      )}
    </>
  );
}
