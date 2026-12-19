import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { SearchX, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

import { EmptyState } from "./EmptyState";

/** Estado de erro reutilizado pelas páginas com loader. */
export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="container-page py-12">
      <EmptyState
        icon={TriangleAlert}
        title="Não foi possível carregar"
        description="Verifique a sua ligação à internet e tente novamente."
        action={
          <Button
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Tentar novamente
          </Button>
        }
      />
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="container-page py-12">
      <EmptyState
        icon={SearchX}
        title="Não encontrámos esta página"
        description="O anúncio pode ter sido removido ou o endereço está incorrecto."
        action={
          <Button asChild>
            <Link to="/anuncios">Ver anúncios</Link>
          </Button>
        }
      />
    </div>
  );
}
