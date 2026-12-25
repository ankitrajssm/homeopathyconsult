import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";
import {
  clinicInfo,
  contactPageData,
  getWhatsAppUrl,
} from "../data/clinicData";
import SubpageHeader from "../components/SubpageHeader";
import RevealSection from "../components/RevealSection";
import PageTransition from "../components/PageTransition";

const MotionDiv = motion.div;

const initialForm = {
  name: "",
  phone: "",
  preferredDateTime: "",
  concern: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (!toastVisible) return undefined;
    const timer = setTimeout(() => setToastVisible(false), 5000);
    return () => clearTimeout(timer);
  }, [toastVisible]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setToastVisible(true);
    setFormData(initialForm);
  };

  return (
    <PageTransition>
      <SubpageHeader
        title={contactPageData.title}
        subtitle={contactPageData.subtitle}
        breadcrumb="Connect with Us"
      />

      {/* Top Section: #contact-details */}
      <section
        id="contact-details"
        className="scroll-mt-24 bg-sage-50/55 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Direct Contact Cards */}
            <div className="space-y-5 lg:col-span-5">
              <RevealSection>
                <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-clinic-teal">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold text-clinic-slate">
                  Reach Our Clinic
                </h2>
              </RevealSection>

              <RevealSection delay={0.05}>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-sage-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    <MessageCircle className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-subheading text-xs font-semibold uppercase tracking-wider text-slate-500">
                      WhatsApp
                    </p>
                    <p className="font-heading text-base font-bold text-clinic-slate">
                      {clinicInfo.whatsappDisplay}
                    </p>
                  </div>
                </a>
              </RevealSection>

              <RevealSection delay={0.1}>
                <a
                  href={clinicInfo.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-sage-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-clinic-teal hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <Phone className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-subheading text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone / Emergency
                    </p>
                    <p className="font-heading text-base font-bold text-clinic-slate">
                      {clinicInfo.phoneDisplay}
                    </p>
                  </div>
                </a>
              </RevealSection>

              <RevealSection delay={0.15}>
                <a
                  href={`mailto:${clinicInfo.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-sage-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-clinic-emerald hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-clinic-emerald transition-colors group-hover:bg-clinic-emerald group-hover:text-white">
                    <Mail className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-subheading text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email
                    </p>
                    <p className="truncate font-heading text-base font-bold text-clinic-slate">
                      {clinicInfo.email}
                    </p>
                  </div>
                </a>
              </RevealSection>

              {/* Clinic Timings Card */}
              <RevealSection delay={0.2}>
                <div className="rounded-2xl border border-sage-200 bg-white p-6 shadow-xs">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-clinic-gold">
                      <Clock className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-clinic-slate">
                      Clinic Timings
                    </h3>
                  </div>
                  <ul className="mt-4 divide-y divide-sage-100 text-sm">
                    {clinicInfo.timings.map((slot) => (
                      <li
                        key={slot.days}
                        className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                      >
                        <span className="font-semibold text-slate-700">
                          {slot.days}
                        </span>
                        <span className="text-slate-600">{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>
            </div>

            {/* Right: Appointment Request Form */}
            <RevealSection delay={0.1} className="lg:col-span-7">
              <div className="rounded-3xl border border-sage-200 bg-white p-7 shadow-lg shadow-emerald-950/5 sm:p-10">
                <h2 className="font-heading text-2xl font-bold text-clinic-slate sm:text-3xl">
                  {contactPageData.formHeading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {contactPageData.formSubtext}
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="[Your Full Name]"
                        className="w-full rounded-xl border border-sage-200 bg-sage-50/40 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-clinic-emerald focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 00000 00000"
                        className="w-full rounded-xl border border-sage-200 bg-sage-50/40 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-clinic-emerald focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredDateTime"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      Preferred Date &amp; Time
                    </label>
                    <input
                      id="preferredDateTime"
                      name="preferredDateTime"
                      type="text"
                      value={formData.preferredDateTime}
                      onChange={handleChange}
                      placeholder="e.g., Tomorrow, 5:30 PM (In-clinic or Online)"
                      className="w-full rounded-xl border border-sage-200 bg-sage-50/40 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-clinic-emerald focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="concern"
                      className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                      Health Concern / Message{" "}
                      <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="concern"
                      name="concern"
                      rows={4}
                      required
                      value={formData.concern}
                      onChange={handleChange}
                      placeholder="Briefly describe your symptoms or question..."
                      className="w-full resize-y rounded-xl border border-sage-200 bg-sage-50/40 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-clinic-emerald focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-clinic-emerald px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-emerald-950/15 transition-all hover:-translate-y-0.5 hover:bg-clinic-emerald-dark sm:w-auto cursor-pointer"
                  >
                    <Send className="h-4.5 w-4.5" />
                    <span>Submit Request</span>
                  </button>
                </form>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Bottom Section: #location */}
      <section
        id="location"
        className="scroll-mt-24 border-t border-sage-100 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-10 text-center">
            <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-clinic-teal">
              Visit Us
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              Our Clinic Location
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-clinic-gold" />
          </RevealSection>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Address Card */}
            <RevealSection className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-sage-200 bg-sage-50/60 p-7 sm:p-9">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clinic-emerald text-white shadow-sm">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-clinic-slate">
                    {clinicInfo.name}
                  </h3>
                  <address className="mt-4 space-y-1.5 not-italic text-base leading-relaxed text-slate-700">
                    <p>{clinicInfo.address.line1}</p>
                    <p>{clinicInfo.address.line2}</p>
                    <p className="font-medium text-clinic-slate">
                      {clinicInfo.address.cityStatePin}
                    </p>
                    <p>{clinicInfo.address.country}</p>
                  </address>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={clinicInfo.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-clinic-emerald px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-clinic-emerald-dark"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={clinicInfo.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-clinic-emerald bg-white px-5 py-3 text-sm font-semibold text-clinic-emerald transition-colors hover:bg-sage-100"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Clinic</span>
                  </a>
                </div>
              </div>
            </RevealSection>

            {/* Responsive Embedded Google Maps Iframe */}
            <RevealSection delay={0.1} className="lg:col-span-7">
              <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-3xl border border-sage-200 bg-sage-100 shadow-sm">
                <iframe
                  title={`Map location placeholder for ${clinicInfo.name}`}
                  src={clinicInfo.address.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Submission Confirmation Toast */}
      <AnimatePresence>
        {toastVisible && (
          <MotionDiv
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 left-4 right-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-950 px-5 py-4 text-white shadow-2xl sm:left-6 sm:right-auto sm:mx-0"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
            <div className="flex-1 text-sm leading-relaxed">
              <p className="font-semibold text-emerald-200">
                Request Submitted
              </p>
              <p className="mt-0.5 text-emerald-50/90">
                {contactPageData.toastMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToastVisible(false)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-emerald-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </MotionDiv>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
