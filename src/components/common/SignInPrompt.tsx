import { Link } from "@tanstack/react-router";
import { LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";

import { EmptyState } from "./EmptyState";

export function SignInPrompt({ description }: { description: string }) {
  return (
    <div className="container-page py-10">
      <EmptyState
        icon={LogIn}
        title="Entre na sua conta"
        description={description}
        action={
          <Button asChild className="h-11">
            <Link to="/entrar">Entrar ou criar conta</Link>
          </Button>
        }
      />
    </div>
  );
}
