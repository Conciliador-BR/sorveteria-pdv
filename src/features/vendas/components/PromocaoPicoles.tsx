"use client";

import { Minus, Tag, X } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatarReais } from "@/lib/dinheiro";
import { cn } from "@/lib/utils";
import type { ProdutoParaVenda } from "../queries";
import { participaDaPromocao, PROMOCAO_PICOLE } from "../regras";

type PromocaoPicolesProps = {
  produtos: ProdutoParaVenda[];
  /** Recebe os 3 sabores, com repetição quando o mesmo foi escolhido mais de uma vez. */
  aoConfirmar: (sabores: ProdutoParaVenda[]) => void;
};

const nomeDoSabor = (nome: string) => nome.replace(/^picol[eé]\s+/i, "");

// Promoção de picolés: os sabores são escolhidos num <dialog> para o estoque baixar cada um.
export function PromocaoPicoles({ produtos, aoConfirmar }: PromocaoPicolesProps) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [escolhidos, setEscolhidos] = useState<ProdutoParaVenda[]>([]);
  const sabores = produtos.filter(participaDaPromocao);
  if (sabores.length === 0) return null;

  const { quantidade: necessarios, totalCentavos } = PROMOCAO_PICOLE;
  const titulo = `${necessarios} picolés por ${formatarReais(totalCentavos)}`;
  const completo = escolhidos.length === necessarios;
  const fechar = () => dialogo.current?.close();

  function somar(sabor: ProdutoParaVenda) {
    setEscolhidos((atual) => (atual.length < necessarios ? [...atual, sabor] : atual));
  }

  function tirar(id: string) {
    setEscolhidos((atual) => {
      const posicao = atual.findIndex((sabor) => sabor.id === id);
      return atual.filter((_, indice) => indice !== posicao);
    });
  }

  function confirmar() {
    if (!completo) return;
    aoConfirmar(escolhidos);
    fechar();
  }

  return (
    <>
      <Button variante="secundario" className="h-full min-h-16 w-full justify-start gap-2 rounded-campo bg-primaria-suave px-2.5 py-2 text-left text-sm leading-tight whitespace-normal" aria-haspopup="dialog" onClick={() => dialogo.current?.showModal()}>
        <Tag aria-hidden="true" className="size-4 shrink-0" />
        {titulo}
      </Button>
      <dialog
        ref={dialogo}
        aria-labelledby="titulo-promocao-picoles"
        // Cancelar, Esc, toque fora e confirmar passam por aqui: a próxima abertura começa do zero.
        onClose={() => setEscolhidos([])}
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) fechar();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-modal bg-superficie p-0 text-sm text-texto shadow-elevada backdrop:bg-tinta/60 backdrop:backdrop-blur-sm open:motion-safe:animate-abrir"
      >
        <div className="flex max-h-[calc(100dvh-2rem)] flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="titulo-promocao-picoles" className="text-xl">
                {titulo}
              </h2>
              <p className="text-texto-suave">Toque nos sabores. Pode repetir.</p>
            </div>
            <Button variante="fantasma" className="min-h-10 w-10 shrink-0 rounded-full px-0" aria-label="Fechar" onClick={fechar}>
              <X aria-hidden="true" className="size-5" />
            </Button>
          </div>

          {/* Folga interna para o contorno de foco não ser cortado pela rolagem. */}
          <ul
            aria-label="Sabores"
            className="-m-1.5 grid min-h-0 flex-1 auto-rows-max grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-2 overflow-y-auto overscroll-contain p-1.5"
          >
            {sabores.map((sabor) => {
              const nome = nomeDoSabor(sabor.nome);
              const quantos = escolhidos.filter((escolhido) => escolhido.id === sabor.id).length;
              return (
                <li key={sabor.id} className={cn("flex rounded-campo", quantos ? "bg-secundaria-suave ring-2 ring-secundaria" : "ring-1 ring-borda")}>
                  <button
                    type="button"
                    // aria-disabled em vez de disabled: ao completar os 3, o foco do teclado continua aqui.
                    aria-disabled={completo}
                    onClick={() => somar(sabor)}
                    className={cn(
                      "flex min-h-10 min-w-0 flex-1 items-center justify-between gap-2 rounded-campo px-2.5 py-1.5 text-left leading-tight font-semibold transition",
                      completo ? "cursor-not-allowed" : "hover:bg-primaria-suave active:scale-[0.97]",
                      completo && !quantos && "text-texto-suave",
                    )}
                  >
                    <span className="min-w-0 break-words">{nome}</span>
                    {quantos ? (
                      <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-secundaria px-1.5 text-xs font-bold text-superficie tabular-nums">
                        {quantos}
                        <span className="sr-only"> {quantos === 1 ? "escolhido" : "escolhidos"}</span>
                      </span>
                    ) : null}
                  </button>
                  {quantos ? (
                    <button
                      type="button"
                      aria-label={`Tirar um ${nome}`}
                      onClick={(evento) => {
                        // No último, este botão some: o foco volta para o sabor.
                        if (quantos === 1) evento.currentTarget.parentElement?.querySelector("button")?.focus();
                        tirar(sabor.id);
                      }}
                      className="grid min-h-10 w-10 shrink-0 place-items-center rounded-campo text-perigo transition hover:bg-perigo-suave active:scale-90"
                    >
                      <Minus aria-hidden="true" className="size-4" />
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p aria-live="polite" aria-atomic="true" className="font-semibold tabular-nums">
              {escolhidos.length} de {necessarios} escolhidos
            </p>
            <div className="flex gap-2">
              <Button variante="fantasma" className="min-h-10 px-4 text-sm" onClick={fechar}>
                Cancelar
              </Button>
              <Button className="min-h-10 px-4 text-sm" disabled={!completo} onClick={confirmar}>
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
