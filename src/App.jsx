import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import TopBar from "./components/TopBar.jsx";
import { BottomNav, Sidebar } from "./components/Navigation.jsx";
import Sheet from "./components/Sheet.jsx";
import PlatformIcon from "./components/PlatformIcon.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import NewOrder from "./pages/NewOrder.jsx";
import Orders from "./pages/Orders.jsx";
import Wallet from "./pages/Wallet.jsx";
import Account from "./pages/Account.jsx";
import Support from "./pages/Support.jsx";
import { mockUser, mockOrders, mockTransactions, mockTickets } from "./data/mock.js";
import { platformById } from "./data/platforms.js";
import { initTelegram, tg, hapticSuccess } from "./utils/telegram.js";
import { useKeyboardOpen } from "./hooks/useKeyboardOpen.js";
import { inr, num } from "./utils/format.js";

const PAGES = { home: Home, services: Services, order: NewOrder, orders: Orders,
  wallet: Wallet, account: Account, support: Support };

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(mockUser);
  const [balance, setBalance] = useState(mockUser.balance);
  const [orders, setOrders] = useState(mockOrders);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [tickets, setTickets] = useState(mockTickets);
  const [ordersFilter, setOrdersFilter] = useState("all");
  const [svcFilter, setSvcFilter] = useState({ platform: "all", cat: "all", query: "" });
  const [orderDraft, setOrderDraft] = useState({
    platform: "telegram", serviceId: 101, qty: 1000, link: "",
    drip: false, runs: 5, interval: 60, refill: true
  });
  const [sheet, setSheet] = useState(null);
  const [splash, setSplash] = useState(true);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef(null);
  const orderSeq = useRef(88413);
  useKeyboardOpen();

  useEffect(() => { const t = setTimeout(() => setSplash(false), 650); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const tgUser = initTelegram();
    if (tgUser) {
      setUser(u => ({
        ...u,
        name: [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") || u.name,
        username: tgUser.username || u.username,
        photo: tgUser.photo_url || "",
        referralCode: "BOOST-" + (tgUser.username || tgUser.id || "USER").toString().toUpperCase()
      }));
    }
  }, []);

  const go = useCallback(p => {
    setPage(p);
    window.scrollTo({ top: 0 });
    if (tg?.BackButton) { p === "home" ? tg.BackButton.hide() : tg.BackButton.show(); }
  }, []);
  useEffect(() => {
    if (tg?.BackButton) tg.BackButton.onClick(() => go("home"));
  }, [go]);

  const toast = useCallback(msg => {
    setToastMsg(msg);
    hapticSuccess();
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2600);
  }, []);
  const openSheet = useCallback(content => {
    setSheet(content);
    document.body.style.overflow = "hidden";
  }, []);
  const closeSheet = useCallback(() => {
    setSheet(null);
    document.body.style.overflow = "";
  }, []);

  const app = useMemo(() => ({
    go, user, balance, setBalance, orders, setOrders, transactions, setTransactions,
    tickets, setTickets, ordersFilter, setOrdersFilter, svcFilter, setSvcFilter,
    orderDraft, setOrderDraft, toast, openSheet, closeSheet,
    nextOrderId: () => orderSeq.current++,
    openServices: ({ platform = "all", query = "" }) => {
      setSvcFilter({ platform, cat: "all", query });
      go("services");
    },
    openServiceSheet: s => {
      const p = platformById(s.platform);
      openSheet(
        <>
          <div className="sc-top" style={{ marginBottom: 14 }}>
            <span className="sc-icon" style={{ background: p.color + "22", color: p.color, width: 52, height: 52, borderRadius: 16 }}>
              <PlatformIcon id={s.platform} size={27} />
            </span>
            <div className="sc-main"><div className="sc-cat">{p.name} · {s.cat} · ID {s.id}</div></div>
            <div className="sc-rate"><b>{inr(s.rate)}</b><span>per 1000</span></div>
          </div>
          <h2>{s.name}</h2>
          <p className="sub">{s.desc}</p>
          <div style={{ marginTop: 16 }}>
            <div className="summary-row"><span>Minimum order</span><b>{num(s.min)}</b></div>
            <div className="summary-row"><span>Maximum order</span><b>{num(s.max)}</b></div>
            <div className="summary-row"><span>Speed</span><b>{s.speed}</b></div>
            <div className="summary-row"><span>Refill guarantee</span><b>{s.refill}</b></div>
            <div className="summary-row"><span>Quality</span><b>{s.quality}</b></div>
            <div className="summary-row"><span>Start time</span><b>5 to 30 minutes</b></div>
          </div>
          <div className="sheet-actions">
            <button className="btn btn-glass" onClick={closeSheet}>Close</button>
            <button className="btn btn-accent" onClick={() => {
              setOrderDraft(d => ({ ...d, platform: s.platform, serviceId: s.id, qty: Math.max(s.min, 1000), link: "" }));
              closeSheet(); go("order");
            }}>Order this service</button>
          </div>
        </>);
    }
  }), [go, user, balance, orders, transactions, tickets, ordersFilter, svcFilter,
       orderDraft, toast, openSheet, closeSheet]);

  const Page = PAGES[page];
  return (
    <>
      <div className={`splash ${splash ? "" : "hide"}`} aria-hidden="true">
        <div className="splash-inner">
          <span className="logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/></svg></span>
          <h1>Boostora</h1><p>Grow every channel</p>
        </div>
      </div>
      <div className="bg" aria-hidden="true"><div className="bg-glow" /><div className="bg-grain" /></div>
      <div className="shell">
        <Sidebar page={page} go={go} />
        <main className="main">
          <TopBar balance={balance} user={user} go={go} />
          <div className="pages">
            <section className="page active" key={page}><Page app={app} /></section>
          </div>
        </main>
      </div>
      <BottomNav page={page} go={go} />
      <Sheet content={sheet} onClose={closeSheet} />
      <div className={`toast ${toastMsg ? "show" : ""}`}>{toastMsg}</div>
    </>
  );
}
