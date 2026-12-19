import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/use-session";

export const Route = createFileRoute("/conta/")({
  component: ContaIndex,
});

function ContaIndex() {
  const { session, signOut } = useSession();
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Sessão de demonstração local. A autenticação real será ligada ao Supabase (profiles).
      </p>
      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link to="/anunciar">Publicar anúncio</Link>
        </Button>
        <Button type="button" variant="outline" onClick={signOut}>
          Terminar sessão
        </Button>
      </div>
      {session ? (
        <p className="text-xs text-muted-foreground">Papel actual: {session.role} (definido só em modo demo local).</p>
      ) : null}
    </div>
  );
}
