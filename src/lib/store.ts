import { promises as fs } from "fs";
import path from "path";
import type { CsaDatabase } from "./types";
import { SEED_DATABASE } from "./seed-data";
import {
  createSupabaseAdminClient,
  hasSupabaseServiceConfig,
} from "./supabase/server";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "csa-db.json");

export type StorageMode = "supabase" | "local-json";

export function getStorageMode(): StorageMode {
  return hasSupabaseServiceConfig() ? "supabase" : "local-json";
}

async function ensureLocalFile(): Promise<CsaDatabase> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<CsaDatabase>;
    return {
      ...SEED_DATABASE,
      ...parsed,
      settings: {
        ...SEED_DATABASE.settings,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    await fs.writeFile(
      DATA_FILE,
      JSON.stringify(SEED_DATABASE, null, 2),
      "utf8"
    );
    return structuredClone(SEED_DATABASE);
  }
}

export async function readDatabase(): Promise<{
  db: CsaDatabase;
  storageMode: StorageMode;
}> {
  const supabase = createSupabaseAdminClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("csa_state")
        .select("payload")
        .eq("id", "primary")
        .maybeSingle();

      if (!error && data?.payload) {
        return {
          db: {
            ...SEED_DATABASE,
            ...(data.payload as Partial<CsaDatabase>),
          },
          storageMode: "supabase",
        };
      }

      if (!error && !data) {
        await supabase.from("csa_state").upsert({
          id: "primary",
          payload: SEED_DATABASE,
        });
        return {
          db: structuredClone(SEED_DATABASE),
          storageMode: "supabase",
        };
      }
    } catch {
      // Fall through only if Supabase table hasn't been initialized yet;
      // local JSON fallback keeps operations functional and reports storageMode honestly.
    }
  }

  const db = await ensureLocalFile();
  return { db, storageMode: "local-json" };
}

export async function writeDatabase(
  updater: (current: CsaDatabase) => CsaDatabase
): Promise<{ db: CsaDatabase; storageMode: StorageMode }> {
  const { db: current, storageMode } = await readDatabase();
  const next = updater(structuredClone(current));

  if (storageMode === "supabase") {
    const supabase = createSupabaseAdminClient();
    if (!supabase) {
      throw new Error("Supabase configuration unavailable during write.");
    }
    const { error } = await supabase
      .from("csa_state")
      .upsert({
        id: "primary",
        payload: next,
        updated_at: new Date().toISOString(),
      });
    if (error) {
      throw new Error(`Supabase write failed: ${error.message}`);
    }
    return { db: next, storageMode: "supabase" };
  }

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(next, null, 2), "utf8");
  return { db: next, storageMode: "local-json" };
}
