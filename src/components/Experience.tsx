import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-y border-white/[0.05] bg-white/[0.012] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(200,247,81,0.08),transparent_65%)] blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                index="04"
                eyebrow="Experience"
                title={
                  <>
                    Where I&apos;ve
                    <br />
                    <span className="text-slate-500">done the work.</span>
                  </>
                }
                description="Hands-on MERN product work — React components, API integration and database operations, reviewed and shipped with a team."
              />
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-acid/20 bg-acid/[0.07] text-acid">
                  <Briefcase className="size-4" />
                </span>
                <p className="text-[0.8rem] leading-snug text-slate-300">
                  Open to full-stack roles and long-term freelance engagements.
                </p>
              </div>
            </Reveal>
          </div>

          <ol className="relative space-y-5 before:absolute before:bottom-4 before:left-[7px] before:top-3 before:w-px before:bg-gradient-to-b before:from-acid/50 before:via-white/10 before:to-transparent sm:before:left-[9px]">
            {experience.map((job, index) => (
              <Reveal
                as="li"
                key={`${job.company}-${job.period}`}
                delay={index * 100}
              >
                <div className="relative pl-8 sm:pl-10">
                  <span className="absolute left-0 top-7 grid size-[15px] place-items-center rounded-full border border-acid/45 bg-[#05060a] sm:size-[19px]">
                    <span className="size-1.5 rounded-full bg-acid shadow-[0_0_12px_rgba(200,247,81,0.95)]" />
                  </span>

                  <div className="group rounded-[1.8rem] border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-white/[0.012] p-5 transition-colors hover:border-acid/25 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                      <div>
                        <h3 className="font-display text-xl font-medium tracking-tight text-white">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-[0.82rem] text-acid/90">
                          {job.company}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[0.66rem] tracking-wide text-slate-300">
                          {job.period}
                        </p>
                        <p className="mt-1.5 inline-flex rounded-full border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-slate-400">
                          {job.type}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-[0.87rem] leading-relaxed text-slate-400">
                      {job.summary}
                    </p>

                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.015] px-3 py-2.5 text-[0.8rem] leading-snug text-slate-300"
                        >
                          <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-acid/70" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.06] bg-[#080b11]/70 px-2 py-1 font-mono text-[0.58rem] text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
