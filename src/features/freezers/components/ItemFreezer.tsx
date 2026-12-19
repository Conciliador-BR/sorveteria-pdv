"use client";

import { ArrowDownToLine, ChevronDown, Minus, Plus } from "lucide-react";
import { useActionState } from "react";
import { Badge } from "@/components/ui/Badge";
import { BotaoExcluir } from "@/components/ui/BotaoExcluir";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { RetornoFormulario } from "@/components/ui/RetornoFormulario";
import type { EstadoFormulario } from "@/lib/formulario";
import { useEnvioSemReset } from "@/lib/useEnvioSemReset";
import { corrigirQuantidade, levarParaLoja, removerSabor, somarUm } from "../actions";
import type { ItemDoFreezer } from "../queries";
import { formatarQuantidadeFreezer, NOME_FREEZER_LOJA } from "../regras";

const dataHora = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" });

// `podeLevarParaLoja`: só nos freezers de cima; no "Loja (embaixo)" o botão não aparece.
export function ItemFreezer({ item, podeLevarParaLoja }: { item: ItemDoFreezer; podeLevarParaLoja: boolean }) {
  // −/+ e "Corrigir" têm estados separados: o aviso de um não aparece no outro.
  const [estadoSoma, somar] = useActionState(somarUm, {} as EstadoFormulario);
  const [estadoLevar, levar, levando] = useActionState(levarParaLoja, {} as EstadoFormulario);
  const [estado, acao, enviando] = useActionState(corrigirQuantidade, {} as EstadoFormulario);
  const { formRef, enviar } = useEnvioSemReset(acao, estado);
  const zerado = item.quantidade === 0;

  return (
    <div className="flex flex-col gap-2">
      <RetornoFormulario estado={estadoSoma} />
      <RetornoFormulario estado={estadoLevar} />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="font-semibold break-words">{item.sabor}</span>
          <span className="text-xs text-texto-suave">
            {item.atualizadoPor} · {dataHora.format(item.atualizadoEm)}
          </span>
        </div>
        {/* Os botões mandam só o `delta` e a soma é feita no servidor. Não são desligados durante o
            envio para o foco do teclado não se perder; o − com zero só avisa que não há o que tirar. */}
        <form action={somar} className="flex items-center gap-2">
          <input type="hidden" name="id" value={item.id} />
          <Button
            type="submit"
            name="delta"
            value="-1"
            variante="secundario"
            className="w-12 px-0 aria-disabled:opacity-60"
            aria-disabled={zerado || undefined}
            onClick={(evento) => zerado && evento.preventDefault()}
            aria-label={`Tirar 1 de ${item.sabor}`}
          >
            <Minus aria-hidden className="size-5" />
          </Button>
          <span className="min-w-24 text-center text-xl font-bold tabular-nums" aria-live="polite">
            <span className="sr-only">{item.sabor}: </span>
            {zerado ? <Badge tom="perigo">Acabou</Badge> : formatarQuantidadeFreezer(item.quantidade, item.embalagem)}
          </span>
          <Button type="submit" name="delta" value="1" variante="secundario" className="w-12 px-0" aria-label={`Pôr 1 de ${item.sabor}`}>
            <Plus aria-hidden className="size-5" />
          </Button>
        </form>
      </div>
      {podeLevarParaLoja && !zerado ? (
        <form action={levar}>
          <input type="hidden" name="id" value={item.id} />
          <Button
            type="submit"
            variante="secundario"
            className="w-full sm:w-auto"
            carregando={levando}
            textoCarregando="Levando…"
            aria-label={`Levar para a loja: 1 de ${item.sabor} para ${NOME_FREEZER_LOJA}`}
          >
            <ArrowDownToLine aria-hidden className="size-5" />
            Levar para a loja
          </Button>
        </form>
      ) : null}
      <details className="group">
        <summary className="inline-flex min-h-12 cursor-pointer list-none items-center gap-1 text-sm font-semibold text-primaria-escura">
          Corrigir ou remover
          <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="flex flex-col gap-3 pt-2">
          <form ref={formRef} onSubmit={enviar} className="flex flex-col gap-3" noValidate>
            <RetornoFormulario estado={estado} />
            <input type="hidden" name="id" value={item.id} />
            <div className="flex flex-wrap items-end gap-3">
              <div className="w-44">
                <Campo
                  name="quantidade"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  rotulo="Quantidade contada"
                  defaultValue={item.quantidade}
                  key={item.quantidade}
                  required
                  erro={estado.campos?.quantidade}
                />
              </div>
              <Button type="submit" carregando={enviando} textoCarregando="Salvando…">
                Salvar
              </Button>
            </div>
          </form>
          <BotaoExcluir
            acao={removerSabor}
            id={item.id}
            rotulo="Remover do freezer"
            nomeAcessivel={`Remover do freezer: ${item.sabor}`}
            pergunta={`Remover ${item.sabor} deste freezer?`}
          />
        </div>
      </details>
    </div>
  );
}
