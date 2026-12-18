"use client";

import {
  Calculator,
  History,
  IceCreamCone,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconeMenu, ItemMenu } from "@/features/auth/menu";
import { cn } from "@/lib/utils";

const icones: Record<IconeMenu, LucideIcon> = {
  caixa: Wallet,
  vender: ShoppingCart,
  estoque: Package,
  produtos: IceCreamCone,
  historico: History,
  dashboard: LayoutDashboard,
  precificacao: Calculator,
  funcionarios: Users,
  configuracoes: Settings,
};

function estaAtivo(caminho: string, href: string) {
  return caminho === href || caminho.startsWith(`${href}/`);
}

// Menu claro (lateral e gaveta): item atual em azul suave com uma barrinha à esquerda.
export function ListaMenu({ itens, aoNavegar }: { itens: ItemMenu[]; aoNavegar?: () => void }) {
  const caminho = usePathname();

  return (
    <ul className="flex flex-col gap-1">
      {itens.map((item) => {
        const Icone = icones[item.icone];
        const ativo = estaAtivo(caminho, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={aoNavegar}
              aria-current={ativo ? "page" : undefined}
              className={cn(
                "group relative flex min-h-12 items-center gap-3 rounded-botao px-3 font-medium transition-colors",
                ativo ? "bg-primaria-suave font-semibold text-primaria-escura" : "text-texto-suave hover:bg-fundo hover:text-texto",
              )}
            >
              {ativo ? <span aria-hidden="true" className="absolute top-1/2 left-0 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primaria" /> : null}
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-campo transition-colors",
                  ativo ? "bg-primaria text-superficie shadow-brilho-primaria" : "bg-fundo text-texto-suave ring-1 ring-borda group-hover:text-texto",
                )}
              >
                <Icone className="size-[1.125rem]" />
              </span>
              {item.rotulo}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
