import { differenceInCalendarDays, format } from "date-fns";

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDisplayDate(value?: string | Date | null) {
  if (!value) {
    return "Date pending";
  }

  return format(new Date(value), "MMM d, yyyy");
}

export function calculateStayTotal(basePrice: number, checkInDate: string, checkOutDate: string) {
  const nights = differenceInCalendarDays(new Date(checkOutDate), new Date(checkInDate));
  return Math.max(nights, 1) * basePrice;
}

export function buildBookingQuery(params: Record<string, string | number>) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    query.set(key, String(value));
  });

  return query.toString();
}
