import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Bloco pulsando no lugar do conteúdo que está chegando. Decorativo: quem anuncia é o "Carregando…" da tela.
export function Esqueleto({ className, ...props }: ComponentProps<"div">) {
  return <div aria-hidden="true" className={cn("rounded-campo bg-borda/70 motion-safe:animate-pulse", className)} {...props} />;
}
