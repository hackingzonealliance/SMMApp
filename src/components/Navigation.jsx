import { useEffect, useRef } from "react";
import { Home, LayoutGrid, Plus, Package, User, Wallet, LifeBuoy } from "lucide-react";
import Logo from "./Logo.jsx";

export const NAV = [
  { id: "home", label: "Home", Icon: Home },
  { id: "services", label: "Services", Icon: LayoutGrid },
  { id: "order", label: "Order", Icon: Plus, center: true },
  { id: "orders", label: "Orders", Icon: Package },
  { id: "account", label: "Account", Icon: User }
];

export function BottomNav({ page, go }) {
  const navRef = useRef(null), pillRef = useRef(null);
  useEffect(() => {
    const move = () => {
      const nav = navRef.current, pill = pillRef.current;
      if (!nav || !pill) return;
      const active = nav.querySelector(".nav-item.on:not(.center)") || nav.querySelector(".nav-item.on");
      if (!active) return;
      const nr = nav.getBoundingClientRect(), r = active.getBoundingClientRect();
      pill.style.width = r.width + "px";
      pill.style.transform = `translateX(${r.left - nr.left - 7}px)`;
      pill.style.opacity = active.classList.contains("center") ? "0" : "1";
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [page]);
  return (
    <nav className="bottomnav" ref={navRef} aria-label="Main">
      <div className="nav-pill" ref={pillRef} />
      {NAV.map(({ id, label, Icon, center }) => center ? (
        <button key={id} className={`nav-item center ${page === id ? "on" : ""}`} onClick={() => go(id)}>
          <span className="center-btn"><Icon size={24} strokeWidth={2.4} /></span><span>{label}</span>
        </button>
      ) : (
        <button key={id} className={`nav-item ${page === id ? "on" : ""}`} onClick={() => go(id)}>
          <Icon size={21} strokeWidth={2} /><span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

export function Sidebar({ page, go }) {
  const items = [
    ...NAV.map(n => ({ ...n, label: n.center ? "New Order" : n.label })),
    { id: "wallet", label: "Wallet", Icon: Wallet },
    { id: "support", label: "Support", Icon: LifeBuoy }
  ];
  return (
    <aside className="sidebar">
      <Logo />
      {items.map(({ id, label, Icon }) => (
        <button key={id} className={`side-item ${page === id ? "on" : ""}`} onClick={() => go(id)}>
          <Icon size={20} strokeWidth={2} />{label}
        </button>
      ))}
      <button className="btn btn-accent btn-block side-cta" onClick={() => go("wallet")}>
        <Plus size={18} /> Add funds
      </button>
      <div className="side-foot">Grow every channel from one panel.<br />Telegram, Instagram, YouTube and more.</div>
    </aside>
  );
}
