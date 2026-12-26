"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { Campo } from "@/components/ui/Campo";
import { CampoDinheiro } from "@/components/ui/CampoDinheiro";
import { formatarPeso, formatarReais, gramasPorValor } from "@/lib/dinheiro";
import { cn } from "@/lib/utils";
import { pedeValorNaVenda, totalDaLinha, type LinhaCarrinho, type ModoPeso } from "../regras";

type LinhaDoCarrinhoProps = {
  linha: LinhaCarrinho;
  aoAlterarQuantidade: (quantidade: number) => void;
  aoDefinirPeso: (pesoGramas: number | null) => void;
  aoDefinirModoPeso: (modo: ModoPeso) => void;
  aoDefinirValor: (valorCentavos: number | null) => void;
  aoRemover: () => void;
  /** "copo 2" quando o mesmo produto por peso aparece em mais de uma linha; diferencia os rótulos. */
  sufixo?: string;
};

// Botões redondos de 40 px: linha compacta, ainda confortável para o dedo.
const botaoRedondo = "grid size-10 shrink-0 place-items-center rounded-full transition active:scale-90 disabled:cursor-not-allowed disabled:opacity-50";

export function LinhaDoCarrinho({ linha, aoAlterarQuantidade, aoDefinirPeso, aoDefinirModoPeso, aoDefinirValor, aoRemover, sufixo }: LinhaDoCarrinhoProps) {
  const { produto } = linha;
  const nome = sufixo ? `${produto.nome}, ${sufixo}` : produto.nome;
  // Sem preço do kg não dá para estimar as gramas; o servidor também recusa.
  const aceitaValor = produto.precoCentavos > 0;
  const porPeso = produto.tipoVenda === "peso";
  const pedeValor = pedeValorNaVenda(produto);
  const modos: { modo: ModoPeso; rotulo: string; nomeAcessivel: string; desabilitado: boolean }[] = [
    { modo: "gramas", rotulo: "Peso", nomeAcessivel: "Informar peso em gramas", desabilitado: false },
    { modo: "valor", rotulo: "Valor", nomeAcessivel: "Informar valor em reais", desabilitado: !aceitaValor },
  ];

  return (
    <li className="flex flex-col gap-1.5 border-b border-borda py-2 last:border-b-0 motion-safe:animate-entrar">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm leading-snug font-semibold">{nome}</p>
          <p className="text-xs text-texto-suave tabular-nums">
            {linha.sabores ? linha.sabores.map((sabor) => sabor.nome).join(" + ") : pedeValor ? "Valor digitado na hora" : `${formatarReais(produto.precoCentavos)}${porPeso ? " o kg" : " cada"}`}
          </p>
        </div>
        <p className="shrink-0 text-base font-bold tabular-nums">{formatarReais(totalDaLinha(linha))}</p>
      </div>

      <div className="flex items-start gap-2">
        {porPeso ? (
          <>
            {/* Controle segmentado: peso em gramas ou valor em reais da balança. */}
            <div className="flex shrink-0 overflow-hidden rounded-campo ring-1 ring-borda-forte" role="group" aria-label={`Como informar ${nome}`}>
              {modos.map(({ modo, rotulo, nomeAcessivel, desabilitado }) => (
                <button
                  key={modo}
                  type="button"
                  aria-pressed={linha.modoPeso === modo}
                  aria-label={nomeAcessivel}
                  disabled={desabilitado}
                  onClick={() => aoDefinirModoPeso(modo)}
                  className={cn(
                    "min-h-12 px-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                    linha.modoPeso === modo ? "bg-primaria text-superficie" : "bg-superficie text-texto hover:bg-primaria-suave",
                  )}
                >
                  {rotulo}
                </button>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              {linha.modoPeso === "gramas" || !aceitaValor ? (
                <Campo
                  rotulo={`Peso de ${nome} (gramas)`}
                  rotuloOculto
                  inputMode="numeric"
                  autoComplete="off"
                  // Linha nova de peso já recebe o foco para digitar o que a balança mostrou.
                  autoFocus={linha.pesoGramas === null}
                  value={linha.pesoGramas ?? ""}
                  onChange={(evento) => {
                    const digitos = evento.target.value.replace(/\D/g, "").slice(0, 6);
                    aoDefinirPeso(digitos ? Number(digitos) : null);
                  }}
                  placeholder="Ex.: 350…"
                  dica={linha.pesoGramas === null ? "Digite o peso que a balança mostrou." : formatarPeso(linha.pesoGramas)}
                  className="text-right text-xl tabular-nums"
                />
              ) : (
                <CampoDinheiro
                  rotulo={`Valor de ${nome} na balança`}
                  rotuloOculto
                  autoFocus={linha.valorCentavos === null}
                  valorInicialCentavos={linha.valorCentavos ?? 0}
                  aoMudar={(centavos) => aoDefinirValor(centavos || null)}
                  dica={
                    linha.valorCentavos === null
                      ? "Digite o valor em reais que a balança mostrou."
                      : `Cerca de ${formatarPeso(gramasPorValor(produto.precoCentavos, linha.valorCentavos))}`
                  }
                />
              )}
            </div>
          </>
        ) : linha.sabores ? null : (
          <div className="flex items-center rounded-full bg-fundo ring-1 ring-borda" role="group" aria-label={`Quantidade de ${produto.nome}`}>
            <button
              type="button"
              className={cn(botaoRedondo, "text-primaria-escura hover:bg-primaria-suave")}
              aria-label={`Diminuir ${produto.nome}`}
              onClick={() => aoAlterarQuantidade(linha.quantidade - 1)}
            >
              <Minus aria-hidden="true" className="size-5" />
            </button>
            <output aria-live="polite" className="min-w-6 text-center text-base font-bold tabular-nums">
              {linha.quantidade}
            </output>
            <button
              type="button"
              className={cn(botaoRedondo, "text-primaria-escura hover:bg-primaria-suave")}
              aria-label={`Aumentar ${produto.nome}`}
              onClick={() => aoAlterarQuantidade(linha.quantidade + 1)}
            >
              <Plus aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
        {pedeValor ? (
          <div className="min-w-0 flex-1">
            <CampoDinheiro
              // Mudou a quantidade, o valor foi apagado: a key limpa o que estava digitado.
              key={linha.quantidade}
              rotulo={`Valor total de ${nome}`}
              rotuloOculto
              autoFocus={linha.quantidade === 1 && linha.valorCentavos === null}
              valorInicialCentavos={linha.valorCentavos ?? 0}
              aoMudar={(centavos) => aoDefinirValor(centavos || null)}
              dica={linha.valorCentavos !== null ? undefined : linha.quantidade === 1 ? "Digite o valor." : `Digite o valor das ${linha.quantidade} unidades juntas.`}
            />
          </div>
        ) : null}
        <button type="button" className={cn(botaoRedondo, "ml-auto text-perigo hover:bg-perigo-suave")} aria-label={`Tirar ${nome} do carrinho`} onClick={aoRemover}>
          <Trash2 aria-hidden="true" className="size-5" />
        </button>
      </div>
    </li>
  );
}
