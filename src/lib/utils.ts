import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAr(value: number) {
  return new Intl.NumberFormat("fr-FR").format(Math.round(value)) + " Ar";
}
