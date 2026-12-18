import { IceCreamCone } from "lucide-react";
import { cn } from "@/lib/utils";
import { enderecoFoto } from "../galeria";

type FotoProdutoProps = {
  /** Sem imagem escolhida (ou sem produto), mostra um desenho neutro na mesma área. */
  produto?: { imagem: string | null; fotoId: string | null };
  /** Com o nome, o produto sem foto mostra as iniciais coloridas no lugar do desenho (cartões da venda). */
  iniciaisDe?: string;
  /** Produtos do mesmo grupo (categoria) ganham a mesma cor; sem grupo, a cor sai do nome. */
  grupo?: string;
  className?: string;
};

// Pares de fundo suave e texto escuro da paleta (contrastes em docs/design.md).
const tons = [
  "bg-primaria-suave text-primaria-escura",
  "bg-secundaria-suave text-secundaria-escura",
  "bg-sucesso-suave text-sucesso-escuro",
  "bg-acento-suave text-texto",
] as const;

function tomDe(semente: string) {
  let soma = 0;
  for (const letra of semente) soma = (soma * 31 + letra.charCodeAt(0)) % 997;
  return tons[soma % tons.length];
}

function iniciais(nome: string) {
  const palavras = nome.trim().split(/\s+/).filter((palavra) => /\p{L}/u.test(palavra[0] ?? ""));
  const letras = palavras.length > 1 ? palavras[0][0] + palavras[1][0] : (palavras[0] ?? nome).slice(0, 2);
  return letras.toUpperCase();
}

// Foto do produto nos cartões de venda, na lista e no cadastro. Decorativa: o nome do produto já aparece ao lado.
// Imagem da galeria fica inteira sobre o fundo suave; foto enviada preenche a área.
export function FotoProduto({ produto, iniciaisDe, grupo, className }: FotoProdutoProps) {
  const endereco = produto ? enderecoFoto(produto) : null;
  const comIniciais = !endereco && iniciaisDe;
  return (
    <span
      aria-hidden="true"
      className={cn(
        // O tamanho das iniciais sai daqui (text-3xl); miniaturas passam um tamanho menor no className.
        "grid aspect-[16/9] w-full place-items-center overflow-hidden text-3xl",
        comIniciais ? tomDe(grupo || iniciaisDe) : "bg-linear-135 from-primaria-suave to-acento-suave text-primaria/60",
        className,
      )}
    >
      {endereco ? (
        // eslint-disable-next-line @next/next/no-img-element -- SVG da galeria e foto já reduzida: o otimizador do Next não ajuda aqui.
        <img
          src={endereco}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className={produto?.fotoId ? "size-full object-cover" : "size-[78%] object-contain drop-shadow-sm"}
        />
      ) : comIniciais ? (
        <span className="font-titulo font-extrabold tracking-tight opacity-90">{iniciais(iniciaisDe)}</span>
      ) : (
        <IceCreamCone className="size-8" />
      )}
    </span>
  );
}
