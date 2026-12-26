"use client";

import { PackageOpen, Search } from "lucide-react";
import { useState, type Ref } from "react";
import { Campo } from "@/components/ui/Campo";
import { FotoProduto } from "@/features/produtos/components/FotoProduto";
import { formatarReais } from "@/lib/dinheiro";
import { cn } from "@/lib/utils";
import type { ProdutoParaVenda } from "../queries";
import { pedeValorNaVenda, PROMOCAO_PICOLE } from "../regras";
import { PromocaoPicoles } from "./PromocaoPicoles";

type GradeProdutosProps = {
  produtos: ProdutoParaVenda[];
  aoEscolher: (produto: ProdutoParaVenda) => void;
  /** Promoção de picolés confirmada, com os sabores escolhidos. */
  aoEscolherPromocao: (sabores: ProdutoParaVenda[]) => void;
  /** Quantas unidades (ou copos, no produto por peso) de cada produto já estão no cupom, pelo id. */
  noCupom?: ReadonlyMap<string, number>;
  /** Para a tela devolver o foco à busca (ex.: "Nova venda"). */
  refBusca?: Ref<HTMLInputElement>;
};

const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

const SEM_CATEGORIA = "Sem categoria";
const categoriaDe = (produto: ProdutoParaVenda) => produto.categoria ?? SEM_CATEGORIA;

export function GradeProdutos({ produtos, aoEscolher, aoEscolherPromocao, noCupom, refBusca }: GradeProdutosProps) {
  const [busca, setBusca] = useState("");
  // Abas de categoria como no caixa de supermercado; a busca sempre procura em todas.
  const [categoria, setCategoria] = useState<string | null>(null);
  const contagem = new Map<string, number>();
  for (const produto of produtos) contagem.set(categoriaDe(produto), (contagem.get(categoriaDe(produto)) ?? 0) + 1);
  const categorias = [...contagem.keys()];
  const termo = normalizar(busca);
  const filtrados = termo
    ? produtos.filter((produto) => normalizar(produto.nome).includes(termo) || normalizar(produto.codigo ?? "") === termo)
    : categoria
      ? produtos.filter((produto) => categoriaDe(produto) === categoria)
      : produtos;

  function escolher(produto: ProdutoParaVenda) {
    aoEscolher(produto);
    setBusca("");
  }

  return (
    <section aria-labelledby="titulo-produtos" className="flex min-w-0 flex-col gap-3 md:min-h-0 md:flex-1">
      <h2 id="titulo-produtos" className="sr-only">
        Produtos
      </h2>
      <div className="relative">
        <Campo
          ref={refBusca}
          rotulo="Buscar produto"
          rotuloOculto
          type="search"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
          onKeyDown={(evento) => {
            // Enter com um só resultado (ou código exato) já lança o produto.
            if (evento.key !== "Enter" || !termo) return;
            evento.preventDefault();
            const exato = filtrados.find((produto) => normalizar(produto.codigo ?? "") === termo);
            const escolhido = exato ?? (filtrados.length === 1 ? filtrados[0] : undefined);
            if (escolhido) escolher(escolhido);
          }}
          placeholder="Buscar pelo nome ou código…"
          autoComplete="off"
          aria-keyshortcuts="F2"
          className="min-h-12 rounded-botao border pr-14 pl-12"
        />
        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-texto-suave" />
        {busca ? null : (
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md border border-borda bg-fundo px-1.5 py-0.5 text-xs font-semibold text-texto-suave md:block"
          >
            F2
          </kbd>
        )}
      </div>

      {categorias.length > 1 ? (
        <div role="group" aria-label="Categorias" className="-m-1 flex shrink-0 gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
          {[null, ...categorias].map((nome) => {
            const ativa = !termo && categoria === nome;
            return (
              <button
                key={nome ?? "todas"}
                type="button"
                aria-pressed={ativa}
                onClick={() => {
                  setCategoria(nome);
                  setBusca("");
                }}
                className={cn(
                  "flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition active:scale-[0.97]",
                  ativa ? "bg-tinta text-superficie shadow-suave" : "bg-superficie text-texto ring-1 ring-borda hover:ring-borda-forte",
                )}
              >
                {nome ?? "Todos"}
                <span className={cn("text-xs tabular-nums", ativa ? "text-superficie/75" : "text-texto-suave")}>
                  {nome ? contagem.get(nome) : produtos.length}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      {produtos.length === 0 || filtrados.length === 0 ? (
        <div
          role={produtos.length === 0 ? undefined : "status"}
          className="grid flex-1 place-items-center content-center gap-2 rounded-card border-2 border-dashed border-borda p-8 text-center text-texto-suave"
        >
          <PackageOpen aria-hidden="true" className="size-10 text-borda-forte" />
          <p>{produtos.length === 0 ? "Nenhum produto ativo. Peça a quem gerencia produtos para cadastrar." : `Nenhum produto encontrado para “${busca}”.`}</p>
        </div>
      ) : (
        // Com altura definida (PDV do balcão), só a grade rola: busca e categorias ficam paradas no topo.
        // Folga interna para o contorno de foco dos cartões não ser cortado pela rolagem.
        <ul
          aria-label={termo ? "Resultado da busca" : (categoria ?? "Todos os produtos")}
          className="-m-1.5 grid min-h-0 flex-1 auto-rows-max grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-2 overflow-y-auto overscroll-contain p-1.5"
        >
          {/* A promoção é o primeiro cartão da categoria dos picolés. */}
          {!termo && categoria === PROMOCAO_PICOLE.categoria ? (
            <li className="empty:hidden">
              <PromocaoPicoles produtos={produtos} aoConfirmar={aoEscolherPromocao} />
            </li>
          ) : null}
          {filtrados.map((produto) => {
            const quantidade = noCupom?.get(produto.id) ?? 0;
            return (
              <li key={produto.id}>
                <button
                  type="button"
                  onClick={() => escolher(produto)}
                  className={cn(
                    "flex h-full min-h-16 w-full items-center gap-2 rounded-campo bg-superficie px-2.5 py-2 text-left shadow-suave ring-1 transition duration-150",
                    "hover:shadow-elevada active:scale-[0.97]",
                    quantidade ? "ring-2 ring-secundaria" : "ring-borda hover:ring-primaria/50",
                  )}
                >
                  {/* Cartão compacto: a miniatura só aparece quando o produto tem foto. */}
                  {produto.imagem || produto.fotoId ? <FotoProduto produto={produto} className="size-10 shrink-0 rounded-campo" /> : null}
                  <span className="flex min-w-0 flex-1 flex-col justify-between gap-1 self-stretch">
                    <span className="line-clamp-3 text-sm leading-tight font-semibold">{produto.nome}</span>
                    <span className="flex min-h-5 items-center justify-between gap-1">
                      <span className="text-sm font-bold text-primaria-escura tabular-nums">
                        {pedeValorNaVenda(produto) ? "Digitar valor" : formatarReais(produto.precoCentavos)}
                        {produto.tipoVenda === "peso" ? (
                          <>
                            <span aria-hidden="true" className="text-xs font-semibold text-texto-suave">
                              /kg
                            </span>
                            <span className="sr-only"> o quilo, por peso</span>
                          </>
                        ) : null}
                      </span>
                      {quantidade ? (
                        // A key refaz o "salto" do selo a cada unidade lançada.
                        <span
                          key={quantidade}
                          className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-secundaria px-1.5 text-xs font-bold text-superficie tabular-nums motion-safe:animate-saltar"
                        >
                          {quantidade}
                          <span className="sr-only"> no cupom</span>
                        </span>
                      ) : null}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
