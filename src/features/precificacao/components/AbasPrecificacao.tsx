import Link from "next/link";
import { cn } from "@/lib/utils";
import { ABAS, type Aba } from "../abas";

// Abas como links (?aba=…): cada uma é uma página que dá para recarregar e compartilhar. Visual de controle segmentado.
export function AbasPrecificacao({ atual }: { atual: Aba }) {
  return (
    <nav aria-label="Partes da precificação" className="-mx-1 overflow-x-auto px-1 pb-1">
      <ul className="flex w-max gap-1 rounded-botao bg-superficie p-1 shadow-suave ring-1 ring-borda">
        {ABAS.map((aba) => {
          const ativa = aba.id === atual;
          return (
            <li key={aba.id}>
              <Link
                href={`/precificacao?aba=${aba.id}`}
                aria-current={ativa ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-12 items-center rounded-campo px-4 font-semibold transition-colors",
                  ativa ? "bg-primaria text-superficie shadow-brilho-primaria" : "text-texto-suave hover:bg-fundo hover:text-texto",
                )}
              >
                {aba.rotulo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
