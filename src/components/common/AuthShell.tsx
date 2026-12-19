import type { ReactNode } from "react";

import { isDemoMode } from "@/lib/backend";

import { DemoNotice } from "./DemoNotice";

export function AuthShell({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <div className="container-page max-w-md py-10">
      <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      {isDemoMode ? (
        <div className="mt-5">
          <DemoNotice title="Contas reais ainda não disponíveis">
            O registo e a entrada com e-mail funcionam quando a base de dados do projecto estiver ligada. Até lá, nenhum
            e-mail ou palavra-passe é enviado ou guardado.
          </DemoNotice>
        </div>
      ) : null}
      <div className="mt-6">{children}</div>
    </div>
  );
}

export const AUTH_UNAVAILABLE = "A autenticação ainda não está ligada. Use o modo de demonstração para explorar a conta.";
