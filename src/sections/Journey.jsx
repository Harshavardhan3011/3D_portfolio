import { useRef, useState } from "react";
import { gsap } from "../experience/smoothScroll";
import { useGsap, SectionHead, ArrowUpRight } from "../components/kit";
import { resumeData } from "../data/resume";

export default function Journey() {
  const root = useRef(null);
  const [activeId, setActiveId] = useState(resumeData.education[0]?.id ?? 1);

  useGsap(root, () => {
    gsap.from(".journey-node", {
      autoAlpha: 0,
      y: 28,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: ".journey-timeline", start: "top 82%" },
    });

    gsap.from(".journey-panel", {
      autoAlpha: 0,
      y: 32,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: ".journey-side", start: "top 82%" },
    });
  });

  return (
    <section ref={root} data-section="journey" id="journey" className="relative py-28 md:py-44">
      <div className="container-x">
        <SectionHead index="05" label="Journey & Resume" title={["Education &", "milestones."]}>
          <p className="lede max-w-xl">
            Final-year Computer Science undergraduate building practical front-end systems while
            grounding every project in core engineering fundamentals.
          </p>
        </SectionHead>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Education timeline */}
          <div className="journey-timeline lg:col-span-7">
            <div className="relative space-y-4 border-l border-white/10 pl-6 md:pl-8">
              {resumeData.education.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <div key={item.id} className="journey-node relative">
                    <span
                      className={`absolute -left-[29px] top-7 h-2.5 w-2.5 rounded-full border transition-all duration-300 md:-left-[37px] ${
                        isActive
                          ? "border-jade bg-jade shadow-[0_0_16px_rgba(61,255,168,0.85)]"
                          : "border-white/30 bg-void"
                      }`}
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-expanded={isActive}
                      className={`w-full rounded-[24px] border p-6 text-left backdrop-blur-xl transition-colors duration-300 md:p-7 ${
                        isActive
                          ? "border-jade/40 bg-white/[0.05]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.035]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-jade">
                          {item.year}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="chip">{item.grade}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] ${
                              item.status === "Pursuing"
                                ? "bg-jade/15 text-jade"
                                : "bg-white/5 text-mute"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink md:text-xl">
                        {item.degree}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-mute">{item.school}</p>

                      {isActive && (
                        <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-ink/80">
                          {item.desc}
                        </p>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Resume download & milestones */}
          <div className="journey-side space-y-6 lg:col-span-5">
            <div className="journey-panel panel bg-void/70 p-7 md:p-8">
              <p className="eyebrow mb-3">Curriculum Vitae</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                {resumeData.name}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-mute">
                {resumeData.role}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-mute">{resumeData.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={resumeData.pdfPath}
                  download="Harsha_Vardhan_Resume.pdf"
                  className="btn-primary"
                >
                  Download PDF <ArrowUpRight />
                </a>
                <a
                  href={resumeData.pdfPath}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  View online <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="journey-panel grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10">
              {resumeData.achievements.map((ach, idx) => {
                const spanFull = resumeData.achievements.length % 2 === 1 && idx === 0;
                return (
                  <div
                    key={ach.label}
                    className={`bg-void/90 p-5 backdrop-blur md:p-6 ${spanFull ? "col-span-2" : ""}`}
                  >
                    <p className="font-display text-3xl font-semibold tracking-tight text-ink">
                      {ach.value}
                    </p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                      {ach.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
