export const ABAS = [
  { id: "produtos", rotulo: "Produtos" },
  { id: "freezer", rotulo: "Freezer" },
] as const;

export type Aba = (typeof ABAS)[number]["id"];

export function lerAba(valor: string | string[] | undefined): Aba {
  return ABAS.find((aba) => aba.id === valor)?.id ?? "produtos";
}
