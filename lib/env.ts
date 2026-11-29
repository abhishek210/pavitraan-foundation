export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
};

/** False until Supabase keys are set — the public site then falls back to data/site.ts */
export const supabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey && env.serviceRoleKey);
