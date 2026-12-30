// UI-only mock service layer. Every function mirrors the future real API,
// so swapping fetch() in later does not touch pages or components.
import { platforms } from "../data/platforms.js";
import { services } from "../data/services.js";
import { mockUser, mockOrders, mockTransactions, mockTickets, faqs, panelStats } from "../data/mock.js";

const delay = (data, ms = 120) => new Promise(r => setTimeout(() => r(structuredClone(data)), ms));

export const api = {
  getUser: () => delay(mockUser),
  getPlatforms: () => delay(platforms),
  getServices: () => delay(services),
  getOrders: () => delay(mockOrders),
  getTransactions: () => delay(mockTransactions),
  getTickets: () => delay(mockTickets),
  getFaqs: () => delay(faqs),
  getStats: () => delay(panelStats),
  // Simulated order placement. Real API will POST /orders here.
  placeOrder: order => delay({ ...order, status: "pending", done: 0, date: "Just now" }, 700),
  addFunds: (amount, method) => delay({ amount, method, status: "Success" }, 500),
  createTicket: ticket => delay({ ...ticket, status: "Open", date: "Just now", messages: 1 }, 400)
};
