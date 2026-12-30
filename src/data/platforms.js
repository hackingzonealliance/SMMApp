export const platforms = [
  {
    "id": "telegram",
    "name": "Telegram",
    "color": "#2ea6ff",
    "tagline": "Members, views, reactions"
  },
  {
    "id": "instagram",
    "name": "Instagram",
    "color": "#e1306c",
    "tagline": "Followers, likes, reels"
  },
  {
    "id": "youtube",
    "name": "YouTube",
    "color": "#ff3b30",
    "tagline": "Subscribers, views, watch time"
  },
  {
    "id": "tiktok",
    "name": "TikTok",
    "color": "#111827",
    "tagline": "Followers, views, shares"
  },
  {
    "id": "x",
    "name": "X",
    "color": "#111827",
    "tagline": "Followers, likes, reposts"
  },
  {
    "id": "facebook",
    "name": "Facebook",
    "color": "#1877f2",
    "tagline": "Page likes, followers"
  },
  {
    "id": "whatsapp",
    "name": "WhatsApp",
    "color": "#25d366",
    "tagline": "Channel followers, reactions"
  },
  {
    "id": "spotify",
    "name": "Spotify",
    "color": "#1db954",
    "tagline": "Plays, followers, saves"
  }
];

export const platformById = id => platforms.find(p => p.id === id);
