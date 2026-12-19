import { demoSessionFor, updateDemoState, useDemoState, type DemoSession } from "@/lib/demo/store";
import type { UserRole } from "@/lib/domain/types";

/**
 * Sessão do utilizador. Em modo de demonstração é uma sessão local e fictícia.
 * Com o Supabase ligado, o papel (role) vem sempre do perfil no servidor, protegido por RLS —
 * o cliente nunca o define.
 */
export function useSession(): {
  session: DemoSession | null;
  startDemo: (role: UserRole) => void;
  signOut: () => void;
  updateProfile: (patch: { name: string; phone: string }) => void;
} {
  const { session } = useDemoState();
  return {
    session,
    startDemo: (role) => updateDemoState((prev) => ({ ...prev, session: demoSessionFor(role) })),
    signOut: () => updateDemoState((prev) => ({ ...prev, session: null })),
    updateProfile: (patch) =>
      updateDemoState((prev) => (prev.session ? { ...prev, session: { ...prev.session, ...patch } } : prev)),
  };
}
