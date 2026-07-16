import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const signIn = async () => {
    const supabase = getSupabaseClient();
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    navigate({ to: "/training" });
  };

  const signUp = async () => {
    const supabase = getSupabaseClient();
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.signUp({ email, password });
    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Check your email to confirm your account, then sign in.");
  };

  const signInWithGoogle = async () => {
    const supabase = getSupabaseClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/training`,
      },
    });

    if (error) setMessage(error.message);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col gap-5 px-6 py-20">
      <div>
        <div className="text-xs uppercase tracking-[0.25em] text-primary">Account</div>
        <h1 className="mt-3 font-display text-5xl">Sign in to sKi</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Your sessions and messages need an account so the backend can save them safely.
        </p>
      </div>

      {!isSupabaseConfigured && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          Supabase Auth is not configured yet. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
          to your `.env`, then restart the dev server.
        </div>
      )}

      <button
        onClick={signInWithGoogle}
        disabled={!isSupabaseConfigured}
        className="h-11 rounded-full border border-border text-sm font-medium hover:border-primary"
      >
        Continue with Google
      </button>

      <div className="grid gap-3">
        <input
          className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-primary"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-primary"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={signIn}
          disabled={loading || !isSupabaseConfigured}
          className="h-11 rounded-full bg-primary text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          Sign in
        </button>
        <button
          onClick={signUp}
          disabled={loading || !isSupabaseConfigured}
          className="h-11 rounded-full border border-border text-sm font-medium disabled:opacity-50"
        >
          Create account
        </button>
      </div>

      {message && <p className="text-sm text-muted-foreground">{message}</p>}
    </div>
  );
}
