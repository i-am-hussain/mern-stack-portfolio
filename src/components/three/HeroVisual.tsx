"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="size-44 animate-pulse rounded-full bg-[radial-gradient(circle,rgba(200,247,81,0.14),transparent_65%)]" />
    </div>
  ),
});

export default function HeroVisual() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <HeroScene />
    </div>
  );
}
