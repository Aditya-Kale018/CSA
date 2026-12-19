"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Loader2, ArrowLeft } from "lucide-react";
import { CSALogoMark } from "@/components/brand/CSALogoMark";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { pushToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || "Sign in failed.");
      }
      pushToast({
        kind: "success",
        title: "Signed in to CSA Admin",
        description: `Role: ${payload.session.role}`,
      });
      router.push("/admin");
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Authentication failed.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090909] swiss-grid-bg flex items-center justify-center p-5">
      <div className="w-full max-w-4xl rounded-3xl overflow-hidden border border-white/15 bg-[#17191D] shadow-2xl grid grid-cols-1 md:grid-cols-12">
        {/* Left Branded Panel */}
        <div className="md:col-span-5 bg-[#F15A24] text-[#090909] p-8 flex flex-col justify-between space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#090909] flex items-center justify-center">
              <CSALogoMark size={24} />
            </span>
            <div>
              <p className="font-display font-bold text-base leading-none">
                CSA Admin
              </p>
              <p className="font-tech text-[10px] uppercase tracking-wider opacity-80 mt-0.5">
                VIT Pune Operations
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-3xl font-bold tracking-tight leading-tight">
              Committee Operations Portal
            </h1>
            <p className="text-sm text-[#090909]/80 leading-relaxed">
              Manage events, export participant CSVs, update team rosters, and
              publish verified CSA announcements.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#090909] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Public Site
          </Link>
        </div>

        {/* Right Login Form */}
        <div className="md:col-span-7 p-8 sm:p-10 space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
              <ShieldCheck className="w-4 h-4" />
              Role-Based Access
            </div>
            <h2 className="font-display text-2xl font-bold text-[#F4F1EC]">
              Sign in to continue
            </h2>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
                Administrator Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@csa.vit.edu"
                className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F4F1EC] mb-1.5">
                Password
              </label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl bg-[#090909] border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F1EC] focus:border-[#F15A24] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#F15A24] hover:bg-[#ff6e3a] disabled:opacity-60 text-[#090909] font-semibold text-sm py-3 transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          <div className="rounded-xl bg-[#090909]/80 border border-white/10 p-4 space-y-1.5 text-xs text-[#92949A]">
            <p className="font-tech text-[10px] uppercase tracking-wider text-[#F15A24]">
              Environment Setup Notice
            </p>
            <p>
              Authenticates against Supabase Auth when configured, or{" "}
              <code className="text-[#F4F1EC]">CSA_ADMIN_*</code> environment
              variables (see <code className="text-[#F4F1EC]">.env.example</code>{" "}
              for local dev defaults &amp; role accounts:{" "}
              <code className="text-[#F4F1EC]">super_admin</code>,{" "}
              <code className="text-[#F4F1EC]">event_manager</code>,{" "}
              <code className="text-[#F4F1EC]">content_editor</code>).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
