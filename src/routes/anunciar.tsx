import { createFileRoute, Link } from "@tanstack/react-router";
import { SafetyNotice } from "@/components/common/SafetyNotice";
import { SignInPrompt } from "@/components/common/SignInPrompt";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/use-session";

export const Route = createFileRoute("/anunciar")({
  head: () => ({ meta: [{ title: "Anunciar — Kwanza Imóveis" }] }),
  component: AnunciarPage,
});

function AnunciarPage() {
  const { session } = useSession();
  if (!session) {
    return <SignInPrompt description="Entre na conta para publicar um anúncio. Os anúncios passam por moderação antes de ficarem públicos." />;
  }
  return (
    <div className="container-page max-w-2xl py-8">
      <h1 className="text-2xl font-extrabold">Publicar anúncio</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        O formulário completo será ligado à tabela listings no Supabase. Os anúncios ficam em moderação até aprovação.
      </p>
      <div className="mt-4">
        <SafetyNotice variant="banner" />
      </div>
      <div className="mt-8 rounded-xl border border-dashed border-border bg-card p-8 text-center">
        <p className="text-sm text-muted-foreground">Formulário de publicação em preparação.</p>
        <Button asChild className="mt-4" variant="outline">
          <Link to="/conta">Voltar à conta</Link>
        </Button>
      </div>
    </div>
  );
}
