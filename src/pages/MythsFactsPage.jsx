import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, HelpCircle, XCircle } from "lucide-react";
import { mythsFactsPageData } from "../data/clinicData";
import SubpageHeader from "../components/SubpageHeader";
import RevealSection from "../components/RevealSection";
import AppointmentCTA from "../components/AppointmentCTA";
import PageTransition from "../components/PageTransition";

const MotionDiv = motion.div;

export default function MythsFactsPage() {
  const [openId, setOpenId] = useState(mythsFactsPageData.items[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <PageTransition>
      <SubpageHeader
        title={mythsFactsPageData.title}
        subtitle={mythsFactsPageData.subtitle}
        breadcrumb="Myths and Facts"
      />

      <section className="bg-sage-50/55 py-16 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-clinic-emerald">
              <HelpCircle className="h-3.5 w-3.5 text-clinic-gold" />
              <span>Evidence &amp; Clarity</span>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-bold text-clinic-slate sm:text-4xl">
              Common Misconceptions Explained
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
              Select any myth below to read the corresponding clinical fact.
            </p>
          </RevealSection>

          <div className="space-y-4">
            {mythsFactsPageData.items.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <RevealSection key={item.id} delay={idx * 0.04}>
                  <div
                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? "border-clinic-emerald/50 shadow-lg shadow-emerald-950/8"
                        : "border-sage-200 shadow-xs hover:border-sage-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`fact-panel-${item.id}`}
                      className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:items-center sm:px-7 sm:py-6 cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5 sm:items-center">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 sm:mt-0">
                          <XCircle className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="block font-subheading text-xs font-bold uppercase tracking-widest text-rose-600">
                            Myth #{idx + 1}
                          </span>
                          <span className="mt-0.5 block font-heading text-base font-bold text-clinic-slate sm:text-lg">
                            {item.myth}
                          </span>
                        </div>
                      </div>

                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-clinic-emerald transition-transform duration-300 sm:mt-0 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <MotionDiv
                          id={`fact-panel-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-sage-100 bg-sage-50/75 px-5 py-5 sm:px-7 sm:py-6">
                            <div className="flex items-start gap-3.5">
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-clinic-emerald">
                                <CheckCircle2 className="h-5 w-5" />
                              </span>
                              <div>
                                <span className="block font-subheading text-xs font-bold uppercase tracking-widest text-clinic-emerald">
                                  Fact
                                </span>
                                <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-base">
                                  {item.fact}
                                </p>
                              </div>
                            </div>
                          </div>
                        </MotionDiv>
                      )}
                    </AnimatePresence>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      <AppointmentCTA id="book-appointment" />
    </PageTransition>
  );
}
