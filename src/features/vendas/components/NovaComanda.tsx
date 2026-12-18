"use client";

import { Plus, X } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { AbrirComandaForm } from "./AbrirComandaForm";

// "Nova comanda" abre o formulário num <dialog> nativo: a faixa de comandas fica fina e os produtos ganham espaço.
// Com sucesso, a action leva para a comanda nova e o aviso some junto com a tela.
export function NovaComanda() {
  const dialogo = useRef<HTMLDialogElement>(null);
  const fechar = () => dialogo.current?.close();
  function abrir() {
    dialogo.current?.showModal();
    // O foco vai direto ao nome, não ao botão de fechar.
    dialogo.current?.querySelector<HTMLInputElement>("input[name=identificacao]")?.focus();
  }

  return (
    <>
      <Button variante="secundario" className="shrink-0 px-4" aria-haspopup="dialog" onClick={abrir}>
        <Plus aria-hidden="true" className="size-5" />
        <span className="hidden sm:inline">Nova comanda</span>
        <span className="sr-only sm:hidden">Nova comanda</span>
      </Button>
      <dialog
        ref={dialogo}
        aria-labelledby="titulo-nova-comanda"
        // Toque fora do aviso (no fundo escurecido) volta para a venda.
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) fechar();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-modal bg-superficie p-0 text-texto shadow-elevada backdrop:bg-tinta/60 backdrop:backdrop-blur-sm open:motion-safe:animate-abrir"
      >
        <div className="flex flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="titulo-nova-comanda" className="text-2xl">
                Nova comanda
              </h2>
              <p className="text-texto-suave">Dê um nome ou número para achar a conta depois.</p>
            </div>
            <Button variante="fantasma" className="-mt-1 -mr-2 w-12 shrink-0 rounded-full px-0" aria-label="Fechar" onClick={fechar}>
              <X aria-hidden="true" className="size-5" />
            </Button>
          </div>
          <AbrirComandaForm />
        </div>
      </dialog>
    </>
  );
}
