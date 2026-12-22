import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import {
  careerTimeline,
  engineeringOfferings,
  honorPlates,
  type PolarityMode,
} from "@/data/portfolioData";

interface CareerMonographProps {
  polarity: PolarityMode;
  onSelectOffering: (subject: string) => void;
}

const CareerMonograph = ({
  polarity,
  onSelectOffering,
}: CareerMonographProps) => {
  const [selectedCareerIdx, setSelectedCareerIdx] = useState(0);
  const useStoneChapter = polarity !== "dark";
  const activeCareer = careerTimeline[selectedCareerIdx];

  return (
    <section
      id="career"
      className={`relative py-24 transition-colors duration-500 ${
        useStoneChapter
          ? "stone-surface-deep"
          : "bg-[#09090D]/90 text-[#F4F0E8]"
      }`}
    >
      <div className="container mx-auto relative z-10 space-y-20">
        {/* 1. Career & Academic Pedigree Master-Detail Chronicle */}
        <div className="space-y-10">
          <div className="max-w-3xl">
            <div
              className={`font-mono text-xs font-bold mb-2 ${
                useStoneChapter ? "text-[#C2410C]" : "text-[#FF4D1C]"
              }`}
            >
              [05 // INDUSTRY CAREER, RESEARCH &amp; ACADEMIC PEDIGREE]
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
              Production Career &amp;{" "}
              <span
                className={`font-serif italic font-normal text-4xl sm:text-6xl ${
                  useStoneChapter ? "text-[#C2410C]" : "text-[#D9F938]"
                }`}
              >
                Distinctions
              </span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 lg:items-stretch">
            {/* Left 5 Cols: Selector Nodes */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              {careerTimeline.map((entry, idx) => {
                const selected = idx === selectedCareerIdx;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedCareerIdx(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all ${
                      selected
                        ? "bg-[#121110] text-[#F4F0E8] border-[#FF4D1C] shadow-xl"
                        : useStoneChapter
                          ? "bg-[#FAF7F2] text-[#121110] border-[#121110]/12 hover:border-[#C2410C]"
                          : "bg-[#13131A] text-[#F4F0E8] border-[#F4F0E8]/10 hover:border-[#F4F0E8]/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] mb-1.5">
                      <span
                        className={
                          selected
                            ? "text-[#D9F938] font-bold"
                            : "opacity-70 font-semibold"
                        }
                      >
                        {entry.period}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          selected
                            ? "bg-[#FF4D1C] text-[#08080A]"
                            : "bg-current/10 opacity-80"
                        }`}
                      >
                        {entry.badge}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-base sm:text-lg leading-snug">
                          {entry.role}
                        </h3>
                        <p className="font-mono text-xs opacity-70 mt-0.5">
                          {entry.organization}
                        </p>
                      </div>
                      <ChevronRight
                        size={18}
                        className={`shrink-0 transition-transform ${
                          selected ? "text-[#FF4D1C] translate-x-1" : "opacity-40"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Detailed Career Dossier */}
            <div className="lg:col-span-7 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCareer.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="chamfer-frame bg-[#111115] text-[#F4F0E8] border border-[#2C2925] p-6 sm:p-8 w-full flex flex-col justify-between gap-6 shadow-2xl"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#F4F0E8]/10">
                    <div>
                      <div className="font-mono text-xs text-[#D9F938] font-bold">
                        {activeCareer.badge} • {activeCareer.period}
                      </div>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                        {activeCareer.role}
                      </h3>
                      <p className="font-mono text-xs text-[#FF4D1C] font-semibold mt-1">
                        {activeCareer.organization} — {activeCareer.location}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#FF4D1C]/15 border border-[#FF4D1C]/40 text-[#FF4D1C]">
                      <Briefcase size={24} />
                    </div>
                  </div>

                  <p className="text-sm text-[#D6CEC2] leading-relaxed">
                    {activeCareer.summary}
                  </p>

                  <div className="space-y-3">
                    <div className="font-mono text-[11px] text-[#9E988E] uppercase tracking-wider font-bold">
                      Key Production &amp; Research Contributions:
                    </div>
                    {activeCareer.achievements.map((ach, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 text-xs sm:text-sm text-[#EAE4DA]"
                      >
                        <CheckCircle2
                          size={17}
                          className="text-[#2EE6A6] shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{ach}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#F4F0E8]/10 flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {activeCareer.stack.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-[#1A1A22] border border-[#F4F0E8]/10 text-[#D9F938]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 2. Four Engraved Hardware Honor & Certification Plates */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <Award
              size={15}
              className={useStoneChapter ? "text-[#C2410C]" : "text-[#D9F938]"}
            />
            <span>HONORS, LEADERSHIP, ATHLETICS &amp; CERTIFICATIONS</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {honorPlates.map((plate) => (
              <div
                key={plate.code}
                className="chamfer-sm bg-[#111115] text-[#F4F0E8] border border-[#2C2925] p-5 flex flex-col justify-between space-y-4 shadow-lg"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span style={{ color: plate.accentHex }} className="font-bold">
                      ★ {plate.code}
                    </span>
                  </div>
                  <div className="font-mono text-[10px] text-[#9E988E]">
                    {plate.category}
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#F4F0E8] pt-1">
                    {plate.title}
                  </h3>
                </div>
                <p className="text-xs text-[#C7C0B5] leading-relaxed">
                  {plate.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Three High-Impact Engineering Engagement Capabilities */}
        <div
          className={`pt-12 border-t space-y-6 ${
            useStoneChapter ? "border-[#121110]/15" : "border-[#F4F0E8]/12"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div
                className={`font-mono text-xs font-bold ${
                  useStoneChapter ? "text-[#C2410C]" : "text-[#FF4D1C]"
                }`}
              >
                [ARCHITECTURAL COLLABORATION &amp; CONSULTING]
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                What We Can Build &amp; Scale Together
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {engineeringOfferings.map((off) => (
              <div
                key={off.code}
                className={`rounded-2xl border p-6 flex flex-col justify-between space-y-5 ${
                  useStoneChapter
                    ? "bg-[#FAF7F2] border-[#121110]/15 text-[#121110]"
                    : "bg-[#121218] border-[#F4F0E8]/10 text-[#F4F0E8]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span
                      className={`font-bold ${
                        useStoneChapter ? "text-[#C2410C]" : "text-[#FF4D1C]"
                      }`}
                    >
                      {off.code}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#121110] text-[#D9F938] text-[10px] font-bold">
                      {off.badge}
                    </span>
                  </div>
                  <h4 className="font-display font-extrabold text-xl">
                    {off.title}
                  </h4>
                  <p className="text-xs opacity-80 leading-relaxed">
                    {off.summary}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {off.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-xs opacity-90"
                      >
                        <span className="text-[#FF4D1C] font-bold mt-0.5">→</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectOffering(off.inquirySubject)}
                  className="w-full py-3 px-4 rounded-xl bg-[#121110] text-[#F4F0E8] hover:bg-[#FF4D1C] hover:text-[#08080A] font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Initiate Consultation</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerMonograph;
