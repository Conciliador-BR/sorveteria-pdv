import { ChartColumn } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Card } from "@/components/ui/Card";

type SecaoPainelProps = {
  titulo: string;
  descricao?: string;
  /** Quando verdadeiro, mostra `mensagemVazia` no lugar do conteúdo. */
  vazio?: boolean;
  mensagemVazia?: string;
  children: ReactNode;
};

// Bloco do painel com título e estado vazio amigável.
export function SecaoPainel({ titulo, descricao, vazio = false, mensagemVazia = "Ainda não há vendas este mês.", children }: SecaoPainelProps) {
  const idTitulo = useId();
  return (
    <section aria-labelledby={idTitulo}>
      <Card className="flex h-full flex-col gap-4 p-5">
        <div className="flex flex-col gap-0.5">
          <h2 id={idTitulo} className="text-xl">
            {titulo}
          </h2>
          {descricao ? <p className="text-sm text-texto-suave">{descricao}</p> : null}
        </div>
        {vazio ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-campo border border-dashed border-borda px-4 py-8 text-center">
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-fundo text-texto-suave ring-1 ring-borda">
              <ChartColumn className="size-6" />
            </span>
            <p className="max-w-xs text-sm text-texto-suave">{mensagemVazia}</p>
          </div>
        ) : (
          children
        )}
      </Card>
    </section>
  );
}
