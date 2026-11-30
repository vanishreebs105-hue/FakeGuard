import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names safely.
 * Handles conditional classes (clsx) and conflict resolution (tailwind-merge).
 * Example: cn("px-2 py-1", isActive && "px-4")  →  "py-1 px-4"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}