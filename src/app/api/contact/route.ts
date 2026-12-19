import crypto from "crypto";
import { NextResponse } from "next/server";
import { writeDatabase } from "@/lib/store";
import type { ContactMessage } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body as Partial<ContactMessage>;

    if (
      !name?.trim() ||
      !email?.trim() ||
      !subject?.trim() ||
      !message?.trim()
    ) {
      return NextResponse.json(
        { error: "All contact fields are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (
      name.trim().length > 120 ||
      subject.trim().length > 200 ||
      message.trim().length > 4000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed character limit." },
        { status: 400 }
      );
    }

    const entry: ContactMessage = {
      id: `msg-${crypto.randomUUID()}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
      resolved: false,
    };

    const { storageMode } = await writeDatabase((current) => ({
      ...current,
      messages: [entry, ...current.messages],
    }));

    return NextResponse.json({ message: entry, storageMode }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to send message.",
      },
      { status: 500 }
    );
  }
}
