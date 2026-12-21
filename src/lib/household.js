export const SHOPPING_CATEGORIES = [
  { key: "groceries", label: "Groceries & Dairy", short: "Groceries" },
  { key: "household", label: "Household & Laundry", short: "Household" },
  { key: "pharmacy", label: "Pharmacy & Personal", short: "Pharmacy" },
  { key: "other", label: "Other", short: "Other" },
];

export const TASK_CATEGORIES = [
  { key: "home_care", label: "Home Care", tone: "sage" },
  { key: "pet_care", label: "Pet Care", tone: "clay" },
  { key: "deep_clean", label: "Deep Clean", tone: "plum" },
  { key: "errand", label: "Errand / Drop-off", tone: "terracotta" },
  { key: "ride", label: "Ride / Event", tone: "slate" },
];

export const FREQUENCIES = [
  { key: "one_time", label: "One-time" },
  { key: "daily", label: "Daily" },
  { key: "weekly", label: "Weekly" },
  { key: "biweekly", label: "Bi-weekly" },
  { key: "monthly", label: "Monthly" },
];

export const MEMBER_COLORS = ["sage", "terracotta", "clay", "slate", "plum", "sand"];

const DAY = 86400000;

export function categoryLabel(key) {
  return SHOPPING_CATEGORIES.find((c) => c.key === key)?.label ?? "Other";
}

export function taskCategory(key) {
  return TASK_CATEGORIES.find((c) => c.key === key) ?? TASK_CATEGORIES[0];
}

export function frequencyLabel(key) {
  return FREQUENCIES.find((f) => f.key === key)?.label ?? "One-time";
}

export function startOfDay(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function dueLabel(value) {
  if (!value) return null;
  const target = startOfDay(new Date(value));
  const diff = Math.round((target - startOfDay()) / DAY);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  if (diff < 0) return `${Math.abs(diff)} days late`;
  if (diff < 7) return new Date(value).toLocaleDateString("en-US", { weekday: "long" });
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function isDueNow(value) {
  if (!value) return false;
  return startOfDay(new Date(value)) <= startOfDay();
}

export function lastCompletedLabel(value) {
  if (!value) return null;
  const diff = Math.round((startOfDay() - startOfDay(new Date(value))) / DAY);
  if (diff <= 0) return "Completed today";
  if (diff === 1) return "Last completed yesterday";
  return `Last completed ${diff} days ago`;
}

export function nextDueDate(frequency, from = new Date()) {
  const days = { daily: 1, weekly: 7, biweekly: 14, monthly: 30 }[frequency];
  if (!days) return null;
  const next = new Date(from);
  next.setDate(next.getDate() + days);
  next.setHours(9, 0, 0, 0);
  return next.toISOString();
}

export function toDateInput(value) {
  if (!value) return "";
  const d = new Date(value);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function fromDateInput(value) {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d, 9, 0, 0, 0).toISOString();
}

export function guessShoppingCategory(name = "") {
  const text = name.toLowerCase();
  if (
    /(milk|egg|bread|yogurt|cheese|butter|coffee|tea|fruit|veg|avocado|banana|rice|pasta|oil|flour|sugar|salt|bean|chicken|salmon|juice|oat|snack|hummus|apple)/.test(
      text
    )
  )
    return "groceries";
  if (
    /(detergent|laundry|soap|paper|towel|tissue|dish|clean|bleach|sponge|trash|foil|wrap|batter|light ?bulb|bag)/.test(
      text
    )
  )
    return "household";
  if (
    /(tooth|shampoo|conditioner|lotion|vitamin|medicine|ibuprofen|band|razor|deodorant|sunscreen|floss|pharm|prescription)/.test(
      text
    )
  )
    return "pharmacy";
  return "other";
}

export function guessTaskCategory(name = "") {
  const text = name.toLowerCase();
  if (/(fish|tank|pet|dog|cat|litter|vet|bird|hamster)/.test(text)) return "pet_care";
  if (/(drive|ride|pick ?up|event|school|airport|party|concert)/.test(text)) return "ride";
  if (/(drop ?off|drop|return|mail|package|keys|pick up)/.test(text)) return "errand";
  if (/(steam|deep|shampoo|carpet|window|garage|closet|fridge|oven)/.test(text)) return "deep_clean";
  return "home_care";
}
