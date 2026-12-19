import { NextResponse } from "next/server";
import {
  authenticateLocalAdmin,
  clearAdminSessionCookie,
  getAdminSession,
  setAdminSessionCookie,
} from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { AdminRole } from "@/lib/types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, session });
}

export async function POST(request: Request) {
  try {
    const { email, password } = (await request.json()) as {
      email?: string;
      password?: string;
    };

    if (!email?.trim() || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    // Check Supabase Auth if configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const supabaseAdmin = createSupabaseAdminClient();

    if (supabaseUrl && supabaseAnon && supabaseAdmin) {
      const { createClient } = await import("@supabase/supabase-js");
      const authClient = createClient(supabaseUrl, supabaseAnon, {
        auth: { persistSession: false },
      });
      const { data, error } = await authClient.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (!error && data.user) {
        const { data: profile } = await supabaseAdmin
          .from("admin_profiles")
          .select("role")
          .eq("user_id", data.user.id)
          .maybeSingle();

        const role = (profile?.role as AdminRole | undefined) ?? "content_editor";
        const session = {
          email: data.user.email || email.trim(),
          name:
            (data.user.user_metadata?.full_name as string | undefined) ||
            "CSA Admin",
          role,
          authMode: "supabase" as const,
        };
        await setAdminSessionCookie(session);
        return NextResponse.json({ authenticated: true, session });
      }
    }

    // Local session authentication (uses env vars or documented local dev accounts)
    const localSession = authenticateLocalAdmin(email, password);
    if (!localSession) {
      return NextResponse.json(
        { error: "Invalid administrator credentials." },
        { status: 401 }
      );
    }

    await setAdminSessionCookie(localSession);
    return NextResponse.json({ authenticated: true, session: localSession });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Authentication failed." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ authenticated: false });
}
