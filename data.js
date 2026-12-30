// Boostora mock data. Swap these arrays with API responses later;
// every screen reads from here, nothing is hard-coded in the UI.
window.BOOSTORA_DATA = {
  user: {
    name: "Guest User",
    username: "guest",
    photo: "",
    level: "Gold",
    levelProgress: 68,
    balance: 1240.50,
    spent: 8430,
    orders: 127,
    referralCode: "BOOST-GUEST",
    referralEarnings: 486,
    referrals: 23
  },
  platforms: [
    { id: "telegram",  name: "Telegram",  color: "#2ea6ff", tagline: "Members, views, reactions" },
    { id: "instagram", name: "Instagram", color: "#e1306c", tagline: "Followers, likes, reels" },
    { id: "youtube",   name: "YouTube",   color: "#ff3b30", tagline: "Subscribers, views, watch time" },
    { id: "tiktok",    name: "TikTok",    color: "#f5f7fa", tagline: "Followers, views, shares" },
    { id: "x",         name: "X",         color: "#f5f7fa", tagline: "Followers, likes, reposts" },
    { id: "facebook",  name: "Facebook",  color: "#1877f2", tagline: "Page likes, followers" },
    { id: "whatsapp",  name: "WhatsApp",  color: "#25d366", tagline: "Channel followers, reactions" },
    { id: "spotify",   name: "Spotify",   color: "#1db954", tagline: "Plays, followers, saves" }
  ],
  // rate = price per 1000 in INR
  services: [
    // Telegram
    { id: 101, platform: "telegram", cat: "Members", name: "Channel Members — Real & Active", rate: 149, min: 100, max: 50000, speed: "5K / day", refill: "30 days", quality: "Premium", popular: true, desc: "Real Telegram users join your public channel. Gradual delivery, low drop." },
    { id: 102, platform: "telegram", cat: "Members", name: "Channel Members — Fast Start", rate: 89, min: 100, max: 100000, speed: "20K / day", refill: "No refill", quality: "Standard", desc: "Quick member boost for new channels. Starts within minutes." },
    { id: 103, platform: "telegram", cat: "Members", name: "Group Members — Real Profiles", rate: 179, min: 50, max: 20000, speed: "3K / day", refill: "30 days", quality: "Premium", desc: "Members with profile photos and usernames for public groups." },
    { id: 104, platform: "telegram", cat: "Members", name: "Premium Members — TG Premium Users", rate: 449, min: 50, max: 5000, speed: "500 / day", refill: "60 days", quality: "Premium", popular: true, desc: "Members with active Telegram Premium. Helps channel boost level." },
    { id: 105, platform: "telegram", cat: "Views", name: "Post Views — Last 5 Posts", rate: 19, min: 100, max: 500000, speed: "100K / day", refill: "No refill", quality: "Standard", popular: true, desc: "Views spread across your latest 5 channel posts automatically." },
    { id: 106, platform: "telegram", cat: "Views", name: "Post Views — Single Post", rate: 24, min: 100, max: 1000000, speed: "200K / day", refill: "No refill", quality: "Standard", desc: "Views on one specific post link. Instant start." },
    { id: 107, platform: "telegram", cat: "Views", name: "Story Views — Channel Stories", rate: 39, min: 100, max: 50000, speed: "10K / day", refill: "No refill", quality: "Premium", desc: "Story views from real accounts while the story is live." },
    { id: 108, platform: "telegram", cat: "Reactions", name: "Reactions — Positive Mix", rate: 59, min: 50, max: 100000, speed: "20K / day", refill: "No refill", quality: "Standard", popular: true, desc: "Heart, fire and thumbs-up mix on your post." },
    { id: 109, platform: "telegram", cat: "Reactions", name: "Reactions — Premium Emoji", rate: 129, min: 50, max: 20000, speed: "5K / day", refill: "No refill", quality: "Premium", desc: "Custom premium emoji reactions from Premium accounts." },
    { id: 110, platform: "telegram", cat: "Comments", name: "Comments — Custom Text", rate: 899, min: 10, max: 1000, speed: "200 / day", refill: "No refill", quality: "Premium", desc: "You write the comments, real-looking profiles post them." },
    { id: 111, platform: "telegram", cat: "Comments", name: "Comments — Random Positive", rate: 549, min: 10, max: 2000, speed: "500 / day", refill: "No refill", quality: "Standard", desc: "Natural positive comments in English and Hindi mix." },
    { id: 112, platform: "telegram", cat: "Bot", name: "Bot Users — Start & Active", rate: 199, min: 100, max: 50000, speed: "5K / day", refill: "15 days", quality: "Premium", desc: "Users who start your bot and stay in the user base." },
    { id: 113, platform: "telegram", cat: "Engagement", name: "Poll Votes — Any Option", rate: 79, min: 50, max: 50000, speed: "10K / day", refill: "No refill", quality: "Standard", desc: "Votes on the poll option you choose." },
    { id: 114, platform: "telegram", cat: "Engagement", name: "Forwards / Shares — Post", rate: 69, min: 50, max: 50000, speed: "10K / day", refill: "No refill", quality: "Standard", desc: "Your post forwarded to saved messages and chats." },
    { id: 115, platform: "telegram", cat: "Live", name: "Live Stream Viewers — 30 min", rate: 349, min: 50, max: 5000, speed: "Instant", refill: "No refill", quality: "Premium", desc: "Viewers stay in your channel live stream for 30 minutes." },
    { id: 116, platform: "telegram", cat: "Live", name: "Live Stream Viewers — 2 hours", rate: 899, min: 50, max: 3000, speed: "Instant", refill: "No refill", quality: "Premium", desc: "Long session viewers for voice chats and live streams." },
    // Instagram
    { id: 201, platform: "instagram", cat: "Followers", name: "Followers — Real Indian", rate: 249, min: 100, max: 50000, speed: "5K / day", refill: "30 days", quality: "Premium", popular: true, desc: "Indian profiles with posts and stories." },
    { id: 202, platform: "instagram", cat: "Followers", name: "Followers — Worldwide Fast", rate: 119, min: 100, max: 200000, speed: "20K / day", refill: "15 days", quality: "Standard", desc: "Fast worldwide followers, instant start." },
    { id: 203, platform: "instagram", cat: "Likes", name: "Likes — Posts & Reels", rate: 49, min: 50, max: 100000, speed: "20K / day", refill: "No refill", quality: "Standard", popular: true, desc: "Likes delivered gradually to look natural." },
    { id: 204, platform: "instagram", cat: "Views", name: "Reel Views — Viral Push", rate: 29, min: 500, max: 1000000, speed: "500K / day", refill: "No refill", quality: "Standard", desc: "High-speed reel views with watch time." },
    { id: 205, platform: "instagram", cat: "Comments", name: "Comments — Custom", rate: 1199, min: 10, max: 500, speed: "100 / day", refill: "No refill", quality: "Premium", desc: "Your text, posted by real-looking profiles." },
    { id: 206, platform: "instagram", cat: "Engagement", name: "Story Views + Poll Votes", rate: 89, min: 100, max: 50000, speed: "10K / day", refill: "No refill", quality: "Premium", desc: "Story views with poll and slider interaction." },
    // YouTube
    { id: 301, platform: "youtube", cat: "Subscribers", name: "Subscribers — Real & Safe", rate: 899, min: 100, max: 20000, speed: "500 / day", refill: "60 days", quality: "Premium", popular: true, desc: "Slow, safe subscriber growth that sticks." },
    { id: 302, platform: "youtube", cat: "Views", name: "Views — High Retention", rate: 349, min: 500, max: 100000, speed: "5K / day", refill: "No refill", quality: "Premium", desc: "Views with strong average watch duration." },
    { id: 303, platform: "youtube", cat: "Views", name: "Shorts Views — Fast", rate: 99, min: 1000, max: 500000, speed: "100K / day", refill: "No refill", quality: "Standard", desc: "Shorts views that start within the hour." },
    { id: 304, platform: "youtube", cat: "Watch Time", name: "Watch Time — 4000 Hours Pack", rate: 4999, min: 1, max: 10, speed: "7 days", refill: "No refill", quality: "Premium", desc: "Monetisation watch hours on long videos. Price per pack." },
    { id: 305, platform: "youtube", cat: "Likes", name: "Likes + Comments Combo", rate: 449, min: 100, max: 10000, speed: "2K / day", refill: "No refill", quality: "Standard", desc: "Likes with a few natural comments mixed in." },
    { id: 306, platform: "youtube", cat: "Live", name: "Live Stream Viewers — 1 hour", rate: 1299, min: 50, max: 2000, speed: "Instant", refill: "No refill", quality: "Premium", desc: "Concurrent viewers for your live stream." },
    // TikTok
    { id: 401, platform: "tiktok", cat: "Followers", name: "Followers — Real", rate: 299, min: 100, max: 50000, speed: "5K / day", refill: "30 days", quality: "Premium", desc: "Profiles with videos and activity." },
    { id: 402, platform: "tiktok", cat: "Views", name: "Video Views — Fast", rate: 19, min: 1000, max: 1000000, speed: "1M / day", refill: "No refill", quality: "Standard", popular: true, desc: "Instant views for new uploads." },
    { id: 403, platform: "tiktok", cat: "Likes", name: "Likes + Shares", rate: 69, min: 100, max: 100000, speed: "20K / day", refill: "No refill", quality: "Standard", desc: "Likes and shares delivered together." },
    { id: 404, platform: "tiktok", cat: "Live", name: "Live Viewers — 30 min", rate: 599, min: 50, max: 3000, speed: "Instant", refill: "No refill", quality: "Premium", desc: "Stay-in live viewers with comments." },
    // X
    { id: 501, platform: "x", cat: "Followers", name: "Followers — Real Profiles", rate: 549, min: 100, max: 20000, speed: "2K / day", refill: "30 days", quality: "Premium", desc: "Profiles with posts, photos and history." },
    { id: 502, platform: "x", cat: "Engagement", name: "Likes + Reposts", rate: 199, min: 50, max: 50000, speed: "10K / day", refill: "No refill", quality: "Standard", desc: "Engagement push for important posts." },
    { id: 503, platform: "x", cat: "Views", name: "Post Views / Impressions", rate: 39, min: 1000, max: 1000000, speed: "500K / day", refill: "No refill", quality: "Standard", desc: "Impressions that help reach the For You feed." },
    // Facebook
    { id: 601, platform: "facebook", cat: "Followers", name: "Page Followers — Indian", rate: 349, min: 100, max: 50000, speed: "3K / day", refill: "30 days", quality: "Premium", desc: "Indian page followers with real profiles." },
    { id: 602, platform: "facebook", cat: "Likes", name: "Post Likes + Reactions", rate: 79, min: 100, max: 100000, speed: "20K / day", refill: "No refill", quality: "Standard", desc: "Reaction mix on page posts." },
    { id: 603, platform: "facebook", cat: "Views", name: "Reel / Video Views", rate: 49, min: 1000, max: 500000, speed: "200K / day", refill: "No refill", quality: "Standard", desc: "Video views with minutes watched." },
    // WhatsApp
    { id: 701, platform: "whatsapp", cat: "Followers", name: "Channel Followers", rate: 399, min: 100, max: 20000, speed: "2K / day", refill: "30 days", quality: "Premium", popular: true, desc: "Followers for your WhatsApp channel." },
    { id: 702, platform: "whatsapp", cat: "Reactions", name: "Channel Post Reactions", rate: 149, min: 50, max: 20000, speed: "5K / day", refill: "No refill", quality: "Standard", desc: "Emoji reactions on channel updates." },
    // Spotify
    { id: 801, platform: "spotify", cat: "Plays", name: "Track Plays — Safe Stream", rate: 449, min: 1000, max: 100000, speed: "5K / day", refill: "No refill", quality: "Premium", desc: "Royalty-safe style streams from real listeners." },
    { id: 802, platform: "spotify", cat: "Followers", name: "Artist Followers", rate: 599, min: 100, max: 20000, speed: "1K / day", refill: "30 days", quality: "Premium", desc: "Monthly listener friendly followers." },
    { id: 803, platform: "spotify", cat: "Saves", name: "Saves + Playlist Adds", rate: 699, min: 100, max: 10000, speed: "1K / day", refill: "No refill", quality: "Premium", desc: "Saves and playlist adds for algorithm signals." }
  ],
  orders: [
    { id: 88412, serviceId: 101, link: "t.me/mychannel", qty: 5000, done: 3420, charge: 745, status: "processing", date: "Today, 11:42 AM", start: 12840 },
    { id: 88397, serviceId: 105, link: "t.me/mychannel", qty: 20000, done: 20000, charge: 380, status: "completed", date: "Yesterday, 9:15 PM", start: 0 },
    { id: 88371, serviceId: 201, link: "instagram.com/myhandle", qty: 2000, done: 2000, charge: 498, status: "completed", date: "Yesterday, 4:03 PM", start: 3120 },
    { id: 88355, serviceId: 108, link: "t.me/mychannel/482", qty: 1000, done: 640, charge: 59, status: "partial", date: "28 Dec, 8:20 PM", start: 12 },
    { id: 88340, serviceId: 301, link: "youtube.com/@mychannel", qty: 1000, done: 0, charge: 899, status: "pending", date: "28 Dec, 1:11 PM", start: 8420 },
    { id: 88312, serviceId: 402, link: "tiktok.com/@myhandle/video/123", qty: 50000, done: 50000, charge: 950, status: "completed", date: "27 Dec, 10:44 AM", start: 1200 },
    { id: 88298, serviceId: 102, link: "t.me/otherchannel", qty: 10000, done: 0, charge: 890, status: "cancelled", date: "26 Dec, 6:31 PM", start: 540 },
    { id: 88277, serviceId: 701, link: "whatsapp.com/channel/abc", qty: 1000, done: 1000, charge: 399, status: "completed", date: "25 Dec, 2:02 PM", start: 210 }
  ],
  transactions: [
    { id: "TXN90412", type: "credit", label: "Added via UPI", amount: 1000, date: "Today, 10:18 AM", status: "Success" },
    { id: "TXN90388", type: "debit", label: "Order #88412", amount: -745, date: "Today, 11:42 AM", status: "Success" },
    { id: "TXN90351", type: "credit", label: "Referral bonus", amount: 120, date: "Yesterday, 7:40 PM", status: "Success" },
    { id: "TXN90320", type: "credit", label: "Added via Telegram Stars", amount: 500, date: "28 Dec, 9:12 AM", status: "Success" },
    { id: "TXN90296", type: "debit", label: "Order #88371", amount: -498, date: "Yesterday, 4:03 PM", status: "Success" },
    { id: "TXN90270", type: "refund", label: "Partial refund #88355", amount: 21.24, date: "28 Dec, 11:58 PM", status: "Success" }
  ],
  tickets: [
    { id: 1042, subject: "Order #88355 delivered partial", status: "Answered", date: "28 Dec", messages: 3 },
    { id: 1031, subject: "Refill request for channel members", status: "Open", date: "26 Dec", messages: 1 },
    { id: 1018, subject: "UPI payment not credited", status: "Closed", date: "21 Dec", messages: 5 }
  ],
  faqs: [
    { q: "How fast do orders start?", a: "Most Telegram and Instagram services start within 5 to 30 minutes. Premium services may take up to a few hours because delivery is gradual and natural." },
    { q: "Is my account safe?", a: "We never ask for your password. Services only need a public link or username, so keep your account or channel public while the order runs." },
    { q: "What is refill guarantee?", a: "If numbers drop inside the refill period shown on the service, tap Refill on the order and we top it up free of cost." },
    { q: "What if my order is partial or cancelled?", a: "The undelivered amount returns to your Boostora balance automatically. You can reuse it on any service." },
    { q: "Which payment methods work?", a: "UPI, cards, USDT, TON and Telegram Stars. Balance is added instantly after payment confirmation." },
    { q: "Can I order for someone else?", a: "Yes. Just paste their public link. The order runs the same way and stays in your order history." }
  ],
  stats: { ordersToday: "18,240", users: "96K+", services: "40+", avgStart: "12 min" }
};
