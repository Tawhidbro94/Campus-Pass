import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/** Accepts name@ac.bd and name@sub.ac.bd (e.g. student@iiuc.ac.bd). */
export function isInstitutionalEmail(email = "") {
  return /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i.test(email.trim());
}

export function formatDate(ts) {
  const d = ts?.toDate ? ts.toDate() : ts instanceof Date ? ts : null;
  if (!d) return "Just now";
  return d.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
