export const NBSP = "\u00a0";

export function money(value) {
  if (value == null) return "—";
  return `$${Number(value).toLocaleString("en-US")}`;
}

export function compact(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "—";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

export function initials(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function tint(hue, saturation = 52, light = 88) {
  return `hsl(${hue} ${saturation}% ${light}%)`;
}

export function tintStrong(hue, saturation = 45, light = 32) {
  return `hsl(${hue} ${saturation}% ${light}%)`;
}

export function timeAgo(iso) {
  if (!iso) return "just now";
  const then = new Date(iso).getTime();
  const diff = Date.now() - then;
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "short" });
}
