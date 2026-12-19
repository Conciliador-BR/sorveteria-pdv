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

// Freezer de baixo, onde fica a caixa aberta à venda. "Levar para a loja" tira 1 caixa do freezer
// de cima e põe 1 neste (criado na primeira vez). Reconhecido pelo nome, sem diferenciar maiúsculas.
export const NOME_FREEZER_LOJA = "Loja (embaixo)";
export const ehFreezerDaLoja = (nome: string) => nome.trim().toLocaleLowerCase("pt-BR") === NOME_FREEZER_LOJA.toLocaleLowerCase("pt-BR");

// Menor "Freezer N" ainda livre, para a sugestão do formulário não bater num nome que já existe.
export function sugerirNomeFreezer(nomes: string[]) {
  const usados = new Set(nomes.map((nome) => nome.trim().toLocaleLowerCase("pt-BR")));
  let numero = 1;
  while (usados.has(`freezer ${numero}`)) numero += 1;
  return `Freezer ${numero}`;
}

export const rotuloOpcaoEmbalagem = (embalagem: Embalagem) => nomes[embalagem].opcao;

// "1 caixa", "12 picolés", "0 potes".
export function formatarQuantidadeFreezer(quantidade: number, embalagem: Embalagem) {
  const nome = quantidade === 1 ? nomes[embalagem].um : nomes[embalagem].varios;
  return `${quantidade} ${nome}`;
}
