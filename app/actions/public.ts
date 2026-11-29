"use server";

import { supabaseConfigured } from "@/lib/env";
import { db } from "@/lib/supabase/admin";
import { fail, isEmail, isPhone, ok, oneOf, opt, str, type FormState } from "@/lib/forms";

/** Hidden "website" field: bots fill it, people don't */
const isBot = (fd: FormData) => str(fd, "website") !== "";

export async function submitApplication(_: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return ok("Thank you!");
  if (!supabaseConfigured) return fail("Applications are not open yet. Please contact us on WhatsApp.");
  const name = str(fd, "name", 120);
  const phone = str(fd, "phone", 20);
  const email = str(fd, "email", 200).toLowerCase();
  if (name.length < 2) return fail("Please enter your name.");
  if (!isPhone(phone)) return fail("Please enter a valid phone number.");
  if (email && !isEmail(email)) return fail("Please enter a valid email address.");
  const { error } = await db().from("applications").insert({
    kind: oneOf(fd, "kind", ["volunteer", "member"] as const, "volunteer"),
    name,
    phone,
    email: email || null,
    city: opt(fd, "city", 120),
    message: opt(fd, "message", 2000),
  });
  if (error) return fail("Something went wrong. Please try again or contact us on WhatsApp.");
  return ok("Thank you! We have received your application and will contact you soon.");
}

export async function sendMessage(_: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return ok("Thank you!");
  if (!supabaseConfigured) return fail("Please contact us on WhatsApp or email for now.");
  const name = str(fd, "name", 120);
  const message = str(fd, "message", 3000);
  const email = str(fd, "email", 200).toLowerCase();
  const phone = str(fd, "phone", 20);
  if (name.length < 2) return fail("Please enter your name.");
  if (message.length < 5) return fail("Please write a message.");
  if (!email && !phone) return fail("Please give a phone number or email so we can reply.");
  if (email && !isEmail(email)) return fail("Please enter a valid email address.");
  if (phone && !isPhone(phone)) return fail("Please enter a valid phone number.");
  const { error } = await db().from("messages").insert({ name, message, email: email || null, phone: phone || null });
  if (error) return fail("Something went wrong. Please try again.");
  return ok("Thank you! Your message has been sent. We will get back to you soon.");
}
