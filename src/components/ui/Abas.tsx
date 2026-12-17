import Link from "next/link";
import { cn } from "@/lib/utils";

type AbasProps<Id extends string> = {
  /** Endereço da página; cada aba vira `caminho?aba=id`. */
  caminho: string;
  abas: readonly { id: Id; rotulo: string }[];
  atual: Id;
  /** Nome da navegação para leitor de tela ("Partes da precificação"). */
  rotulo: string;
};

// Abas como links (?aba=…): cada uma é uma página que dá para recarregar e compartilhar.
export function Abas<Id extends string>({ caminho, abas, atual, rotulo }: AbasProps<Id>) {
  return (
    <nav aria-label={rotulo} className="-mx-1 overflow-x-auto px-1 pb-1">
      <ul className="flex min-w-max gap-2">
        {abas.map((aba) => {
          const ativa = aba.id === atual;
          return (
            <li key={aba.id}>
              <Link
                href={`${caminho}?aba=${aba.id}`}
                aria-current={ativa ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-12 items-center rounded-botao px-4 font-semibold transition-colors",
                  ativa ? "bg-primaria text-superficie" : "border-2 border-borda bg-superficie text-primaria-escura hover:bg-primaria-suave",
                )}
              >
                {aba.rotulo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
