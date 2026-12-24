import { ArrowUpRight, Clock, MapPin, Sparkles } from "lucide-react";
import { about, profile } from "@/data/portfolio";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(200,247,81,0.07),transparent_65%)] blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                index="01"
                eyebrow="About"
                title={
                  <>
                    Curious by default,
                    <br />
                    <span className="text-slate-500">rigorous by habit.</span>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-7 max-w-xl font-display text-lg leading-relaxed text-slate-100 sm:text-xl">
                {about.intro}
              </p>
            </Reveal>

            <div className="mt-6 max-w-xl space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={140 + index * 60}>
                  <p className="text-[0.95rem] leading-relaxed text-slate-400">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={280}>
              <div className="mt-9 grid max-w-xl gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-acid/25">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-acid/20 bg-acid/[0.07] text-acid">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-slate-500">
                      Based in
                    </p>
                    <p className="mt-0.5 text-sm text-slate-200">
                      {profile.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-acid/25">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-acid/20 bg-acid/[0.07] text-acid">
                    <Clock className="size-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-slate-500">
                      Working hours
                    </p>
                    <p className="mt-0.5 text-sm text-slate-200">
                      Flexible across GMT+5:30
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {profile.resumeUrl ? (
              <Reveal delay={340}>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-acid transition-colors hover:text-white"
                >
                  Download résumé
                  <ArrowUpRight className="size-4" />
                </a>
              </Reveal>
            ) : null}
          </div>

          <Reveal delay={160}>
            <Portrait />
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-[1.14fr_0.86fr] lg:gap-8">
          <Reveal delay={80}>
            <div className="glass rounded-[1.8rem] p-1.5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
              <div className="rounded-[1.4rem] bg-[#06080e]/95">
                <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
                  <span className="size-2.5 rounded-full bg-acid/80" />
                  <span className="ml-2 font-mono text-[0.68rem] text-slate-400">
                    ~/developer.ts
                  </span>
                  <span className="ml-auto rounded-md border border-acid/20 bg-acid/[0.06] px-1.5 py-0.5 font-mono text-[0.58rem] text-acid/90">
                    TS
                  </span>
                </div>

                <pre className="overflow-x-auto px-5 py-5 font-mono text-[0.66rem] leading-[1.85] text-slate-400 sm:text-[0.78rem]">
                  <code>
                    <span className="text-violet-300">const</span>{" "}
                    <span className="text-cyan-300">developer</span>{" "}
                    <span className="text-slate-500">=</span> {"{"}
                    {"\n"}
                    {"  "}name:{" "}
                    <span className="text-acid">
                      &quot;{profile.name}&quot;
                    </span>
                    ,{"\n"}
                    {"  "}role:{" "}
                    <span className="text-acid">
                      &quot;{profile.role}&quot;
                    </span>
                    ,{"\n"}
                    {"  "}stack: {"{"}
                    {"\n"}
                    {"    "}frontend:{" "}
                    <span className="text-acid">&quot;React · Next&quot;</span>,
                    {"\n"}
                    {"    "}backend:{" "}
                    <span className="text-acid">&quot;Node · Express&quot;</span>,
                    {"\n"}
                    {"    "}database:{" "}
                    <span className="text-acid">&quot;MongoDB&quot;</span>,{"\n"}
                    {"  "}
                    {"}"},{"\n"}
                    {"  "}principles: [{"\n"}
                    {"    "}
                    <span className="text-acid">&quot;ship small&quot;</span>,
                    {"\n"}
                    {"    "}
                    <span className="text-acid">&quot;measure first&quot;</span>,
                    {"\n"}
                    {"    "}
                    <span className="text-acid">
                      &quot;keep it readable&quot;
                    </span>
                    ,{"\n"}
                    {"  "}],{"\n"}
                    {"  "}openToWork: <span className="text-amber-300">true</span>
                    ,{"\n"}
                    {"}"} <span className="text-slate-600">as const;</span>
                    {"\n\n"}
                    <span className="text-slate-600">
                      {"// built for the browser, tuned for production"}
                    </span>
                  </code>
                </pre>

                <div className="flex items-center gap-2 border-t border-white/[0.06] px-4 py-3 text-[0.68rem] text-slate-400">
                  <Sparkles className="size-3.5 shrink-0 text-acid/80" />
                  {about.availabilityNote}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} className="self-start">
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/[0.07] bg-white/[0.02] p-6">
              <span className="absolute inset-y-6 left-0 w-px bg-gradient-to-b from-acid/70 via-cyan/40 to-transparent" />
              <p className="flex items-center gap-2 font-mono text-[0.63rem] uppercase tracking-[0.2em] text-slate-400">
                <span className="size-1.5 rounded-full bg-acid shadow-[0_0_8px_rgba(200,247,81,0.9)]" />
                Currently
              </p>
              <ul className="mt-4 space-y-3">
                {about.currently.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.85rem] leading-snug text-slate-300"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-acid/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
