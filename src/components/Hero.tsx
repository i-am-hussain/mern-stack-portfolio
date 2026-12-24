import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { marqueeStack, profile } from "@/data/portfolio";
import HeroVisual from "@/components/three/HeroVisual";
import Reveal from "@/components/Reveal";
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/BrandIcons";

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: XIcon,
  mail: Mail,
};

const stackLabels = [
  { name: "React", role: "Interface", color: "#5ce1e6", delay: "0s" },
  { name: "Express", role: "API layer", color: "#c8f751", delay: "0.9s" },
  { name: "Node.js", role: "Runtime", color: "#6ee7b7", delay: "1.8s" },
  { name: "MongoDB", role: "Database", color: "#a78bfa", delay: "2.7s" },
];

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-lines opacity-60" />
        <div className="absolute -top-56 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,247,81,0.10),transparent_62%)] blur-3xl" />
        <div className="absolute -right-40 top-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(92,225,230,0.13),transparent_65%)] blur-3xl" />
        <div className="absolute -left-32 bottom-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.12),transparent_65%)] blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-[#05060a]" />
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-8 pb-8 pt-28 sm:pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:gap-4 lg:pb-14 lg:pt-36">
          <div className="relative z-10">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-acid/25 bg-acid/[0.07] py-1.5 pl-2 pr-3.5 text-[0.7rem] font-medium tracking-wide text-acid sm:text-xs">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-acid opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-acid" />
                </span>
                {profile.availability}
              </span>
            </Reveal>

            <Reveal delay={70}>
              <div className="mt-7 flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-slate-400">
                <span className="h-px w-8 bg-gradient-to-r from-acid to-transparent" />
                {profile.role}
              </div>
            </Reveal>

            <Reveal delay={130}>
              <h1 className="mt-4 font-display text-[clamp(2.65rem,6.8vw,5.1rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white">
                Building digital
                <br className="hidden sm:block" /> products that{" "}
                <span className="text-gradient">feel effortless.</span>
              </h1>
            </Reveal>

            <Reveal delay={210}>
              <p className="mt-6 max-w-[34rem] text-[0.98rem] leading-relaxed text-slate-400 sm:text-[1.05rem]">
                {profile.subheadline}
              </p>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-acid px-6 py-3.5 text-sm font-semibold text-[#0a1204] shadow-[0_0_44px_-10px_rgba(200,247,81,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#d6ff6b]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-500 group-hover:translate-x-full" />
                  <span className="relative">View selected work</span>
                  <ArrowUpRight className="relative size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-200 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-acid/40 hover:bg-white/[0.06]"
                >
                  Start a project
                  <ArrowUpRight className="size-4 text-acid" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex items-center gap-2.5 text-xs text-slate-400">
                  <MapPin className="size-3.5 text-acid/80" />
                  {profile.location}
                  <span className="text-slate-700">/</span>
                  <span className="font-mono text-[0.66rem]">
                    {profile.timezone}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {profile.socials.map((social) => {
                    const Icon = socialIcons[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target={
                          social.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noreferrer"
                        aria-label={social.label}
                        className="grid size-9 place-items-center rounded-full border border-white/[0.08] bg-white/[0.02] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-acid/45 hover:text-acid"
                      >
                        <Icon className="size-3.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                {profile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 backdrop-blur transition-colors hover:border-acid/25"
                  >
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-2xl font-medium tracking-tight text-white sm:text-[1.75rem]">
                      {stat.value}
                    </dd>
                    <p className="mt-1 text-[0.66rem] leading-snug text-slate-500 sm:text-[0.7rem]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={180} className="relative">
            <div className="relative h-[22rem] w-full sm:h-[28rem] lg:h-[40rem]">
              <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(200,247,81,0.13),transparent_62%)] blur-2xl" />
              <div className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_50%,rgba(92,225,230,0.06),transparent_60%)]" />
              <HeroVisual />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden flex-col justify-center gap-4 sm:flex">
                {stackLabels.map((layer) => (
                  <span
                    key={layer.name}
                    className="flex animate-float items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#080b11]/85 px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md"
                    style={{ animationDelay: layer.delay }}
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{
                        backgroundColor: layer.color,
                        boxShadow: `0 0 10px ${layer.color}`,
                      }}
                    />
                    <span className="font-display text-[0.78rem] font-medium tracking-tight text-white">
                      {layer.name}
                    </span>
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-slate-400">
                      {layer.role}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.06] py-6">
          <div className="flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-slate-500">
            <span className="relative flex size-4 items-center justify-center">
              <span className="absolute size-4 animate-ping rounded-full border border-acid/30" />
              <span className="size-1 rounded-full bg-acid" />
            </span>
            Scroll to explore
          </div>
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="grid size-9 place-items-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-acid/45 hover:text-acid"
          >
            <ArrowDown className="size-4" />
          </a>
        </div>
      </div>

      <div className="relative border-y border-white/[0.06] bg-white/[0.012] py-4">
        <div className="marquee-mask flex overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-9 pr-9 hover:[animation-play-state:paused]">
            {[...marqueeStack, ...marqueeStack].map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="flex shrink-0 items-center gap-9 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-slate-400"
              >
                {tech}
                <Sparkles className="size-3 text-acid/50" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
