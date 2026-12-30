// Telegram Mini App bridge. Safe on normal web: every call is guarded.
export const tg = typeof window !== "undefined" ? window.Telegram?.WebApp : null;

function applySafeAreas() {
  if (!tg) return;
  const safe = tg.safeAreaInset || {};
  const content = tg.contentSafeAreaInset || {};
  const mobile = tg.platform !== "tdesktop" && tg.platform !== "web" && tg.platform !== "weba";
  let top = Math.max(safe.top || 0, content.top || 0);
  let bottom = Math.max(safe.bottom || 0, content.bottom || 0);
  // Fullscreen: Telegram Close/menu row floats over the app. Older clients
  // report zero insets, so reserve status bar + Close row height.
  if (mobile && tg.isFullscreen && top < 50) top = 84;
  else if (mobile && tg.isFullscreen) top = Math.max(top - 10, 76);
  if (mobile && tg.isFullscreen && bottom < 8) bottom = 16;
  const root = document.documentElement.style;
  root.setProperty("--tg-safe-top", `${top}px`);
  root.setProperty("--tg-safe-bottom", `${bottom}px`);
  root.setProperty("--tg-safe-left", `${Math.max(safe.left || 0, content.left || 0)}px`);
  root.setProperty("--tg-safe-right", `${Math.max(safe.right || 0, content.right || 0)}px`);
}

export function initTelegram() {
  if (!tg) return null;
  try {
    tg.ready();
    tg.expand();
    applySafeAreas();
    ["safeAreaChanged", "contentSafeAreaChanged", "fullscreenChanged", "viewportChanged"].forEach((e) => {
      try { tg.onEvent?.(e, applySafeAreas); } catch { /* older clients */ }
    });
    if (tg.requestFullscreen && tg.platform !== "tdesktop" && tg.platform !== "web") {
      try { tg.requestFullscreen(); } catch { /* older clients */ }
      [50, 300, 800, 1600].forEach((ms) => setTimeout(applySafeAreas, ms));
    }
    tg.setHeaderColor?.("#f4f7fb");
    tg.setBackgroundColor?.("#f4f7fb");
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
