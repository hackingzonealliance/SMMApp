export const inr = n =>
  "₹" + Number(n).toLocaleString("en-IN", {
    minimumFractionDigits: n % 1 ? 2 : 0,
    maximumFractionDigits: 2
  });
export const num = n => Number(n).toLocaleString("en-IN");
