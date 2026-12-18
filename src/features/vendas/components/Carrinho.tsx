"use client";

import { ShoppingBasket } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { formatarReais } from "@/lib/dinheiro";
import type { Carrinho as EstadoCarrinho } from "../useCarrinho";
import { LinhaDoCarrinho } from "./LinhaDoCarrinho";

type CarrinhoProps = {
  titulo: string;
  rotuloTotal: string;
  carrinho: EstadoCarrinho;
  vazio: string;
  /** Botões de ação abaixo do total ("Cobrar", "Lançar na comanda"). */
  children?: ReactNode;
};

// Mesmo produto por peso em várias linhas (um copo cada): "copo 1", "copo 2"... para os rótulos não se repetirem.
function sufixoDoCopo(linhas: EstadoCarrinho["linhas"], indice: number) {
  const { produto } = linhas[indice];
  if (produto.tipoVenda !== "peso") return undefined;
  const mesmas = linhas.filter((linha) => linha.produto.id === produto.id);
  if (mesmas.length < 2) return undefined;
  return `copo ${linhas.slice(0, indice + 1).filter((linha) => linha.produto.id === produto.id).length}`;
}

export function Carrinho({ titulo, rotuloTotal, carrinho, vazio, children }: CarrinhoProps) {
  const quantidadeItens = carrinho.linhas.length;
  const refLista = useRef<HTMLUListElement>(null);
  const itensAntes = useRef(quantidadeItens);

  // Item novo entra no fim da lista: a lista rola sozinha até ele (só a lista, nunca a página).
  useEffect(() => {
    const lista = refLista.current;
    if (lista && quantidadeItens > itensAntes.current) {
      const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      lista.scrollTo({ top: lista.scrollHeight, behavior: reduzido ? "auto" : "smooth" });
    }
    itensAntes.current = quantidadeItens;
  }, [quantidadeItens]);

  // Cupom do caixa: cabeçalho com a contagem, itens rolando por dentro e o total sempre à vista no pé.
  return (
    <section aria-labelledby="titulo-carrinho" className="flex h-full flex-col overflow-hidden rounded-card bg-superficie shadow-elevada ring-1 ring-borda">
      <div className="flex items-center justify-between gap-2 border-b border-borda px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-campo bg-secundaria-suave text-secundaria-escura">
            <ShoppingBasket className="size-5" />
          </span>
          <h2 id="titulo-carrinho" className="truncate text-xl">
            {titulo}
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-fundo px-2.5 py-1 text-sm font-semibold text-texto-suave tabular-nums ring-1 ring-borda">
          {quantidadeItens === 1 ? "1 item" : `${quantidadeItens} itens`}
        </span>
      </div>

      {quantidadeItens === 0 ? (
        <div className="grid flex-1 place-items-center content-center gap-3 px-6 py-10 text-center">
          <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-fundo text-borda-forte ring-1 ring-borda">
            <ShoppingBasket className="size-7" />
          </span>
          <p className="max-w-60 text-texto-suave">{vazio}</p>
        </div>
      ) : (
        <ul ref={refLista} className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4">
          {carrinho.linhas.map((linha, indice) => (
            <LinhaDoCarrinho
              key={linha.chave}
              linha={linha}
              sufixo={sufixoDoCopo(carrinho.linhas, indice)}
              aoAlterarQuantidade={(quantidade) => carrinho.alterarQuantidade(linha.chave, quantidade)}
              aoDefinirPeso={(peso) => carrinho.definirPeso(linha.chave, peso)}
              aoDefinirModoPeso={(modo) => carrinho.definirModoPeso(linha.chave, modo)}
              aoDefinirValorPeso={(valor) => carrinho.definirValorPeso(linha.chave, valor)}
              aoRemover={() => carrinho.remover(linha.chave)}
            />
          ))}
        </ul>
      )}

      <div className="flex shrink-0 flex-col gap-3 border-t border-dashed border-borda-forte/50 bg-fundo/70 p-4">
        {/* Mesmo formato do TotalDestaque (rótulo e valor juntos, ao vivo). */}
        <div aria-live="polite" aria-atomic="true" className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="font-semibold text-texto-suave">{rotuloTotal}</span>
          <span className="text-total font-extrabold tracking-tight tabular-nums">{formatarReais(carrinho.totalCentavos)}</span>
        </div>
        {children}
      </div>
    </section>
  );
}
