import { createClient } from "@supabase/supabase-js";

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env variable: ${key}`);
  return value;
}

export const supabaseAdmin = createClient(
  requireEnv("NUXT_PUBLIC_SUPABASE_URL"),
  requireEnv("NUXT_SUPABASE_SECRET_KEY"),
);

export const supabaseUser = createClient(
  requireEnv("NUXT_PUBLIC_SUPABASE_URL"),
  requireEnv("NUXT_PUBLIC_SUPABASE_KEY"),
);

export async function getTestSession() {
  const { data, error } = await supabaseUser.auth.signInWithPassword({
    email: requireEnv("TEST_USER_EMAIL"),
    password: requireEnv("TEST_USER_PASSWORD"),
  });

  if (error) throw error;
  return data.session;
}
