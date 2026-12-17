"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Button } from "./Button";
import { RetornoFormulario } from "./RetornoFormulario";
import type { EstadoFormulario } from "@/lib/formulario";

type BotaoExcluirProps = {
  acao: (anterior: EstadoFormulario, formData: FormData) => Promise<EstadoFormulario>;
  id: string;
  /** Texto do primeiro botão ("Excluir insumo", "Tirar da ficha"). */
  rotulo: string;
  /** Nome para leitor de tela quando o texto visível é curto. Comece pelo texto visível ("Tirar da ficha: Leite"). */
  nomeAcessivel?: string;
  /** Pergunta mostrada junto do "Confirmar", dizendo o que será apagado ("Excluir Freezer 1 e os 3 sabores dele?"). */
  pergunta?: string;
};

// Exclusão em dois toques: o primeiro pede confirmação, o segundo envia.
export function BotaoExcluir({ acao, id, rotulo, nomeAcessivel, pergunta }: BotaoExcluirProps) {
  const [estado, enviar, enviando] = useActionState(acao, {} as EstadoFormulario);
  const [confirmando, setConfirmando] = useState(false);
  const confirmarRef = useRef<HTMLButtonElement>(null);

  // O botão que tinha o foco sai da tela: o foco passa para o "Confirmar".
  useEffect(() => {
    if (confirmando) confirmarRef.current?.focus();
  }, [confirmando]);

  return (
    <form action={enviar} className="flex flex-col gap-2">
      <RetornoFormulario estado={estado} />
      <input type="hidden" name="id" value={id} />
      {confirmando ? (
        <div className="flex flex-col gap-2">
          {pergunta ? <p className="font-semibold">{pergunta}</p> : null}
          <div className="flex flex-wrap gap-2">
            <Button ref={confirmarRef} type="submit" variante="perigo" carregando={enviando} textoCarregando="Salvando…">
              Confirmar
            </Button>
            <Button variante="fantasma" onClick={() => setConfirmando(false)}>
              Manter
            </Button>
          </div>
        </div>
      ) : (
        <Button variante="fantasma" className="self-start text-perigo" aria-label={nomeAcessivel} onClick={() => setConfirmando(true)}>
          {rotulo}
        </Button>
      )}
    </form>
  );
}
