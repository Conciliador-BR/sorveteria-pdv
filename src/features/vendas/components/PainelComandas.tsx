import { ClipboardList } from "lucide-react";
import type { ComandaAberta } from "../queries";
import { CartaoComanda } from "./CartaoComanda";
import { NovaComanda } from "./NovaComanda";

type PainelComandasProps = { comandas: ComandaAberta[]; podeAbrir: boolean };

// Faixa fina de comandas acima dos produtos: o funcionário vê as contas da loja sem sair do balcão.
export function PainelComandas({ comandas, podeAbrir }: PainelComandasProps) {
  return (
    <section aria-labelledby="titulo-comandas" className="flex shrink-0 items-center gap-3">
      <h2 id="titulo-comandas" className="flex shrink-0 items-center gap-2 font-sans text-sm font-semibold tracking-normal text-texto-suave">
        <ClipboardList aria-hidden="true" className="size-5" />
        <span className="max-lg:sr-only">Comandas</span>
        <span className="rounded-full bg-acento px-2 py-0.5 text-xs text-texto tabular-nums">{comandas.length}</span>
      </h2>
      {comandas.length === 0 ? (
        <p className="min-w-0 flex-1 truncate text-sm text-texto-suave">Nenhuma comanda aberta agora.</p>
      ) : (
        // Rolagem lateral: muitas comandas não empurram os produtos para baixo.
        // Folga em volta para o contorno de foco dos cartões não ser cortado pela rolagem.
        // A borda direita some aos poucos: dá a pista de que há mais comandas rolando para o lado.
        <ul className="-m-1 flex min-w-0 flex-1 snap-x gap-2 overflow-x-auto p-1 pr-6 mask-r-from-[calc(100%-1.5rem)] [scrollbar-width:none]">
          {comandas.map((comanda) => (
            <li key={comanda.id} className="shrink-0 snap-start">
              <CartaoComanda comanda={comanda} />
            </li>
          ))}
        </ul>
      )}
      {podeAbrir ? <NovaComanda /> : null}
    </section>
  );
}
