export const mockUser = {
  "name": "Guest User",
  "username": "guest",
  "photo": "",
  "level": "Gold",
  "levelProgress": 68,
  "balance": 1240.5,
  "spent": 8430,
  "orders": 127,
  "referralCode": "BOOST-GUEST",
  "referralEarnings": 486,
  "referrals": 23
};

export const mockOrders = [
  {
    "id": 88412,
    "serviceId": 101,
    "link": "t.me/mychannel",
    "qty": 5000,
    "done": 3420,
    "charge": 745,
    "status": "processing",
    "date": "Today, 11:42 AM",
    "start": 12840
  },
  {
    "id": 88397,
    "serviceId": 105,
    "link": "t.me/mychannel",
    "qty": 20000,
    "done": 20000,
    "charge": 380,
    "status": "completed",
    "date": "Yesterday, 9:15 PM",
    "start": 0
  },
  {
    "id": 88371,
    "serviceId": 201,
    "link": "instagram.com/myhandle",
    "qty": 2000,
    "done": 2000,
    "charge": 498,
    "status": "completed",
    "date": "Yesterday, 4:03 PM",
    "start": 3120
  },
  {
    "id": 88355,
    "serviceId": 108,
    "link": "t.me/mychannel/482",
    "qty": 1000,
    "done": 640,
    "charge": 59,
    "status": "partial",
    "date": "28 Dec, 8:20 PM",
    "start": 12
  },
  {
    "id": 88340,
    "serviceId": 301,
    "link": "youtube.com/@mychannel",
    "qty": 1000,
    "done": 0,
    "charge": 899,
    "status": "pending",
    "date": "28 Dec, 1:11 PM",
    "start": 8420
  },
  {
    "id": 88312,
    "serviceId": 402,
    "link": "tiktok.com/@myhandle/video/123",
    "qty": 50000,
    "done": 50000,
    "charge": 950,
    "status": "completed",
    "date": "27 Dec, 10:44 AM",
    "start": 1200
  },
  {
    "id": 88298,
    "serviceId": 102,
    "link": "t.me/otherchannel",
    "qty": 10000,
    "done": 0,
    "charge": 890,
    "status": "cancelled",
    "date": "26 Dec, 6:31 PM",
    "start": 540
  },
  {
    "id": 88277,
    "serviceId": 701,
    "link": "whatsapp.com/channel/abc",
    "qty": 1000,
    "done": 1000,
    "charge": 399,
    "status": "completed",
    "date": "25 Dec, 2:02 PM",
    "start": 210
  }
];

export const mockTransactions = [
  {
    "id": "TXN90412",
    "type": "credit",
    "label": "Added via UPI",
    "amount": 1000,
    "date": "Today, 10:18 AM",
    "status": "Success"
  },
  {
    "id": "TXN90388",
    "type": "debit",
    "label": "Order #88412",
    "amount": -745,
    "date": "Today, 11:42 AM",
    "status": "Success"
  },
  {
    "id": "TXN90351",
    "type": "credit",
    "label": "Referral bonus",
    "amount": 120,
    "date": "Yesterday, 7:40 PM",
    "status": "Success"
  },
  {
    "id": "TXN90320",
    "type": "credit",
    "label": "Added via Telegram Stars",
    "amount": 500,
    "date": "28 Dec, 9:12 AM",
    "status": "Success"
  },
  {
    "id": "TXN90296",
    "type": "debit",
    "label": "Order #88371",
    "amount": -498,
    "date": "Yesterday, 4:03 PM",
    "status": "Success"
  },
  {
    "id": "TXN90270",
    "type": "refund",
    "label": "Partial refund #88355",
    "amount": 21.24,
    "date": "28 Dec, 11:58 PM",
    "status": "Success"
  }
];

export const mockTickets = [
  {
    "id": 1042,
    "subject": "Order #88355 delivered partial",
    "status": "Answered",
    "date": "28 Dec",
    "messages": 3
  },
  {
    "id": 1031,
    "subject": "Refill request for channel members",
    "status": "Open",
    "date": "26 Dec",
    "messages": 1
  },
  {
    "id": 1018,
    "subject": "UPI payment not credited",
    "status": "Closed",
    "date": "21 Dec",
    "messages": 5
  }
];

export const faqs = [
  {
    "q": "How fast do orders start?",
    "a": "Most Telegram and Instagram services start within 5 to 30 minutes. Premium services may take up to a few hours because delivery is gradual and natural."
  },
  {
    "q": "Is my account safe?",
    "a": "We never ask for your password. Services only need a public link or username, so keep your account or channel public while the order runs."
  },
  {
    "q": "What is refill guarantee?",
    "a": "If numbers drop inside the refill period shown on the service, tap Refill on the order and we top it up free of cost."
  },
  {
    "q": "What if my order is partial or cancelled?",
    "a": "The undelivered amount returns to your Boostora balance automatically. You can reuse it on any service."
  },
  {
    "q": "Which payment methods work?",
    "a": "UPI, cards, USDT, TON and Telegram Stars. Balance is added instantly after payment confirmation."
  },
  {
    "q": "Can I order for someone else?",
    "a": "Yes. Just paste their public link. The order runs the same way and stays in your order history."
  }
];

export const panelStats = {
  "ordersToday": "18,240",
  "users": "96K+",
  "services": "40+",
  "avgStart": "12 min"
};

