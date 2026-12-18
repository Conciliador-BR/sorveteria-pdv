import { Esqueleto } from "@/components/ui/Esqueleto";

const cartoes = Array.from({ length: 12 }, (_, indice) => indice);

// Esqueleto da tela de vendas no mesmo desenho dela: comandas, busca, categorias e grade à esquerda; cupom à direita.
export function CarregandoPdv() {
  return (
    <div
      role="status"
      className="grid gap-4 md:min-h-0 md:flex-1 md:grid-cols-[minmax(0,1fr)_22rem] md:grid-rows-[minmax(0,1fr)] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_26rem]"
    >
      <span className="sr-only">Carregando…</span>
      <div className="flex min-w-0 flex-col gap-3 md:min-h-0">
        <Esqueleto className="h-12 rounded-botao" />
        <Esqueleto className="h-13 rounded-botao" />
        <div className="flex gap-2">
          <Esqueleto className="h-12 w-24 rounded-full" />
          <Esqueleto className="h-12 w-28 rounded-full" />
          <Esqueleto className="h-12 w-24 rounded-full" />
        </div>
        <div className="grid min-h-0 flex-1 auto-rows-max grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-3 overflow-hidden">
          {cartoes.map((indice) => (
            <Esqueleto key={indice} className="h-48 rounded-card xl:h-52" />
          ))}
        </div>
      </div>
      <Esqueleto className="h-96 rounded-card md:h-full" />
    </div>
  );
}
