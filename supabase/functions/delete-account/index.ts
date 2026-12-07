// Account deletion edge function.
// Verifies the caller's JWT and deletes only that user's account.
// Deleting the auth user cascades to every user-owned row: profiles, leads,
// lead_touches, stage_history, ai_logs, drafts and audit_logs.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("CORS_ORIGIN") ?? "",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
    if (!token) return jsonResp({ error: "Unauthorized" }, 401);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    // Bind the identity to the platform-verified token, never to client headers.
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);
    if (authError || !user) return jsonResp({ error: "Unauthorized" }, 401);

    const { error } = await supabase.auth.admin.deleteUser(user.id);
    if (error) return jsonResp({ error: "Account deletion failed" }, 500);

    return jsonResp({ success: true });
  } catch {
    return jsonResp({ error: "Internal server error" }, 500);
  }
});

function jsonResp(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
