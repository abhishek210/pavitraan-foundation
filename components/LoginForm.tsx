"use client";

import { ActionForm, Input, Submit } from "./forms";
import { signIn } from "@/app/actions/account";

export function LoginForm() {
  return (
    <ActionForm action={signIn} className="mt-6 space-y-4 rounded-3xl bg-white p-6 ring-1 ring-brand/10">
      <Input label="Email" name="email" type="email" required autoComplete="email" />
      <Input label="Password" name="password" type="password" required autoComplete="current-password" />
      <Submit className="w-full">Sign in</Submit>
    </ActionForm>
  );
}
