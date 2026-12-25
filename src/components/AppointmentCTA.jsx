import { Mail, MessageCircle, PhoneCall } from "lucide-react";
import {
  appointmentBanner,
  clinicInfo,
  getWhatsAppUrl,
  mediaAssets,
} from "../data/clinicData";
import ParallaxBanner from "./ParallaxBanner";
import RevealSection from "./RevealSection";

export default function AppointmentCTA({ id = "book-appointment" }) {
  return (
    <ParallaxBanner
      id={id}
      backgroundImage={mediaAssets.appointmentBg}
      backgroundAlt="Botanical jars and natural homeopathic preparations"
      overlayClassName="bg-gradient-to-r from-slate-950/65 via-emerald-950/70 to-slate-950/88"
      minHeightClassName="min-h-[85vh] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection className="ml-auto max-w-xl text-left lg:text-right">
          <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
            {appointmentBanner.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-5xl">
            {appointmentBanner.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-emerald-50/90 sm:text-lg">
            {appointmentBanner.subtext}
          </p>

          <div className="mt-9 flex flex-col gap-4 lg:items-end">
            {/* Via WhatsApp */}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full max-w-sm items-center justify-between gap-4 rounded-xl bg-emerald-600 px-6 py-4 text-white shadow-lg shadow-emerald-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span className="font-subheading text-base font-semibold">
                  Via WhatsApp
                </span>
              </span>
              <span className="text-sm font-medium text-emerald-50">
                {clinicInfo.whatsappDisplay}
              </span>
            </a>

            {/* Emergency / Call */}
            <a
              href={clinicInfo.emergencyHref}
              className="group flex w-full max-w-sm items-center justify-between gap-4 rounded-xl bg-rose-600 px-6 py-4 text-white shadow-lg shadow-rose-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-500"
            >
              <span className="flex items-center gap-3">
                <PhoneCall className="h-5 w-5 shrink-0" />
                <span className="font-subheading text-base font-semibold">
                  Emergency / Call
                </span>
              </span>
              <span className="text-sm font-medium text-rose-50">
                {clinicInfo.emergencyDisplay}
              </span>
            </a>

            {/* Via Email */}
            <a
              href={`mailto:${clinicInfo.email}?subject=${encodeURIComponent(
                `Appointment Request — ${clinicInfo.name}`
              )}`}
              className="group flex w-full max-w-sm items-center justify-between gap-4 rounded-xl bg-teal-600 px-6 py-4 text-white shadow-lg shadow-teal-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-500"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0" />
                <span className="font-subheading text-base font-semibold">
                  Via Email
                </span>
              </span>
              <span className="truncate text-sm font-medium text-teal-50">
                {clinicInfo.email}
              </span>
            </a>
          </div>
        </RevealSection>
      </div>
    </ParallaxBanner>
  );
}
