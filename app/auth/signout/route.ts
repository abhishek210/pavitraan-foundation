import { NextResponse } from "next/server";
import { authClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/env";

export async function POST(request: Request) {
  if (supabaseConfigured) {
    const supabase = await authClient();
    await supabase.auth.signOut();
  }
  return NextResponse.redirect(new URL("/login", request.url), { status: 303 });
}
