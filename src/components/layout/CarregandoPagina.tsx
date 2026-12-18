import { Esqueleto } from "@/components/ui/Esqueleto";

// Esqueleto genérico das telas do sistema (título, números e conteúdo), mostrado na hora do clique pelo loading.tsx.
export function CarregandoPagina() {
  return (
    <div role="status" className="flex flex-col gap-6">
      <span className="sr-only">Carregando…</span>
      <div className="flex flex-col gap-2">
        <Esqueleto className="h-9 w-56 max-w-full" />
        <Esqueleto className="h-5 w-96 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Esqueleto className="h-28 rounded-card" />
        <Esqueleto className="h-28 rounded-card" />
        <Esqueleto className="h-28 rounded-card" />
      </div>
      <Esqueleto className="h-80 rounded-card" />
    </div>
  );
}
