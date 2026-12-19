import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { SignInPrompt } from "@/components/common/SignInPrompt";
import { useSession } from "@/hooks/use-session";

export const Route = createFileRoute("/conta")({
  component: ContaLayout,
});

function ContaLayout() {
  const { session } = useSession();
  if (!session) {
    return <SignInPrompt description="Entre na conta para gerir anúncios, favoritos e mensagens." />;
  }
  const link = "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground";
  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-extrabold">A minha conta</h1>
      <p className="mt-1 text-sm text-muted-foreground">{session.name} · {session.role}</p>
      <nav className="mt-6 flex flex-wrap gap-2 border-b border-border pb-3">
        <Link to="/conta" className={link} activeOptions={{ exact: true }}>Resumo</Link>
        <Link to="/conta/favoritos" className={link}>Favoritos</Link>
        <Link to="/conta/mensagens" className={link}>Mensagens</Link>
        <Link to="/conta/anuncios" className={link}>Meus anúncios</Link>
      </nav>
      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
}
