/**
 * Origem dos dados da aplicação.
 *
 * "demo": dados fictícios guardados neste dispositivo (nenhum dado real é lido ou escrito).
 * "supabase": projecto Supabase existente do utilizador, ligado pela integração Supabase do Lovable.
 *
 * Só muda para "supabase" depois de a integração estar ligada e de o schema real ter sido
 * inspeccionado — ver docs/INTEGRACOES.md.
 */
export type DataSource = "demo" | "supabase";

export const DATA_SOURCE: DataSource = "demo";

export const isDemoMode = DATA_SOURCE === "demo";
