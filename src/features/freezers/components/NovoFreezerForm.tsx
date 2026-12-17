"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Campo } from "@/components/ui/Campo";
import { RetornoFormulario } from "@/components/ui/RetornoFormulario";
import type { EstadoFormulario } from "@/lib/formulario";
import { useEnvioSemReset } from "@/lib/useEnvioSemReset";
import { criarFreezer } from "../actions";

export function NovoFreezerForm({ sugestao }: { sugestao: string }) {
  const [estado, acao, enviando] = useActionState(criarFreezer, {} as EstadoFormulario);
  const { formRef, enviar, chave } = useEnvioSemReset(acao, estado, { focarAposSucesso: true });

  return (
    <form key={chave} ref={formRef} onSubmit={enviar} className="flex flex-col gap-4" noValidate>
      <RetornoFormulario estado={estado} />
      <Campo
        name="nome"
        rotulo="Nome do freezer"
        defaultValue={sugestao}
        maxLength={40}
        autoComplete="off"
        required
        dica="Ex.: Freezer 1, Freezer 2, Loja (embaixo)."
        erro={estado.campos?.nome}
      />
      <Button type="submit" variante="secundario" carregando={enviando} textoCarregando="Criando…">
        + Novo freezer
      </Button>
    </form>
  );
}
