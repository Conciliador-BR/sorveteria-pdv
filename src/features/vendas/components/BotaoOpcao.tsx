import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type BotaoOpcaoProps = Omit<ComponentProps<"button">, "type"> & { selecionado: boolean };

// Card grande de escolha (forma de pagamento, tipo de cartão, bandeira). Leitor de tela ouve "pressionado";
// quem vê nota a borda azul, o fundo suave e a marca de conferido (não só a cor).
export function BotaoOpcao({ selecionado, className, children, ...props }: BotaoOpcaoProps) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      className={cn(
        "relative flex min-h-16 flex-col items-center justify-center gap-1 rounded-card border-2 px-4 py-3 text-xl font-semibold shadow-suave transition",
        "active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100",
        selecionado ? "border-primaria bg-primaria-suave text-primaria-escura" : "border-borda bg-superficie text-texto hover:border-primaria/50 hover:bg-primaria-suave/40",
        className,
      )}
      {...props}
    >
      {selecionado ? (
        <span aria-hidden="true" className="absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-primaria text-superficie motion-safe:animate-saltar">
          <Check className="size-3.5" strokeWidth={3} />
        </span>
      ) : null}
      {children}
    </button>
  );
}
