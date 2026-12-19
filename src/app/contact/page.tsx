import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Mail } from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/ui/SocialIcons";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { getCachedDatabase } from "@/lib/store";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Official social channels, VIT Pune campus address, and direct inquiry form for CSA VIT Pune.",
};

export default async function ContactPage() {
  const { db } = await getCachedDatabase();
  const s = db.settings;

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Connect With CSA"
        title="Collaborate, speak,"
        accentWord="or say hello."
        description="Reach the Computer Student Association at Vishwakarma Institute of Technology, Pune for speaker sessions, event partnerships, or student inquiries."
        breadcrumbs={[{ label: "Contact" }]}
      />
      <section className="py-12 sm:py-16 bg-[#090909]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#14161A] border border-white/10 p-7 space-y-5">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                Campus Affiliation
              </p>
              <div className="flex items-start gap-3 text-sm text-[#A8AAB2]">
                <MapPin className="w-4 h-4 text-[#F15A24] shrink-0 mt-1" />
                <p className="leading-relaxed">{s.campusAddress}</p>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#A8AAB2]">
                <Mail className="w-4 h-4 text-[#F15A24] shrink-0" />
                <span>{s.contactEmail}</span>
              </div>
            </div>

            <div className="rounded-3xl bg-[#14161A] border border-white/10 p-7 space-y-4">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#F15A24]">
                Official Channels
              </p>
              <div className="space-y-2.5">
                <a
                  href={s.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-[#090909] border border-white/10 hover:border-[#F15A24]/60 px-4 py-3 text-sm text-[#F4F1EC] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <InstagramIcon className="w-4 h-4 text-[#F15A24]" />
                    Instagram (@vitpune_csa)
                  </span>
                  <span className="text-xs text-[#92949A]">↗</span>
                </a>
                <a
                  href={s.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-[#090909] border border-white/10 hover:border-[#F15A24]/60 px-4 py-3 text-sm text-[#F4F1EC] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedInIcon className="w-4 h-4 text-[#F15A24]" />
                    LinkedIn (CSA VIT Pune)
                  </span>
                  <span className="text-xs text-[#92949A]">↗</span>
                </a>
                <a
                  href={s.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-[#090909] border border-white/10 hover:border-[#F15A24]/60 px-4 py-3 text-sm text-[#F4F1EC] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <YouTubeIcon className="w-4 h-4 text-[#F15A24]" />
                    YouTube (@CSA_vitpune)
                  </span>
                  <span className="text-xs text-[#92949A]">↗</span>
                </a>
              </div>
              <Link
                href="/faq"
                className="inline-block text-xs font-tech text-[#F15A24] hover:underline pt-2"
              >
                Check Frequently Asked Questions →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
