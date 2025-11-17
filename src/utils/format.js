export const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  })
    .format(n)
    .replace("RWF", "Fr");
