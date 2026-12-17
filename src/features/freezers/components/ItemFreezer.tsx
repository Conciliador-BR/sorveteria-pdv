"use client";

import { Minus, Plus } from "lucide-react";
import { useActionState } from "react";
import { Badge } from "@/components/ui/Badge";
import { BotaoExcluir } from "@/components/ui/BotaoExcluir";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { RetornoFormulario } from "@/components/ui/RetornoFormulario";
import type { EstadoFormulario } from "@/lib/formulario";
import { useEnvioSemReset } from "@/lib/useEnvioSemReset";
import { alterarQuantidade, removerSabor } from "../actions";
import type { ItemDoFreezer } from "../queries";
import { formatarQuantidadeFreezer } from "../regras";

const dataHora = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" });

export function ItemFreezer({ item }: { item: ItemDoFreezer }) {
  const [estado, acao, enviando] = useActionState(alterarQuantidade, {} as EstadoFormulario);
  const { formRef, enviar } = useEnvioSemReset(acao, estado);
  const quantidade = formatarQuantidadeFreezer(item.quantidade, item.embalagem);

  return (
    <div className="flex flex-col gap-2">
      {/* Só o erro aparece: um aviso de sucesso a cada toque no −/+ seria barulho. */}
      <RetornoFormulario estado={estado.erro ? estado : {}} />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="font-semibold break-words">{item.sabor}</span>
          <span className="text-xs text-texto-suave">
            {item.atualizadoPor} · {dataHora.format(item.atualizadoEm)}
          </span>
        </div>
        {/* Os botões −/+ mandam só o `delta`; a soma é feita no servidor. */}
        <form action={acao} className="flex items-center gap-2">
          <input type="hidden" name="id" value={item.id} />
          <Button type="submit" name="delta" value="-1" variante="secundario" className="w-12 px-0" disabled={enviando || item.quantidade === 0} aria-label={`Tirar 1 de ${item.sabor}`}>
            <Minus aria-hidden className="size-5" />
          </Button>
          <span className="min-w-24 text-center text-lg font-bold tabular-nums" aria-live="polite">
            {item.quantidade === 0 ? <Badge tom="perigo">Acabou</Badge> : quantidade}
          </span>
          <Button type="submit" name="delta" value="1" variante="secundario" className="w-12 px-0" disabled={enviando} aria-label={`Pôr 1 de ${item.sabor}`}>
            <Plus aria-hidden className="size-5" />
          </Button>
        </form>
      </div>
      <details>
        <summary className="inline-flex min-h-12 cursor-pointer items-center text-sm font-semibold text-primaria-escura">Corrigir ou tirar</summary>
        <div className="flex flex-col gap-3 pt-2">
          <form ref={formRef} onSubmit={enviar} className="flex flex-wrap items-end gap-3" noValidate>
            <input type="hidden" name="id" value={item.id} />
            <div className="w-32">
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
          </form>
          <BotaoExcluir acao={removerSabor} id={item.id} rotulo="Tirar do freezer" nomeAcessivel={`Tirar ${item.sabor} do freezer`} />
        </div>
      </details>
    </div>
  );
}
