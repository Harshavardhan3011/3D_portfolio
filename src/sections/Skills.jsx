import { useRef } from "react";
import { gsap } from "../experience/smoothScroll";
import { useGsap, SectionHead } from "../components/kit";
import { skills } from "../data/skills";

const ORDER = ["Frontend", "Programming", "Database", "Tools", "CS Core", "Soft Skills"];
const GROUPS = ORDER.map((cat) => ({ cat, items: skills.filter((s) => s.category === cat) })).filter(
  (g) => g.items.length
);

export default function Skills() {
  const root = useRef(null);

  useGsap(root, () => {
    gsap.utils.toArray(".skill-group").forEach((group) => {
      gsap.from(group.querySelectorAll(".skill-row"), {
        scrollTrigger: { trigger: group, start: "top 85%" },
        autoAlpha: 0,
        x: -30,
        duration: 0.8,
        ease: "power3.out",
        stagger: { amount: 0.4 },
      });
    });
  });

  return (
    <section ref={root} data-section="skills" id="skills" className="relative py-28 md:py-44">
      <div className="container-x">
        <div className="lg:w-[62%]">
          <SectionHead index="02" label="Arsenal" title={["Tools I fight", "with every day."]}>
            <p className="lede max-w-lg">
              A front-end core sharpened on real projects, backed by programming fundamentals,
              databases and the workflow that gets things shipped.
            </p>
          </SectionHead>

          <div className="mt-16 space-y-12">
            {GROUPS.map((g, gi) => (
              <div key={g.cat} className="skill-group">
                <div className="mb-5 flex items-center gap-4">
                  <span className="font-mono text-[11px] text-jade">0{gi + 1}</span>
                  <h3 className="font-display text-xl font-semibold tracking-tight">{g.cat}</h3>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {g.items.map((s) => (
                    <li key={s.name} className="skill-row">
                      <span className="text-[15px] font-medium">{s.name}</span>
                      <p className="mt-1 text-sm leading-relaxed text-mute">{s.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
