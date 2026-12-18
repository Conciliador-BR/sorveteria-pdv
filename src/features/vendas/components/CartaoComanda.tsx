import Link from "next/link";
import { formatarReais } from "@/lib/dinheiro";
import type { ComandaAberta } from "../queries";
import { tempoAberta } from "../regras";

// Comanda aberta como ficha compacta em manga (texto chocolate por cima).
export function CartaoComanda({ comanda }: { comanda: ComandaAberta }) {
  return (
    <Link
      href={`/comandas/${comanda.id}`}
      className="flex min-h-12 items-center gap-3 rounded-botao bg-acento-suave py-1.5 pr-3 pl-2 ring-1 ring-acento transition hover:shadow-suave hover:ring-2 active:scale-[0.98]"
    >
      <span aria-hidden="true" className="h-8 w-1.5 shrink-0 rounded-full bg-acento" />
      <div className="flex min-w-0 max-w-44 flex-col leading-tight">
        <h3 className="truncate font-sans text-sm font-semibold tracking-normal text-texto">{comanda.identificacao}</h3>
        <span className="truncate text-xs text-texto-suave">
          {comanda.quantidadeItens === 1 ? "1 item" : `${comanda.quantidadeItens} itens`} · {tempoAberta(comanda.minutosAberta)} · {comanda.abertaPor}
        </span>
      </div>
      <span className="font-bold tabular-nums">{formatarReais(comanda.totalCentavos)}</span>
    </Link>
  );
}
