"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactFormClient() {
  const { pushToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (sent) {
    return (
      <div className="rounded-3xl bg-emerald-500/10 border border-emerald-500/35 p-8 space-y-3">
        <div className="flex items-center gap-2.5 text-emerald-300">
          <CheckCircle2 className="w-5 h-5" />
          <h3 className="font-display text-xl font-bold">Message Sent</h3>
        </div>
        <p className="text-sm text-[#F4F1EC]/85">
          Your inquiry has been stored in the CSA Admin inbox. Thank you for
          reaching out!
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setSubject("");
            setMessage("");
          }}
          className="text-xs font-tech uppercase tracking-wider text-[#F15A24] underline"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || "Failed to send message.");
      setSent(true);
      pushToast({
        kind: "success",
        title: "Inquiry Received",
        description: "CSA committee administrators can view your message.",
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Could not send message.";
      setError(msg);
      pushToast({ kind: "error", title: "Send Failed", description: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-[#17191D] border border-white/10 p-7 sm:p-9 space-y-5"
    >
      <div>
        <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
          Direct Inquiry
        </p>
        <h3 className="font-display text-2xl font-bold text-[#F4F1EC] mt-1">
          Send us a note
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            Email *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
          Subject *
        </label>
        <input
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Sponsorship, speaker session, event query..."
          className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
          Message *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message for CSA VIT Pune..."
          className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}

      <MagneticButton
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-[#F15A24] hover:bg-[#ff6e3a] text-[#090909] font-semibold text-sm py-3"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <span>Send Message</span>
        )}
      </MagneticButton>
    </form>
  );
}
