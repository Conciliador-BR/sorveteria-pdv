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

// Abas como links (?aba=…): cada uma é uma página que dá para recarregar e compartilhar. Visual de controle segmentado.
export function Abas<Id extends string>({ caminho, abas, atual, rotulo }: AbasProps<Id>) {
  return (
    <nav aria-label={rotulo} className="-mx-1 overflow-x-auto px-1 pb-1">
      <ul className="flex w-max gap-1 rounded-botao bg-superficie p-1 shadow-suave ring-1 ring-borda">
        {abas.map((aba) => {
          const ativa = aba.id === atual;
          return (
            <li key={aba.id}>
              <Link
                href={`${caminho}?aba=${aba.id}`}
                aria-current={ativa ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-12 items-center rounded-campo px-4 font-semibold transition-colors",
                  ativa ? "bg-primaria text-superficie shadow-brilho-primaria" : "text-texto-suave hover:bg-fundo hover:text-texto",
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
