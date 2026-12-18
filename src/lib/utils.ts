import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// `text-total` é tamanho do tema; sem isso o tailwind-merge o trata como cor e o descarta.
const twMerge = extendTailwindMerge({ extend: { theme: { text: ["total"] } } });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Primeira letra do primeiro e do último nome, para avatares: "Ana Paula Souza" → "AS". */
export function iniciaisDoNome(nome: string) {
  const partes = nome.trim().split(/\s+/);
  return ((partes[0]?.[0] ?? "") + (partes.length > 1 ? (partes.at(-1)?.[0] ?? "") : "")).toUpperCase();
}
