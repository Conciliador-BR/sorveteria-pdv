import type { ReactNode } from "react";
import type { ItemMenu } from "@/features/auth/menu";
import { iniciaisDoNome } from "@/lib/utils";
import { ListaMenu } from "./ListaMenu";
import { Marca } from "./Marca";
import { MenuCelular } from "./MenuCelular";

type AppShellProps = {
  /** Nome da loja no menu (já com o padrão aplicado quando o dono não definiu). */
  nomeLoja: string;
  nome: string;
  papel: string;
  itens: ItemMenu[];
  /** Ação de sair (formulário do servidor), recebida pronta para o shell não conhecer a autenticação. */
  acaoSair: ReactNode;
  children: ReactNode;
};

function Avatar({ nome }: { nome: string }) {
  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-135 from-acento to-secundaria font-titulo font-bold text-texto">
      {iniciaisDoNome(nome)}
    </span>
  );
}

// Área logada: menu lateral claro a partir de 1024 px, com quem está logado e "Sair" no pé.
// Abaixo disso, barra superior com o botão da gaveta, a marca e o "Sair".
export function AppShell({ nomeLoja, nome, papel, itens, acaoSair, children }: AppShellProps) {
  return (
    <div className="flex flex-1">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-botao bg-primaria px-4 py-3 font-semibold text-superficie focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>

      <aside className="sticky top-0 hidden h-dvh w-68 shrink-0 flex-col gap-6 border-r border-borda bg-superficie px-3 py-5 lg:flex">
        <Marca nome={nomeLoja} className="px-2" />
        <nav aria-label="Menu principal" className="-mx-1 flex-1 overflow-y-auto overscroll-contain px-1">
          <ListaMenu itens={itens} />
        </nav>
        <div className="flex flex-col gap-3 rounded-card bg-fundo p-3 ring-1 ring-borda [&_button]:w-full">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar nome={nome} />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-semibold">{nome}</p>
              <p className="text-sm text-texto-suave">{papel}</p>
            </div>
          </div>
          {acaoSair}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex min-h-16 items-center gap-2 border-b border-borda bg-superficie/90 px-3 py-2 backdrop-blur-md lg:hidden">
          <MenuCelular itens={itens} nomeLoja={nomeLoja} />
          <Marca nome={nomeLoja} className="min-w-0 text-base [&>span:first-child]:size-9" />
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <span className="hidden sm:block">
              <Avatar nome={nome} />
            </span>
            {acaoSair}
          </div>
        </header>

        {/* Cada bloco novo da página (esqueleto ou conteúdo que chegou) entra com um fade curto. */}
        <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col gap-6 p-4 outline-none motion-safe:*:animate-aparecer md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
