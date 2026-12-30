import { Zap, ShieldCheck } from "lucide-react";
import PlatformIcon from "./PlatformIcon.jsx";
import { platformById } from "../data/platforms.js";
import { inr, num } from "../utils/format.js";

export default function ServiceCard({ service: s, onOpen }) {
  const p = platformById(s.platform);
  return (
    <button className="service-card" onClick={() => onOpen(s)}>
      <div className="sc-top">
        <span className="sc-icon" style={{ background: p.color + "22", color: p.color }}>
          <PlatformIcon id={s.platform} size={22} />
        </span>
        <div className="sc-main">
          <div className="sc-name">{s.name}</div>
          <div className="sc-cat">{p.name} · {s.cat}</div>
        </div>
        <div className="sc-rate"><b>{inr(s.rate)}</b><span>per 1000</span></div>
      </div>
      <div className="sc-meta">
        {s.popular && <span className="tag hot">Popular</span>}
        {s.quality === "Premium" && <span className="tag premium">Premium quality</span>}
        <span className="tag">Min {num(s.min)}</span>
        <span className="tag"><Zap size={12} /> {s.speed}</span>
        <span className="tag"><ShieldCheck size={12} /> Refill {s.refill}</span>
      </div>
    </button>
  );
}
