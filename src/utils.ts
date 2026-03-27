export function calculateDiscount(price: number, fullPrice: number): number {
  return Math.round(((fullPrice - price) / fullPrice) * 100);
}

export function formatTime(n: number): string {
  return String(n).padStart(2, "0");
}
