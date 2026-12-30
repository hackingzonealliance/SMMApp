import { Plus } from "lucide-react";
import Logo from "./Logo.jsx";
import Avatar from "./Avatar.jsx";
import { inr } from "../utils/format.js";

export default function TopBar({ balance, user, go }) {
  return (
    <header className="topbar">
      <Logo />
      <div className="spacer" />
      <button className="balance-pill" onClick={() => go("wallet")}>
        {inr(balance)}<span className="plus"><Plus size={13} strokeWidth={3} /></span>
      </button>
      <button onClick={() => go("account")} aria-label="Account"><Avatar user={user} /></button>
    </header>
  );
}
