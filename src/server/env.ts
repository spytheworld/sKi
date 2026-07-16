type ServerEnvKey =
  | "APP_URL"
  | "SUPABASE_URL"
  | "SUPABASE_ANON_KEY"
  | "SUPABASE_SERVICE_ROLE_KEY"
  | "DATABASE_URL"
  | "AI_PROVIDER"
  | "AI_MODEL"
  | "OLLAMA_BASE_URL";

export function getServerEnv(key: ServerEnvKey): string | undefined {
  return process.env[key]?.trim() || undefined;
}

export function requireServerEnv(key: ServerEnvKey): string {
  const value = getServerEnv(key);
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export function getAppUrl(): string {
  return getServerEnv("APP_URL") ?? "http://localhost:5173";
}
