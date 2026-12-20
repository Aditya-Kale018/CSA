import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/store";

export async function GET() {
  try {
    const { db, storageMode } = await readDatabase();
    const registrationCounts = db.registrations.reduce<Record<string, number>>(
      (acc, reg) => {
        if (reg.status !== "cancelled") {
          acc[reg.eventId] = (acc[reg.eventId] || 0) + 1;
        }
        return acc;
      },
      {}
    );

    return NextResponse.json({
      storageMode,
      events: db.events,
      registrationCounts,
      team: db.team,
      secretaryVerticals: [...db.secretaryVerticals].sort(
        (a, b) => a.displayOrder - b.displayOrder
      ),
      secretaries: db.secretaries
        .filter((s) => s.published !== false)
        .sort((a, b) => a.displayOrder - b.displayOrder),
      projects: db.projects,
      gallery: db.gallery,
      resources: db.resources,
      announcements: db.announcements,
      achievements: db.achievements,
      settings: db.settings,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load data." },
      { status: 500 }
    );
  }
}
