import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { canAccessSection, getAdminSession } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const ALLOWED_TYPES = new Map([
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["image/webp", "webp"],
]);

const MAX_BYTES = 1_500_000;

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canAccessSection(session.role, "secretaries")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const ext = ALLOWED_TYPES.get(file.type);
    if (!ext) {
      return NextResponse.json(
        { error: "Only PNG, JPEG, or WebP images are supported." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be 1.5 MB or smaller." },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const fileName = `secretaries/${Date.now()}-${crypto
      .randomBytes(4)
      .toString("hex")}.${ext}`;

    // 1. Prefer Supabase Storage when configured
    const supabase = createSupabaseAdminClient();
    if (supabase) {
      const { error } = await supabase.storage
        .from("csa-media")
        .upload(fileName, bytes, {
          contentType: file.type,
          upsert: false,
        });
      if (!error) {
        const { data: pub } = supabase.storage
          .from("csa-media")
          .getPublicUrl(fileName);
        return NextResponse.json({ url: pub.publicUrl, storage: "supabase" });
      }
    }

    // 2. Local disk upload when running locally (non-Vercel read-only fs)
    if (!process.env.VERCEL) {
      const uploadDir = path.join(process.cwd(), "public", "uploads", "secretaries");
      await fs.mkdir(uploadDir, { recursive: true });
      const localName = `${Date.now()}-${crypto
        .randomBytes(4)
        .toString("hex")}.${ext}`;
      await fs.writeFile(path.join(uploadDir, localName), bytes);
      return NextResponse.json({
        url: `/uploads/secretaries/${localName}`,
        storage: "local-public",
      });
    }

    // 3. Validated data URL fallback when Vercel runs without Supabase Storage
    const dataUrl = `data:${file.type};base64,${bytes.toString("base64")}`;
    return NextResponse.json({ url: dataUrl, storage: "inline-data-url" });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed." },
      { status: 500 }
    );
  }
}
