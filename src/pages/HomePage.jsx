import { Link } from "react-router-dom";
import { Calendar, Leaf, MapPin, Sparkles } from "lucide-react";
import {
  aboutSection,
  clinicInfo,
  doctors,
  mediaAssets,
} from "../data/clinicData";
import ParallaxBanner from "../components/ParallaxBanner";
import RevealSection from "../components/RevealSection";
import TestimonialCarousel from "../components/TestimonialCarousel";
import GalleryLightbox from "../components/GalleryLightbox";
import AppointmentCTA from "../components/AppointmentCTA";
import PageTransition from "../components/PageTransition";

export default function HomePage() {
  const scrollToAppointment = () => {
    const el = document.getElementById("book-appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <PageTransition>
      {/* 1. Split Hero Banner */}
      <ParallaxBanner
        id="hero"
        backgroundImage={mediaAssets.heroBg}
        backgroundAlt="Soft botanical wellness background"
        overlayClassName="bg-gradient-to-br from-white/92 via-sage-50/88 to-white/84 backdrop-blur-[1px]"
        minHeightClassName="min-h-[calc(100vh-5rem)] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Featured Vertical Portrait Card */}
            <RevealSection className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-sm">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border-2 border-clinic-gold/30 bg-sage-100/70"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border-4 border-white bg-sage-100 shadow-2xl shadow-emerald-950/15">
                  <img
                    src={mediaAssets.heroPortrait}
                    alt={`Featured physician portrait at ${clinicInfo.name}`}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/92 px-4 py-3 shadow-md backdrop-blur-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-100 text-clinic-emerald">
                        <Leaf className="h-4 w-4" />
                      </span>
                      <div className="leading-tight">
                        <p className="font-heading text-sm font-bold text-clinic-slate">
                          {clinicInfo.yearsOfTrust} Years of Trust
                        </p>
                        <p className="text-xs text-slate-600">
                          Classical &amp; Holistic Family Care
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* Right: Clinic Heading, Intro & 2 CTAs */}
            <RevealSection delay={0.12} className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-clinic-emerald shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-clinic-gold" />
                <span>{clinicInfo.tagline}</span>
              </div>

              <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-clinic-slate sm:text-5xl lg:text-6xl">
                {clinicInfo.name}
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
                {clinicInfo.description}
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <Link
                  to="/contact#location"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-clinic-emerald px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-950/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-clinic-emerald-dark sm:w-auto"
                >
                  <MapPin className="h-4.5 w-4.5" />
                  <span>Our Location</span>
                </Link>

                <button
                  type="button"
                  onClick={scrollToAppointment}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-clinic-emerald bg-white/80 px-7 py-3.5 text-base font-semibold text-clinic-emerald transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-50 sm:w-auto cursor-pointer"
                >
                  <Calendar className="h-4.5 w-4.5" />
                  <span>Book an Appointment</span>
                </button>
              </div>
            </RevealSection>
          </div>
        </div>
      </ParallaxBanner>

      {/* 2. About / Family Doctor Banner */}
      <ParallaxBanner
        id="about"
        backgroundImage={mediaAssets.aboutBg}
        backgroundAlt="Modern welcoming clinic space"
        overlayClassName="bg-gradient-to-b from-white/92 via-sage-50/90 to-white/92"
        minHeightClassName="min-h-[90vh] py-24"
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealSection>
            <p className="font-subheading text-sm font-semibold uppercase tracking-[0.2em] text-clinic-teal">
              {aboutSection.eyebrow}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold italic leading-tight text-clinic-slate sm:text-5xl">
              {aboutSection.headline}
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-clinic-gold" />

            <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              {aboutSection.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Subtle Stats Row */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {aboutSection.highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-sage-200 bg-white/85 px-5 py-4 shadow-xs backdrop-blur-xs"
                >
                  <p className="font-heading text-2xl font-bold text-clinic-emerald sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={scrollToAppointment}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-clinic-emerald px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-clinic-emerald-dark sm:w-auto cursor-pointer"
              >
                <Calendar className="h-4.5 w-4.5" />
                <span>Book an Appointment</span>
              </button>

              <Link
                to="/contact#location"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-clinic-emerald bg-white/85 px-7 py-3.5 text-base font-semibold text-clinic-emerald transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-50 sm:w-auto"
              >
                <MapPin className="h-4.5 w-4.5" />
                <span>Our Location</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </ParallaxBanner>

      {/* 3. Doctors Showcase Grid */}
      <section id="doctors" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center">
            <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-clinic-teal">
              Our Physicians
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              Meet Our Doctors
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-clinic-gold" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              Compassionate, qualified homeopathic physicians dedicated to
              understanding every patient with patience and precision.
            </p>
          </RevealSection>

          <div
            className={`mt-14 grid gap-8 lg:gap-10 ${
              doctors.length === 1
                ? "mx-auto max-w-md grid-cols-1"
                : "mx-auto max-w-4xl grid-cols-1 sm:grid-cols-2"
            }`}
          >
            {doctors.map((doctor, index) => (
              <RevealSection key={doctor.id} delay={index * 0.1}>
                <article className="group h-full overflow-hidden rounded-3xl border border-sage-200 bg-sage-50/45 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10">
                  <div className="relative aspect-square w-full overflow-hidden bg-sage-100">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900/35 to-transparent"
                    />
                  </div>
                  <div className="p-6 text-center sm:p-7">
                    <h3 className="font-heading text-xl font-bold text-clinic-slate">
                      {doctor.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-clinic-emerald">
                      {doctor.qualifications}
                    </p>
                    <p className="mt-1 text-sm font-medium text-clinic-gold">
                      {doctor.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {doctor.bio}
                    </p>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Patient Testimonials Carousel */}
      <section
        id="testimonials"
        className="border-y border-sage-100 bg-sage-50/80 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-12 text-center">
            <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-clinic-teal">
              Patient Stories
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              Words of Trust &amp; Healing
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-clinic-gold" />
          </RevealSection>

          <RevealSection delay={0.1}>
            <TestimonialCarousel />
          </RevealSection>
        </div>
      </section>

      {/* 5. Clinic Photo Gallery with Lightbox Modal */}
      <section id="gallery" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-12 text-center">
            <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-clinic-teal">
              Inside Our Clinic
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              A Calm &amp; Welcoming Space
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-clinic-gold" />
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
              Click any photograph below to view it in full screen.
            </p>
          </RevealSection>

          <RevealSection delay={0.1}>
            <GalleryLightbox />
          </RevealSection>
        </div>
      </section>

      {/* 6. Highlight / Announcement Strip */}
      <section className="bg-sage-50 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="border-y-2 border-clinic-emerald/25 py-8 text-center">
              <p className="font-heading text-xl font-bold tracking-tight text-clinic-emerald sm:text-2xl md:text-3xl">
                {clinicInfo.highlightStrip}
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 7. Book an Appointment CTA Banner */}
      <AppointmentCTA id="book-appointment" />
    </PageTransition>
  );
}
