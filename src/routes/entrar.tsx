import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthShell } from "@/components/common/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/common/Field";
import { useSession } from "@/hooks/use-session";

export const Route = createFileRoute("/entrar")({
  head: () => ({ meta: [{ title: "Entrar — Kwanza Imóveis" }] }),
  component: EntrarPage,
});

function EntrarPage() {
  const { session, startDemo, signOut } = useSession();

  if (session) {
    return (
      <AuthShell title="Sessão activa" description={`Ligado como ${session.name} (${session.role}).`}>
        <Button type="button" variant="outline" onClick={signOut} className="w-full">
          Terminar sessão
        </Button>
        <Button asChild className="mt-3 w-full">
          <Link to="/conta">Ir para a conta</Link>
        </Button>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Entrar" description="Autenticação real será ligada ao Supabase. Por agora pode explorar em modo de demonstração."
    >
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Field id="email" label="E-mail" required>
          <Input id="email" type="email" autoComplete="email" disabled placeholder="sera@activado.ao" />
        </Field>
        <Field id="password" label="Palavra-passe" required>
          <Input id="password" type="password" autoComplete="current-password" disabled />
        </Field>
        <Button type="submit" className="w-full" disabled>
          Entrar (em breve)
        </Button>
      </form>
      <div className="mt-6 space-y-2 border-t border-border pt-6">
        <p className="text-sm font-medium">Explorar em demonstração</p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={() => startDemo("utilizador")}>
            Utilizador
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => startDemo("agente")}>
            Agente
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => startDemo("moderador")}>
            Moderador
          </Button>
        </div>
      </div>
    </AuthShell>
  );
}
