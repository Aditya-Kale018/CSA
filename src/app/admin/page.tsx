import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readDatabase } from "@/lib/store";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

async function AdminGate() {
  await connection();
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  const { db, storageMode } = await readDatabase();
  return (
    <AdminDashboardClient
      initialData={db}
      session={session}
      initialStorageMode={storageMode}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#090909] flex items-center justify-center text-sm font-tech text-[#92949A]">
          Loading CSA Admin Operations...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
