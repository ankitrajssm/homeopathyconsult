import { Link } from "react-router-dom";
import {
  ArrowRight,
  Fingerprint,
  HeartHandshake,
  Leaf,
  Target,
} from "lucide-react";
import { homeopathyPageData } from "../data/clinicData";
import SubpageHeader from "../components/SubpageHeader";
import RevealSection from "../components/RevealSection";
import AppointmentCTA from "../components/AppointmentCTA";
import PageTransition from "../components/PageTransition";

const iconMap = {
  Leaf,
  Target,
  Fingerprint,
  HeartHandshake,
};

export default function HomoeopathyPage() {
  return (
    <PageTransition>
      <SubpageHeader
        title={homeopathyPageData.title}
        subtitle={homeopathyPageData.subtitle}
        breadcrumb="Homoeopathy"
      />

      {/* Intro Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealSection>
            <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-clinic-teal">
              Philosophy of Care
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              {homeopathyPageData.introHeading}
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-clinic-gold" />
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              {homeopathyPageData.introText}
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Core Principles Cards */}
      <section className="border-y border-sage-100 bg-sage-50/75 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              Core Principles of Homeopathy
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
              Four foundational pillars guide every remedy we prescribe.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeopathyPageData.principles.map((item, idx) => {
              const Icon = iconMap[item.icon] || Leaf;
              return (
                <RevealSection key={item.id} delay={idx * 0.08}>
                  <article className="flex h-full flex-col rounded-2xl border border-sage-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-950/8">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-sage-100 text-clinic-emerald">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-clinic-slate">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* How Your Consultation Works Flow */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-14 text-center">
            <p className="font-subheading text-sm font-semibold uppercase tracking-[0.18em] text-clinic-teal">
              Patient Journey
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              How Your Consultation Works
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-clinic-gold" />
          </RevealSection>

          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Subtle connecting line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 right-10 top-9 hidden h-0.5 bg-sage-200 lg:block"
            />

            {homeopathyPageData.consultationSteps.map((step, idx) => (
              <RevealSection key={step.step} delay={idx * 0.08}>
                <div className="relative flex h-full flex-col items-center text-center">
                  <div className="relative z-10 flex h-18 w-18 items-center justify-center rounded-full border-4 border-sage-100 bg-clinic-emerald font-heading text-xl font-bold text-white shadow-md">
                    {step.step}
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold text-clinic-slate">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection className="mt-14 text-center">
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 rounded-xl bg-clinic-emerald px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-clinic-emerald-dark"
            >
              <span>Explore Treatments Available</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </RevealSection>
        </div>
      </section>

      <AppointmentCTA id="book-appointment" />
    </PageTransition>
  );
}
