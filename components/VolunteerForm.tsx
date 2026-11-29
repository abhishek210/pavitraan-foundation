"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { whatsappLink } from "@/data/site";
import { btnGreen } from "./ui";

const field =
  "mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

export default function VolunteerForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = [
      "Namaste Pavitraan Foundation! I would like to join as a volunteer.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(message.trim() ? [`Message: ${message.trim()}`] : []),
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand/10 sm:p-8">
      <h3 className="text-xl font-bold text-brand">Join as a Volunteer</h3>
      <p className="mt-1 text-sm text-muted">This opens WhatsApp with your details filled in.</p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="v-name" className="text-sm font-semibold text-ink">
            Name
          </label>
          <input id="v-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="v-phone" className="text-sm font-semibold text-ink">
            Phone
          </label>
          <input
            id="v-phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            pattern="[0-9+\s\-]{10,15}"
            title="Enter a valid phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={field}
            placeholder="10-digit mobile number"
          />
        </div>
        <div>
          <label htmlFor="v-message" className="text-sm font-semibold text-ink">
            Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="v-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={field}
            placeholder="How would you like to help?"
          />
        </div>
      </div>

      <button type="submit" className={`${btnGreen} mt-6 w-full`}>
        <Send className="h-5 w-5" aria-hidden />
        Send on WhatsApp
      </button>
    </form>
  );
}
