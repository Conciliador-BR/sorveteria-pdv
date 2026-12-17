"use client";

import { useActionState, useId } from "react";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { RetornoFormulario } from "@/components/ui/RetornoFormulario";
import { Selecao } from "@/components/ui/Selecao";
import type { EstadoFormulario } from "@/lib/formulario";
import { useEnvioSemReset } from "@/lib/useEnvioSemReset";
import { adicionarSabor } from "../actions";
import { EMBALAGENS, rotuloOpcaoEmbalagem } from "../regras";

// `sabores`: nomes já usados em qualquer freezer, sugeridos ao digitar para manter a grafia igual.
export function SaborForm({ freezerId, sabores }: { freezerId: string; sabores: string[] }) {
  const [estado, acao, enviando] = useActionState(adicionarSabor, {} as EstadoFormulario);
  const erro = estado.campos ?? {};
  const { formRef, enviar, chave } = useEnvioSemReset(acao, estado, { focarAposSucesso: true });
  const idLista = useId();

  return (
    <form key={chave} ref={formRef} onSubmit={enviar} className="flex flex-col gap-4" noValidate>
      <RetornoFormulario estado={estado} />
      <input type="hidden" name="freezerId" value={freezerId} />
      <Campo name="sabor" rotulo="Sabor" list={idLista} maxLength={60} autoComplete="off" required dica="Ex.: Morango, Chocolate, Açaí." erro={erro.sabor} />
      <datalist id={idLista}>
        {sabores.map((sabor) => (
          <option key={sabor} value={sabor} />
        ))}
      </datalist>
      <Selecao name="embalagem" rotulo="Embalagem" defaultValue="caixa" erro={erro.embalagem}>
        {EMBALAGENS.map((embalagem) => (
          <option key={embalagem} value={embalagem}>
            {rotuloOpcaoEmbalagem(embalagem)}
          </option>
        ))}
      </Selecao>
      <Campo
        name="quantidade"
        type="number"
        inputMode="numeric"
        min={0}
        step={1}
        rotulo="Quantidade"
        required
        dica="Se o sabor já está neste freezer, a quantidade é somada."
        erro={erro.quantidade}
      />
      <Button type="submit" variante="secundario" carregando={enviando} textoCarregando="Anotando…">
        Adicionar sabor
      </Button>
    </form>
  );
}
