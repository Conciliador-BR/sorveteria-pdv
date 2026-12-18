import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

type LinhaExpansivelProps = {
  /** O que aparece na linha fechada (nome, preço, selos). Fica dentro do <summary>. */
  resumo: ReactNode;
  /** Formulário de edição, mostrado ao abrir a linha. */
  children: ReactNode;
  /** Texto de ação à direita. */
  acao?: string;
};

// Linha de lista que abre a edição ali mesmo, em <details> nativo (teclado e leitor de tela sem JavaScript).
// Use várias dentro de um <Card className="overflow-hidden p-0">: as divisórias ficam entre as linhas.
export function LinhaExpansivel({ resumo, children, acao = "Editar" }: LinhaExpansivelProps) {
  return (
    <details className="group border-b border-borda last:border-b-0">
      {/* Contorno de foco para dentro: o cartão em volta corta o que passa da borda. */}
      <summary className="flex min-h-16 cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3 transition-colors focus-visible:-outline-offset-4 hover:bg-fundo group-open:bg-fundo [&::-webkit-details-marker]:hidden">
        {resumo}
        <span className="ml-auto flex items-center gap-1 text-sm font-semibold text-primaria-escura">
          {acao}
          <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <div className="border-t border-borda px-4 py-5 motion-safe:animate-entrar">{children}</div>
    </details>
  );
}
