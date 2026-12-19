import crypto from "crypto";
import { NextResponse } from "next/server";
import { canAccessSection, getAdminSession } from "@/lib/auth";
import { writeDatabase } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { CsaDatabase } from "@/lib/types";

type CollectionSection =
  | "events"
  | "registrations"
  | "team"
  | "projects"
  | "gallery"
  | "resources"
  | "announcements"
  | "achievements"
  | "messages";

const URL_FIELDS = new Set([
  "posterUrl",
  "imageUrl",
  "url",
  "githubUrl",
  "liveUrl",
  "linkedin",
  "github",
  "instagram",
  "avatarUrl",
  "instagramUrl",
  "linkedinUrl",
  "youtubeUrl",
]);

function isSafeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function validateRecordUrls(obj: Record<string, unknown>): string | null {
  for (const [key, val] of Object.entries(obj)) {
    if (URL_FIELDS.has(key) && typeof val === "string" && !isSafeUrl(val)) {
      return `Invalid URL in field "${key}". Only http(s) or relative "/" paths are allowed.`;
    }
  }
  return null;
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      section: CollectionSection | "settings";
      action: "upsert" | "delete" | "update_settings" | "update_status";
      item?: Record<string, unknown>;
      id?: string;
      status?: string;
      resolved?: boolean;
    };

    if (!body.section || !body.action) {
      return NextResponse.json(
        { error: "Missing section or action." },
        { status: 400 }
      );
    }

    if (!canAccessSection(session.role, body.section)) {
      return NextResponse.json(
        {
          error: `Role "${session.role}" does not have permission to modify "${body.section}".`,
        },
        { status: 403 }
      );
    }

    if (body.item) {
      const urlErr = validateRecordUrls(body.item);
      if (urlErr) {
        return NextResponse.json({ error: urlErr }, { status: 400 });
      }
    }

    const { db, storageMode } = await writeDatabase((current) => {
      if (body.section === "settings" && body.action === "update_settings") {
        return {
          ...current,
          settings: {
            ...current.settings,
            ...(body.item as Partial<CsaDatabase["settings"]>),
          },
        };
      }

      if (body.section === "settings") return current;
      const key = body.section as CollectionSection;

      if (body.action === "delete" && body.id) {
        return {
          ...current,
          [key]: (current[key] as Array<{ id: string }>).filter(
            (entry) => entry.id !== body.id
          ),
        };
      }

      if (body.action === "update_status" && body.id) {
        return {
          ...current,
          [key]: (
            current[key] as unknown as Array<Record<string, unknown>>
          ).map((entry) =>
            entry.id === body.id
              ? {
                  ...entry,
                  ...(body.status !== undefined ? { status: body.status } : {}),
                  ...(body.resolved !== undefined
                    ? { resolved: body.resolved }
                    : {}),
                }
              : entry
          ),
        };
      }

      if (body.action === "upsert" && body.item) {
        const incoming = { ...body.item };
        const existingList =
          current[key] as unknown as Array<Record<string, unknown>>;
        const id =
          typeof incoming.id === "string" && incoming.id.trim()
            ? incoming.id
            : `${key.slice(0, 3)}-${crypto.randomUUID().slice(0, 8)}`;

        incoming.id = id;
        if (
          (key === "events" || key === "team" || key === "projects") &&
          (!incoming.slug || typeof incoming.slug !== "string")
        ) {
          const base = String(incoming.title || incoming.name || id);
          incoming.slug = slugify(base);
        }

        const exists = existingList.some((entry) => entry.id === id);
        return {
          ...current,
          [key]: exists
            ? existingList.map((entry) =>
                entry.id === id ? { ...entry, ...incoming } : entry
              )
            : [incoming, ...existingList],
        };
      }

      return current;
    });

    return NextResponse.json({ ok: true, storageMode, data: db });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Mutation failed." },
      { status: 500 }
    );
  }
}
