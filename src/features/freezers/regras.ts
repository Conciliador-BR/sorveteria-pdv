// Teto da quantidade anotada, também nas somas feitas no banco (−/+ e sabor repetido).
export const QUANTIDADE_MAXIMA = 100_000;

export const EMBALAGENS = ["caixa", "pote", "picole", "unidade"] as const;
export type Embalagem = (typeof EMBALAGENS)[number];

const nomes: Record<Embalagem, { um: string; varios: string; opcao: string }> = {
  caixa: { um: "caixa", varios: "caixas", opcao: "Caixa ou balde de massa" },
  pote: { um: "pote", varios: "potes", opcao: "Pote (ex.: 250 ml do iFood)" },
  picole: { um: "picolé", varios: "picolés", opcao: "Picolé" },
  unidade: { um: "unidade", varios: "unidades", opcao: "Outra unidade" },
};

export const rotuloOpcaoEmbalagem = (embalagem: Embalagem) => nomes[embalagem].opcao;

// "1 caixa", "12 picolés", "0 potes".
export function formatarQuantidadeFreezer(quantidade: number, embalagem: Embalagem) {
  const nome = quantidade === 1 ? nomes[embalagem].um : nomes[embalagem].varios;
  return `${quantidade} ${nome}`;
}
