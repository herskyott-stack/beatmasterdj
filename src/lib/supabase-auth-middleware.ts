import { createMiddleware } from "@tanstack/react-start";

// Sends the signed-in user's access token with every server-function call, the way
// supabase.functions.invoke() did, so server functions can act as the caller.
// The client is imported lazily to keep src/start.ts free of module-scope side effects.
export const attachSupabaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return next(token ? { headers: { Authorization: `Bearer ${token}` } } : {});
  },
);
