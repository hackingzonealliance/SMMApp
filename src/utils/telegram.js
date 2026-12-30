// Telegram Mini App bridge. Safe on normal web: every call is guarded.
export const tg = typeof window !== "undefined" ? window.Telegram?.WebApp : null;

export function initTelegram() {
  if (!tg) return null;
  try {
    tg.ready();
    tg.expand();
    if (tg.requestFullscreen && tg.platform !== "tdesktop" && tg.platform !== "web") {
      try { tg.requestFullscreen(); } catch { /* older clients */ }
    }
    tg.setHeaderColor?.("#04101f");
    tg.setBackgroundColor?.("#04101f");
  } catch { /* web fallback */ }
  return tg.initDataUnsafe?.user || null;
}

export function hapticSuccess() {
  try { tg?.HapticFeedback?.notificationOccurred("success"); } catch { /* noop */ }
}

export function shareReferral(link) {
  const text = "Grow your Telegram channel, Instagram and YouTube from one panel. Join Boostora with my link and start in minutes:";
  if (tg?.openTelegramLink) {
    tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`);
    return true;
  }
  if (navigator.share) { navigator.share({ title: "Boostora", text, url: link }).catch(() => {}); return true; }
  return false;
}
