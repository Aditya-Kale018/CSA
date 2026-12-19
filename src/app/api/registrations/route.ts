import crypto from "crypto";
import { NextResponse } from "next/server";
import { readDatabase, writeDatabase } from "@/lib/store";
import type { Registration, RegistrationMember } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      eventId,
      registrationType,
      teamName,
      leaderName,
      leaderEmail,
      leaderPhone,
      branch,
      year,
      prn,
      members = [],
      notes,
    } = body as {
      eventId?: string;
      registrationType?: "individual" | "team";
      teamName?: string;
      leaderName?: string;
      leaderEmail?: string;
      leaderPhone?: string;
      branch?: string;
      year?: string;
      prn?: string;
      members?: RegistrationMember[];
      notes?: string;
    };

    if (
      !eventId ||
      !leaderName?.trim() ||
      !leaderEmail?.trim() ||
      !leaderPhone?.trim() ||
      !branch?.trim() ||
      !year?.trim() ||
      !prn?.trim()
    ) {
      return NextResponse.json(
        { error: "All required participant fields must be completed." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leaderEmail.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const { db } = await readDatabase();
    const targetEvent = db.events.find((e) => e.id === eventId);
    if (!targetEvent) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }
    if (!targetEvent.registrationOpen || targetEvent.status !== "upcoming") {
      return NextResponse.json(
        { error: "Registrations are currently closed for this event." },
        { status: 400 }
      );
    }

    const cleanMembers = Array.isArray(members)
      ? members.filter((m) => m.name?.trim() && m.email?.trim())
      : [];
    const totalParticipants = 1 + cleanMembers.length;

    if (
      totalParticipants < targetEvent.teamSizeMin ||
      totalParticipants > targetEvent.teamSizeMax
    ) {
      return NextResponse.json(
        {
          error: `This event requires between ${targetEvent.teamSizeMin} and ${targetEvent.teamSizeMax} participant(s).`,
        },
        { status: 400 }
      );
    }

    if (
      targetEvent.teamSizeMax > 1 &&
      registrationType === "team" &&
      !teamName?.trim()
    ) {
      return NextResponse.json(
        { error: "Team name is required for team registrations." },
        { status: 400 }
      );
    }

    const duplicate = db.registrations.find(
      (r) =>
        r.eventId === targetEvent.id &&
        r.status !== "cancelled" &&
        (r.leaderEmail.toLowerCase() === leaderEmail.trim().toLowerCase() ||
          r.prn.toLowerCase() === prn.trim().toLowerCase())
    );
    if (duplicate) {
      return NextResponse.json(
        {
          error:
            "A registration with this email or PRN already exists for this event.",
        },
        { status: 409 }
      );
    }

    const confirmationCode = `CSA-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const newReg: Registration = {
      id: `reg-${crypto.randomUUID()}`,
      confirmationCode,
      eventId: targetEvent.id,
      eventSlug: targetEvent.slug,
      eventTitle: targetEvent.title,
      registrationType:
        targetEvent.teamSizeMax === 1
          ? "individual"
          : registrationType || "team",
      teamName: teamName?.trim() || undefined,
      leaderName: leaderName.trim(),
      leaderEmail: leaderEmail.trim(),
      leaderPhone: leaderPhone.trim(),
      branch: branch.trim(),
      year: year.trim(),
      prn: prn.trim(),
      members: cleanMembers,
      notes: notes?.trim() || undefined,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    const { storageMode } = await writeDatabase((current) => ({
      ...current,
      registrations: [newReg, ...current.registrations],
    }));

    return NextResponse.json(
      {
        registration: newReg,
        storageMode,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to submit registration.",
      },
      { status: 500 }
    );
  }
}
