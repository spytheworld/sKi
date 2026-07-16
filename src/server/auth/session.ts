import { requireServerEnv } from "../env";

export type AuthUser = {
  id: string;
  email?: string;
};

export async function getUserFromAccessToken(accessToken: string): Promise<AuthUser | null> {
  const url = requireServerEnv("SUPABASE_URL").replace(/\/$/, "");
  const anonKey = requireServerEnv("SUPABASE_ANON_KEY");

  const response = await fetch(`${url}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (response.status === 401) return null;
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Supabase auth lookup failed: ${text || response.statusText}`);
  }

  const payload = (await response.json()) as { id: string; email?: string };
  return { id: payload.id, email: payload.email };
}

export function requireAuthUser(user: AuthUser | null): AuthUser {
  if (!user) {
    throw new Error("You must be signed in to do this.");
  }
  return user;
}
