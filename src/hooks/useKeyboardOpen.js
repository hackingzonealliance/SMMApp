import { useEffect } from "react";

// Hides the floating bottom nav while the keyboard is open.
export function useKeyboardOpen() {
  useEffect(() => {
    const onIn = e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) document.body.classList.add("kb-open"); };
    const onOut = () => setTimeout(() => document.body.classList.remove("kb-open"), 60);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => { document.removeEventListener("focusin", onIn); document.removeEventListener("focusout", onOut); };
  }, []);
}
