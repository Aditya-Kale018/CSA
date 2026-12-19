"use client";

import React, { useState } from "react";
import { CheckCircle2, Plus, Trash2, Loader2, Lock } from "lucide-react";
import type { EventItem, Registration, RegistrationMember } from "@/lib/types";
import { useToast } from "@/components/ui/ToastProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function EventRegistrationForm({ event }: { event: EventItem }) {
  const { pushToast } = useToast();
  const isTeamEvent = event.teamSizeMax > 1;
  const [registrationType, setRegistrationType] = useState<"individual" | "team">(
    event.teamSizeMin > 1 ? "team" : "individual"
  );
  const [teamName, setTeamName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [branch, setBranch] = useState("Computer Engineering");
  const [year, setYear] = useState("SY");
  const [prn, setPrn] = useState("");
  const [notes, setNotes] = useState("");
  const [members, setMembers] = useState<RegistrationMember[]>(() => {
    const initialExtra = Math.max(0, event.teamSizeMin - 1);
    return Array.from({ length: initialExtra }, () => ({
      name: "",
      email: "",
      prn: "",
    }));
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<Registration | null>(null);

  if (!event.registrationOpen || event.status !== "upcoming") {
    return (
      <div className="rounded-2xl bg-[#17191D] border border-white/10 p-6 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-tech uppercase tracking-wider text-[#92949A]">
          <Lock className="w-4 h-4 text-[#F15A24]" />
          Registrations Closed
        </div>
        <p className="text-sm text-[#92949A] leading-relaxed">
          {event.status === "completed"
            ? "This event has concluded. Check the schedule, results, and gallery archive on this page."
            : "Registrations are currently closed for this event."}
        </p>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/35 p-6 space-y-4">
        <div className="flex items-center gap-2.5 text-emerald-300">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-display font-bold text-lg">
            Registration Confirmed
          </span>
        </div>
        <div className="rounded-xl bg-[#090909]/80 border border-white/10 p-4 space-y-2 text-xs">
          <p className="font-tech text-[#92949A]">CONFIRMATION CODE</p>
          <p className="font-tech text-xl font-bold text-[#F15A24] tracking-wider">
            {confirmed.confirmationCode}
          </p>
          <p className="text-[#F4F1EC] pt-1">
            {confirmed.leaderName} ({confirmed.prn})
            {confirmed.teamName ? ` · Team: ${confirmed.teamName}` : ""}
          </p>
          <p className="text-[#92949A]">
            Event: {confirmed.eventTitle} · Status: {confirmed.status}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmed(null)}
          className="text-xs font-tech uppercase tracking-wider text-[#F4F1EC] underline"
        >
          Register Another Entry
        </button>
      </div>
    );
  }

  const maxAdditional = Math.max(0, event.teamSizeMax - 1);
  const minAdditional = Math.max(0, event.teamSizeMin - 1);

  const addMember = () => {
    if (members.length >= maxAdditional) return;
    setMembers((prev) => [...prev, { name: "", email: "", prn: "" }]);
  };

  const removeMember = (idx: number) => {
    if (members.length <= minAdditional) return;
    setMembers((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateMember = (
    idx: number,
    field: keyof RegistrationMember,
    value: string
  ) => {
    setMembers((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event.id,
          registrationType: isTeamEvent ? registrationType : "individual",
          teamName: registrationType === "team" ? teamName : undefined,
          leaderName,
          leaderEmail,
          leaderPhone,
          branch,
          year,
          prn,
          members: registrationType === "team" ? members : [],
          notes,
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || "Could not complete registration.");
      }
      setConfirmed(payload.registration);
      pushToast({
        kind: "success",
        title: "Registration Confirmed",
        description: `Code: ${payload.registration.confirmationCode}`,
      });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Registration submission failed.";
      setError(msg);
      pushToast({
        kind: "error",
        title: "Registration Error",
        description: msg,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#17191D] border border-white/10 p-6 space-y-5"
    >
      <div>
        <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#F15A24]">
          Live Event Registration
        </p>
        <h3 className="font-display text-xl font-bold text-[#F4F1EC] mt-1">
          Reserve your spot
        </h3>
      </div>

      {isTeamEvent && event.teamSizeMin === 1 && (
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#090909] border border-white/10">
          {(["individual", "team"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setRegistrationType(type)}
              className={`py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${
                registrationType === type
                  ? "bg-[#F15A24] text-[#090909]"
                  : "text-[#92949A] hover:text-[#F4F1EC]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      )}

      {registrationType === "team" && isTeamEvent && (
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            Team Name *
          </label>
          <input
            required
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="e.g. Binary Builders"
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            {registrationType === "team" ? "Team Lead Name *" : "Full Name *"}
          </label>
          <input
            required
            value={leaderName}
            onChange={(e) => setLeaderName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            College / Personal Email *
          </label>
          <input
            required
            type="email"
            value={leaderEmail}
            onChange={(e) => setLeaderEmail(e.target.value)}
            placeholder="name@vit.edu"
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            required
            value={leaderPhone}
            onChange={(e) => setLeaderPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            PRN / Roll Number *
          </label>
          <input
            required
            value={prn}
            onChange={(e) => setPrn(e.target.value)}
            placeholder="e.g. 12410XXX"
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            Branch *
          </label>
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          >
            <option>Computer Engineering</option>
            <option>Information Technology</option>
            <option>AI &amp; Data Science</option>
            <option>CS (AI &amp; ML)</option>
            <option>CS (Software Engineering)</option>
            <option>E&amp;TC / Other Engineering</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
            Academic Year *
          </label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
          >
            <option value="FY">First Year (FY)</option>
            <option value="SY">Second Year (SY)</option>
            <option value="TY">Third Year (TY)</option>
            <option value="BTech">Final Year (BTech)</option>
          </select>
        </div>
      </div>

      {/* Team Members */}
      {registrationType === "team" && isTeamEvent && (
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F4F1EC]">
              Teammates ({members.length} / {maxAdditional} max additional)
            </span>
            {members.length < maxAdditional && (
              <button
                type="button"
                onClick={addMember}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F15A24] hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> Add Member
              </button>
            )}
          </div>
          {members.map((m, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#090909] border border-white/10 p-3 space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px] font-tech text-[#92949A]">
                <span>MEMBER {idx + 2}</span>
                {members.length > minAdditional && (
                  <button
                    type="button"
                    onClick={() => removeMember(idx)}
                    aria-label="Remove teammate"
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  required
                  value={m.name}
                  onChange={(e) => updateMember(idx, "name", e.target.value)}
                  placeholder="Full Name"
                  className="rounded-lg bg-[#17191D] border border-white/10 px-3 py-2 text-xs text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
                />
                <input
                  required
                  type="email"
                  value={m.email}
                  onChange={(e) => updateMember(idx, "email", e.target.value)}
                  placeholder="Email"
                  className="rounded-lg bg-[#17191D] border border-white/10 px-3 py-2 text-xs text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
                />
                <input
                  required
                  value={m.prn}
                  onChange={(e) => updateMember(idx, "prn", e.target.value)}
                  placeholder="PRN"
                  className="rounded-lg bg-[#17191D] border border-white/10 px-3 py-2 text-xs text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div>
        <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
          Optional Note / Track Preference
        </label>
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Anything the organizers should know..."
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
        className="w-full rounded-xl bg-[#F15A24] hover:bg-[#ff6e3a] disabled:opacity-60 text-[#090909] font-semibold text-sm py-3 transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Registration...</span>
          </>
        ) : (
          <span>Confirm Registration</span>
        )}
      </MagneticButton>
    </form>
  );
}
