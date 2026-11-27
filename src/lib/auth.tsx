import { useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase";
import { AuthContext } from "@/lib/auth-context";

const demoMode = import.meta.env.VITE_AUTH_ENABLED === "false";

const demoUser = {
  id: "demo-user",
  aud: "authenticated",
  role: "authenticated",
  email: "demo@loopr.app",
  created_at: new Date(0).toISOString(),
  app_metadata: {},
  user_metadata: { name: "Demo User" },
} as User;

const demoSession = {
  access_token: "demo",
  token_type: "bearer",
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  refresh_token: "demo",
  user: demoUser,
} as Session;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(demoMode ? demoSession : null);
  const [loading, setLoading] = useState(!demoMode);

  useEffect(() => {
    if (demoMode) return;

    // Register the listener first so we never miss an auth event.
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setLoading(false);
    });
    // Then fetch the current session to initialise state.
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const deleteAccount = async () => {
    if (demoMode) return;
    const { error } = await supabase.functions.invoke("delete-account");
    if (error) throw error;
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        session,
        loading,
        signOut: async () => {
          if (demoMode) return;
          await supabase.auth.signOut();
        },
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
