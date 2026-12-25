import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Baby,
  Bone,
  Brain,
  Calendar,
  CheckCircle2,
  Info,
  Sparkles,
  Wind,
} from "lucide-react";
import { treatmentsPageData } from "../data/clinicData";
import SubpageHeader from "../components/SubpageHeader";
import RevealSection from "../components/RevealSection";
import PageTransition from "../components/PageTransition";

const MotionDiv = motion.div;

const iconMap = {
  Wind,
  Sparkles,
  Activity,
  Bone,
  Baby,
  Brain,
};

export default function TreatmentsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredCategories =
    activeCategory === "all"
      ? treatmentsPageData.categories
      : treatmentsPageData.categories.filter((c) => c.id === activeCategory);

  return (
    <PageTransition>
      <SubpageHeader
        title={treatmentsPageData.title}
        subtitle={treatmentsPageData.subtitle}
        breadcrumb="Treatments Available"
      />

      <section className="bg-sage-50/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <RevealSection className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-clinic-emerald text-white shadow-md shadow-emerald-950/15"
                  : "border border-sage-200 bg-white text-slate-700 hover:border-clinic-emerald hover:text-clinic-emerald"
              }`}
            >
              All Categories
            </button>
            {treatmentsPageData.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-clinic-emerald text-white shadow-md shadow-emerald-950/15"
                    : "border border-sage-200 bg-white text-slate-700 hover:border-clinic-emerald hover:text-clinic-emerald"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </RevealSection>

          {/* Categorized Cards Grid */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCategories.map((category) => {
                const Icon = iconMap[category.icon] || Activity;
                return (
                  <MotionDiv
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-full flex-col rounded-3xl border border-sage-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-emerald-950/8"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-sage-100 text-clinic-emerald">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="font-heading text-xl font-bold leading-snug text-clinic-slate">
                        {category.name}
                      </h2>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {category.summary}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-sage-100 pt-5">
                      {category.conditions.map((condition) => (
                        <li
                          key={condition}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-clinic-teal" />
                          <span>{condition}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/contact#contact-details"
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-sage-200 bg-sage-50 px-4 py-2.5 text-sm font-semibold text-clinic-emerald transition-colors hover:border-clinic-emerald hover:bg-clinic-emerald hover:text-white"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Book Consultation</span>
                    </Link>
                  </MotionDiv>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Disclaimer */}
          <RevealSection className="mt-12">
            <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-sm text-amber-900">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-clinic-gold" />
              <p className="leading-relaxed">{treatmentsPageData.disclaimer}</p>
            </div>
          </RevealSection>

          {/* Bottom Consultation CTA */}
          <RevealSection className="mt-14">
            <div className="rounded-3xl bg-gradient-to-br from-clinic-emerald to-teal-800 px-6 py-12 text-center text-white shadow-xl sm:px-12">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Don&apos;t see your specific concern listed?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-emerald-50/90 sm:text-base">
                Classical homeopathy treats the individual as a whole. Reach out
                to discuss whether a personalized consultation is right for you.
              </p>
              <Link
                to="/#book-appointment"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-clinic-emerald shadow-md transition-all hover:-translate-y-0.5 hover:bg-sage-50"
              >
                <Calendar className="h-4.5 w-4.5" />
                <span>Book a Consultation</span>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </PageTransition>
  );
}
