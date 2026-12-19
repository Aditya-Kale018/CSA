import { NextResponse } from "next/server";
import { canAccessSection, getAdminSession } from "@/lib/auth";
import { readDatabase } from "@/lib/store";

function csvCell(value: unknown): string {
  let raw = String(value ?? "");
  // Prevent CSV spreadsheet formula injection
  if (/^[=+\-@\t\r]/.test(raw)) {
    raw = `'${raw}`;
  }
  if (/[",\n\r]/.test(raw)) {
    return `"${raw.replace(/"/g, '""')}"`;
  }
  return raw;
}

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canAccessSection(session.role, "registrations")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId");

  const { db } = await readDatabase();
  const rows = eventId
    ? db.registrations.filter((r) => r.eventId === eventId)
    : db.registrations;

  const headers = [
    "Confirmation Code",
    "Event",
    "Registration Type",
    "Team Name",
    "Leader Name",
    "Leader Email",
    "Leader Phone",
    "Branch",
    "Year",
    "PRN",
    "Additional Members",
    "Status",
    "Submitted At",
  ];

  const lines = [
    headers.map(csvCell).join(","),
    ...rows.map((r) =>
      [
        r.confirmationCode,
        r.eventTitle,
        r.registrationType,
        r.teamName || "-",
        r.leaderName,
        r.leaderEmail,
        r.leaderPhone,
        r.branch,
        r.year,
        r.prn,
        r.members
          .map((m) => `${m.name} (${m.email}${m.prn ? ` / ${m.prn}` : ""})`)
          .join("; "),
        r.status,
        r.createdAt,
      ]
        .map(csvCell)
        .join(",")
    ),
  ];

  const filename = eventId
    ? `csa-registrations-${eventId}.csv`
    : "csa-all-registrations.csv";

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
