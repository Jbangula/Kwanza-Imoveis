import { createFileRoute } from "@tanstack/react-router";
import { SafetyNotice } from "@/components/common/SafetyNotice";

export const Route = createFileRoute("/planos")({
  head: () => ({ meta: [{ title: "Planos — Kwanza Imóveis" }] }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-extrabold">Planos e destaques</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Os planos comerciais serão ligados às tabelas plans e payments no Supabase.
      </p>
      <div className="mt-4">
        <SafetyNotice variant="banner" />
      </div>
    </div>
  );
}
