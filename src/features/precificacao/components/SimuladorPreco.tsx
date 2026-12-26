"use client";

import { useActionState, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { RetornoFormulario } from "@/components/ui/RetornoFormulario";
import { pedeValorNaVenda } from "@/features/vendas/regras";
import { formatarReais } from "@/lib/dinheiro";
import type { EstadoFormulario } from "@/lib/formulario";
import { salvarProdutoPrecificacao } from "../actions-ficha";
import {
  composicaoDoPreco,
  custoDaFicha,
  formatarPercentual,
  lerPercentual,
  lucroDoPreco,
  markupPercentual,
  percentualParaCampo,
  PRECO_MAXIMO_CENTAVOS,
  precoSugerido,
  type ItemFicha,
  type PartesDespesas,
  type TipoVenda,
} from "../regras";

type SimuladorPrecoProps = {
  produto: { id: string; tipoVenda: TipoVenda; precoCentavos: number };
  itens: readonly ItemFicha[];
  rendimentoInicial: number;
  margemPropria: number | null;
  margemPadrao: number;
  /** Despesas sobre a venda (fixos, imposto, cartão, perdas), em centésimos de ponto. */
  despesas: PartesDespesas;
  /** Há custos fixos, mas sem o faturamento do mês eles não entram no preço. */
  semFaturamento: boolean;
};

function Linha({ rotulo, valor, destaque, suave, total }: { rotulo: string; valor: string; destaque?: boolean; suave?: boolean; total?: boolean }) {
  if (destaque) {
    return (
      <div className="flex items-baseline justify-between gap-3 text-2xl">
        <dt className="font-semibold">{rotulo}</dt>
        <dd className="font-bold whitespace-nowrap text-primaria-escura tabular-nums">{valor}</dd>
      </div>
    );
  }
  return (
    <div className={`flex justify-between gap-3${suave ? " pl-3 text-sm text-texto-suave" : ""}${total ? " border-t border-borda pt-2" : ""}`}>
      <dt>{rotulo}</dt>
      <dd className="font-semibold whitespace-nowrap tabular-nums">{valor}</dd>
    </div>
  );
}

// Digita a margem e vê o preço na hora; o servidor recalcula tudo antes de gravar.
export function SimuladorPreco({ produto, itens, rendimentoInicial, margemPropria, margemPadrao, despesas, semFaturamento }: SimuladorPrecoProps) {
  const despesasPercentual = despesas.total;
  const [estado, acao, enviando] = useActionState(salvarProdutoPrecificacao, {} as EstadoFormulario);
  const [rendimentoTexto, setRendimentoTexto] = useState(String(rendimentoInicial));
  const [margemTexto, setMargemTexto] = useState(margemPropria === null ? "" : percentualParaCampo(margemPropria));
  const erro = estado.campos ?? {};

  const porPeso = produto.tipoVenda === "peso";
  const medida = porPeso ? "kg" : "unidade";
  const rendimento = /^\d+$/.test(rendimentoTexto) ? Number(rendimentoTexto) : 0;
  const margemDigitada = margemTexto.trim() === "" ? margemPadrao : lerPercentual(margemTexto);
  const custo = custoDaFicha(itens, rendimento, produto.tipoVenda);
  const preco = custo === null || margemDigitada === null ? null : precoSugerido(custo, despesasPercentual, margemDigitada);
  const atual = custo === null ? null : lucroDoPreco(produto.precoCentavos, custo, despesasPercentual);
  const composicao = preco === null || custo === null ? null : composicaoDoPreco(preco, custo, despesas);

  let aviso = "";
  if (custo === null) aviso = itens.length === 0 ? "Monte a ficha técnica acima para calcular o preço." : "Informe quanto a receita rende.";
  else if (margemDigitada === null) aviso = "Digite a margem como número, por exemplo 30 ou 42,5.";
  else if (preco === null) aviso = "Despesas mais margem chegam a 100% ou mais: não existe preço que cubra. Diminua a margem.";
  else if (preco > PRECO_MAXIMO_CENTAVOS) aviso = "O preço sugerido passa de R$ 100.000,00. Confira a receita, o rendimento e os percentuais.";

  return (
    <form action={acao} className="flex flex-col gap-4" noValidate>
      <RetornoFormulario estado={estado} />
      <input type="hidden" name="produtoId" value={produto.id} />
      <input type="hidden" name="precoCentavos" value={preco ?? ""} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Campo
          name="rendimento"
          rotulo={porPeso ? "A receita rende quantos gramas" : "A receita rende quantas unidades"}
          inputMode="numeric"
          autoComplete="off"
          value={rendimentoTexto}
          onChange={(evento) => setRendimentoTexto(evento.target.value.replace(/\D/g, ""))}
          required
          dica={porPeso ? "1 kg = 1000 g. Ex.: rende 6 kg → 6000." : "Se a ficha é de 1 unidade, deixe 1."}
          erro={erro.rendimento}
        />
        <Campo
          name="margemPercentual"
          rotulo="Margem de lucro desejada (%)"
          inputMode="decimal"
          autoComplete="off"
          value={margemTexto}
          onChange={(evento) => setMargemTexto(evento.target.value)}
          placeholder={percentualParaCampo(margemPadrao)}
          dica={`Vazio usa a margem padrão (${formatarPercentual(margemPadrao)}).`}
          erro={erro.margemPercentual}
        />
      </div>

      <div aria-live="polite" aria-atomic="true" className="rounded-campo bg-fundo p-4">
        {aviso ? (
          <p className="font-medium text-texto-suave">{aviso}</p>
        ) : (
          <dl className="flex flex-col gap-2">
            <Linha rotulo={`Custo dos insumos por ${medida}`} valor={formatarReais(Math.round(custo ?? 0))} />
            {composicao ? (
              <>
                <Linha
                  suave
                  rotulo={
                    semFaturamento
                      ? "Custos fixos e máquinas: falta o faturamento do mês na aba “Impostos e margem”"
                      : `Custos fixos e máquinas (${formatarPercentual(Math.round(despesas.fixo))})`
                  }
                  valor={formatarReais(composicao.fixo)}
                />
                <Linha suave rotulo={`Imposto (${formatarPercentual(Math.round(despesas.imposto))})`} valor={formatarReais(composicao.imposto)} />
                <Linha suave rotulo={`Taxa de cartão (${formatarPercentual(Math.round(despesas.cartao))})`} valor={formatarReais(composicao.cartao)} />
                <Linha suave rotulo={`Perdas (${formatarPercentual(Math.round(despesas.perdas))})`} valor={formatarReais(composicao.perdas)} />
                <Linha total rotulo={`Custo total por ${medida}`} valor={formatarReais(composicao.custoTotal)} />
                <Linha rotulo={`Lucro (${formatarPercentual(margemDigitada ?? 0)})`} valor={formatarReais(composicao.lucro)} />
              </>
            ) : null}
            <Linha rotulo={`Preço sugerido por ${medida}`} valor={formatarReais(preco ?? 0)} destaque />
            <Linha rotulo="Markup equivalente (sobre o custo)" valor={formatarPercentual(markupPercentual(preco ?? 0, Math.round(custo ?? 0)))} />
          </dl>
        )}
        {pedeValorNaVenda(produto) ? (
          <p className="mt-3 border-t border-borda pt-3 text-sm">No caixa, o valor deste produto é digitado na hora da venda.</p>
        ) : atual ? (
          <p className="mt-3 flex flex-wrap items-center gap-2 border-t border-borda pt-3 text-sm">
            Preço atual no caixa: <strong className="tabular-nums">{formatarReais(produto.precoCentavos)}</strong>
            {atual.lucroCentavos < 0 ? (
              <Badge tom="perigo">Prejuízo de {formatarReais(-atual.lucroCentavos)}</Badge>
            ) : (
              <Badge tom={atual.margemPercentual >= (margemDigitada ?? 0) ? "sucesso" : "acento"}>Margem atual {formatarPercentual(atual.margemPercentual)}</Badge>
            )}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" name="aplicar" value="nao" variante="secundario" carregando={enviando} textoCarregando="Salvando…">
          Salvar rendimento e margem
        </Button>
        {!aviso && preco !== null && preco !== produto.precoCentavos ? (
          <Button type="submit" name="aplicar" value="sim" carregando={enviando} textoCarregando="Salvando…">
            Usar {formatarReais(preco)} no caixa
          </Button>
        ) : null}
      </div>
    </form>
  );
}
