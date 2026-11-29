"use client";

import { ActionForm, Honeypot, Input, Select, Submit, Textarea } from "./forms";
import { sendMessage, submitApplication } from "@/app/actions/public";

export function ApplyForm() {
  return (
    <ActionForm action={submitApplication} resetOnSuccess className="relative space-y-4 rounded-3xl bg-white p-6 ring-1 ring-brand/10 sm:p-8">
      <Honeypot />
      <Select
        label="I want to join as"
        name="kind"
        options={[
          { value: "volunteer", label: "Volunteer — give my time" },
          { value: "member", label: "Member — be part of the Foundation" },
        ]}
      />
      <Input label="Full name" name="name" required autoComplete="name" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" />
        <Input label="Email (optional)" name="email" type="email" autoComplete="email" />
      </div>
      <Input label="City / village" name="city" autoComplete="address-level2" />
      <Textarea label="How would you like to help? (optional)" name="message" rows={4} />
      <Submit className="w-full">Send application</Submit>
    </ActionForm>
  );
}

export function ContactForm() {
  return (
    <ActionForm action={sendMessage} resetOnSuccess className="relative space-y-4 rounded-3xl bg-white p-6 ring-1 ring-brand/10 sm:p-8">
      <Honeypot />
      <h2 className="text-xl font-bold text-brand">Send us a message</h2>
      <Input label="Name" name="name" required autoComplete="name" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" />
        <Input label="Email" name="email" type="email" autoComplete="email" />
      </div>
      <Textarea label="Message" name="message" rows={5} required />
      <Submit className="w-full">Send message</Submit>
    </ActionForm>
  );
}
