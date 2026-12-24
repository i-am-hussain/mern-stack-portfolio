"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin } from "lucide-react";

import { profile } from "@/data/portfolio";

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2);

export default function Portrait() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[3.5rem] bg-[radial-gradient(circle_at_50%_15%,rgba(200,247,81,0.14),transparent_65%)] blur-2xl" />

      <div className="pointer-events-none absolute -right-4 -top-4 size-24 rounded-tr-[2rem] border-r border-t border-acid/30" />
      <div className="pointer-events-none absolute -bottom-4 -left-4 size-24 rounded-bl-[2rem] border-b border-l border-cyan/30" />

      <div className="rounded-[2.2rem] bg-gradient-to-br from-acid/45 via-white/10 to-cyan/35 p-px shadow-[0_40px_90px_-45px_rgba(0,0,0,0.95)]">
        <div className="rounded-[calc(2.2rem-1px)] bg-[#070a10] p-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] bg-[#070c13]">
            <div
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center"
            >
              <div className="grid-lines absolute inset-0 opacity-60" />
              <span className="text-gradient relative font-display text-[5.5rem] font-semibold leading-none">
                {initials}
              </span>
            </div>

            {failed || !profile.photo ? null : (
              <Image
                src={profile.photo}
                alt={profile.photoAlt}
                fill
                unoptimized
                sizes="(min-width: 1024px) 22rem, 80vw"
                className="object-cover object-center"
                onError={() => setFailed(true)}
              />
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03060b] via-[#03060b]/15 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-xl font-medium tracking-tight text-white">
                {profile.name}
              </p>
              <p className="mt-0.5 text-xs text-acid">{profile.role}</p>
            </div>

            <span className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#06090f]/70 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-slate-300 backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-acid opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-acid" />
              </span>
              MERN
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#080b11] px-3.5 py-1.5 text-[0.68rem] text-slate-300 shadow-[0_18px_40px_-15px_rgba(0,0,0,0.9)]">
        <MapPin className="size-3 text-acid" />
        {profile.location}
      </div>
    </div>
  );
}
