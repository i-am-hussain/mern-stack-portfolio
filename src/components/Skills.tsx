import { Code2, Database, Server } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StackOrbitVisual from "@/components/three/StackOrbitVisual";

const icons: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  server: Server,
  database: Database,
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-10 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.08),transparent_65%)] blur-3xl" />

      <div className="container-x relative">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.6fr] lg:gap-10">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="MERN Stack"
              title={
                <>
                  One stack,{" "}
                  <span className="text-slate-500">every layer.</span>
                </>
              }
              description="React on the client, Node and Express on the server, MongoDB underneath — the four MERN technologies I use from first commit to production."
            />
          </Reveal>

          <Reveal delay={140}>
            <div className="relative mx-auto h-[16rem] w-full max-w-[22rem] sm:h-[19rem] lg:h-[20rem]">
              <StackOrbitVisual />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Reveal key={group.title} delay={index * 90} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[1.8rem] border border-white/[0.07] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-acid/30 sm:p-7">
                  <div className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-[radial-gradient(circle,rgba(200,247,81,0.16),transparent_65%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute right-5 top-3 font-display text-6xl font-medium leading-none text-white/[0.045]">
                    0{index + 1}
                  </span>

                  <div className="relative flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-acid/25 bg-acid/[0.08] text-acid transition-colors group-hover:border-acid/50 group-hover:bg-acid/[0.14]">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-medium tracking-tight text-white">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-[0.78rem] leading-snug text-slate-400">
                        {group.blurb}
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.07] bg-[#080b11]/85 px-2.5 py-1.5 text-[0.74rem] text-slate-300 transition-colors group-hover:border-white/[0.14]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-acid/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[1.8rem] border border-white/[0.07] bg-gradient-to-r from-acid/[0.07] via-white/[0.015] to-transparent px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-[0.85rem] leading-relaxed text-slate-400">
              <span className="font-medium text-slate-100">
                Depth over breadth:
              </span>{" "}
              REST API design, auth flows, aggregation pipelines and query
              tuning — the parts that keep a MERN app healthy after launch.
            </p>
            <span className="flex shrink-0 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-acid/90">
              <span className="size-1.5 rounded-full bg-acid" />
              MERN end to end
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
