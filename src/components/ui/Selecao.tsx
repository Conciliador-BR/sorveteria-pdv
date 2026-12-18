import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SelecaoProps = ComponentProps<"select"> & { rotulo: string; erro?: string };

export function Selecao({ rotulo, erro, id, className, children, ...props }: SelecaoProps) {
  const idGerado = useId();
  const idCampo = id ?? idGerado;
  const idErro = erro ? `${idCampo}-erro` : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={idCampo} className="text-sm font-semibold">
        {rotulo}
      </label>
      <select
        id={idCampo}
        aria-invalid={erro ? true : undefined}
        aria-describedby={idErro}
        className={cn(
          "min-h-12 w-full rounded-campo border border-borda-forte bg-superficie px-3.5 text-base text-texto shadow-suave transition hover:border-texto-suave focus-visible:border-primaria focus-visible:shadow-[0_0_0_4px_rgb(14_124_155/0.15)] aria-invalid:border-perigo",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {erro ? (
        <p id={idErro} className="text-sm font-medium text-perigo">
          {erro}
        </p>
      ) : null}
    </div>
  );
}
