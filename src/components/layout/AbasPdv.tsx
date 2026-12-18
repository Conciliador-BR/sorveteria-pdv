"use client";

import { ShoppingCart, Wallet, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const abas: readonly { href: string; rotulo: string; icone: LucideIcon; ativa: (caminho: string) => boolean }[] = [
  // Uma comanda aberta (/comandas/...) faz parte da venda.
  { href: "/vender", rotulo: "Vender", icone: ShoppingCart, ativa: (c) => c === "/vender" || c.startsWith("/comandas/") },
  { href: "/vender/caixa", rotulo: "Caixa", icone: Wallet, ativa: (c) => c === "/vender/caixa" },
];

// Abas da barra do modo caixa: controle segmentado, a aba atual em branco elevado sobre o trilho.
export function AbasPdv() {
  const caminho = usePathname();

  return (
    <nav aria-label="Tela de vendas">
      <ul className="flex gap-1 rounded-botao bg-fundo p-1 ring-1 ring-borda">
        {abas.map(({ href, rotulo, icone: Icone, ativa }) => {
          const atual = ativa(caminho);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={atual ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center gap-2 rounded-campo px-3 font-semibold transition sm:px-4",
                  atual ? "bg-superficie text-primaria-escura shadow-suave ring-1 ring-borda" : "text-texto-suave hover:bg-superficie/70 hover:text-texto",
                )}
              >
                <Icone aria-hidden="true" className="size-5" />
                {rotulo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
