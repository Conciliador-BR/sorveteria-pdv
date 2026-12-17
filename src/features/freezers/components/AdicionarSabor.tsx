"use client";

import { useState } from "react";
import { SaborForm } from "./SaborForm";

// Abre sozinho só no freezer vazio. Depois fica como a pessoa deixou: anotar o primeiro sabor
// não fecha o formulário (nem esconde o aviso de sucesso) quando a página recarrega os dados.
export function AdicionarSabor({ freezerId, sabores, abertoNoInicio }: { freezerId: string; sabores: string[]; abertoNoInicio: boolean }) {
  const [aberto, setAberto] = useState(abertoNoInicio);
  return (
    <details className="rounded-campo border-2 border-dashed border-borda p-3" open={aberto} onToggle={(evento) => setAberto(evento.currentTarget.open)}>
      <summary className="inline-flex min-h-12 cursor-pointer items-center font-semibold text-primaria-escura">+ Adicionar sabor</summary>
      <div className="pt-3">
        <SaborForm freezerId={freezerId} sabores={sabores} />
      </div>
    </details>
  );
}
