import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/LoginForm";
import { Container } from "@/components/site";
import { currentProfile, homeFor } from "@/lib/auth";
import { supabaseConfigured } from "@/lib/env";

export const metadata: Metadata = { title: "Login | Pavitraan Foundation", robots: { index: false } };

export default async function LoginPage() {
  const me = await currentProfile();
  if (me) redirect(homeFor(me.role));
  return (
    <Container className="max-w-md py-16">
      <h1 className="text-3xl font-bold text-brand">Login</h1>
      <p className="mt-2 text-muted">For members, coordinators and the office team.</p>
      {supabaseConfigured ? (
        <LoginForm />
      ) : (
        <p className="mt-6 rounded-2xl bg-accent-light p-4 text-brand-dark">Login is not set up yet.</p>
      )}
      <p className="mt-6 text-sm text-muted">Forgot your password? Please contact the office — an admin can reset it for you.</p>
    </Container>
  );
}
