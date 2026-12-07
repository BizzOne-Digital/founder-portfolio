"use client";

import type { CSSProperties } from "react";
import {
  PawIcon,
  HandHeartIcon,
  SoundwaveIcon,
  LightningIcon,
  MirrorIcon,
  ArrowRightIcon,
  ExternalLinkIcon,
} from "./components/Icons";

// ─── DATA ───────────────────────────────────────────────────────────────────

const cities = [
  { name: "India", body: "The spark of creation." },
  { name: "Paris", body: "Turning ideas into action." },
  { name: "NYC", body: "Building with purpose." },
  { name: "London", body: "Brands that connect." },
  { name: "Singapore", body: "Scaling impact. Deepening roots." },
  { name: "Toronto", body: "Building toward forever." },
];

const ecosystemBrands = [
  {
    name: "DTdogs.ca",
    tag: "Companionship. Loyalty. Love.",
    Icon: PawIcon,
    logo: "/dtdogs-white.png",
    accent: "#c99a5e",
    href: "https://dtdogs.ca",
  },
  {
    name: "Kroak Studiyo",
    tag: "Sound. Emotion. Connection.",
    Icon: SoundwaveIcon,
    logo: "/kroakpng.png",
    accent: "#9d8bd6",
    href: "#",
  },
  {
    name: "ABCL",
    tag: "Movement. Progress. Potential.",
    Icon: LightningIcon,
    logo: "/abclpng.png",
    accent: "#5f8fd6",
    href: "#",
  },
  {
    name: "Aeon Salon",
    tag: "AI. Imagination. Visualization.",
    Icon: MirrorIcon,
    logo: "/logos/aeon.png",
    accent: "#d6c9e8",
    href: "#",
  },
  {
    name: "Handandpaw.in",
    tag: "Care. Trust. Family.",
    Icon: HandHeartIcon,
    logo: "/handandpaw-white.png",
    accent: "#8fae8b",
    href: "https://handandpaw.in",
  },
];

// flight path traced roughly over the gold line in the artwork (viewBox 2000×1072)
const flightPath =
  "M0 225 C 90 280, 140 380, 230 370 S 330 200, 420 205 S 700 120, 860 170 S 1080 190, 1170 135 S 1450 60, 1620 95 S 1900 150, 2000 240";

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <main className="relative flex h-[100dvh] flex-col overflow-hidden bg-void text-paper selection:bg-gold selection:text-ink">
      {/* panorama backdrop */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/world-journey.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
      />

      {/* comet travelling the flight path */}
      <svg
        viewBox="0 0 2000 1072"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle className="comet" r="7" fill="#fff6dc">
          <animateMotion dur="9s" repeatCount="indefinite" path={flightPath} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.94;1" dur="9s" repeatCount="indefinite" />
        </circle>
        <circle className="comet" r="18" fill="#D4AF37" opacity="0.5" filter="blur(6px)">
          <animateMotion dur="9s" repeatCount="indefinite" path={flightPath} />
          <animate attributeName="opacity" values="0;0.5;0.5;0" keyTimes="0;0.06;0.94;1" dur="9s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* soften the water so cards and copy read cleanly */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-void via-void/85 to-transparent" />

      {/* ── CITIES ─────────────────────────────────────────────────────── */}
      <div className="relative mt-[3vh] flex w-full flex-col gap-6 px-6 md:px-10 lg:flex-row lg:items-start lg:gap-12">
        {/* on desktop the heading floats mid-left, below the cities row */}
        <div className="shrink-0 lg:fixed lg:left-10 lg:top-[50vh]">
          <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gold">The Ecosystem</p>
          <h1 className="font-display text-[1.8rem] font-normal leading-tight text-paper md:text-[2.4rem]">
            Five worlds.
            <br />
            One vision.
          </h1>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-x-6 gap-y-4 sm:grid-cols-6">
          {cities.map((c) => (
            <div key={c.name}>
              <p className="font-display text-base text-paper md:text-lg">{c.name}</p>
              <p className="mt-1 text-[10px] leading-snug text-paper-70 md:text-[11px]">{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── ECOSYSTEM ──────────────────────────────────────────────────── */}
      <div className="relative mx-auto mt-auto w-full max-w-5xl px-6">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="text-[12px] text-paper-70">Different expressions. Unified purpose.</p>
          <a
            href="https://sunnyism.pro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-paper-30 bg-white/40 px-5 py-2 text-[10px] uppercase tracking-wider text-paper backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            Connect with me <ArrowRightIcon size={11} />
          </a>
        </div>

        {/* curved fan gallery — five brand panels tilted like an opened hand of cards */}
        <div className="flex items-end justify-center gap-2 pt-6 sm:gap-3 md:gap-4">
          {ecosystemBrands.map((b, i) => {
            const isLive = b.href !== "#";
            const centerIndex = (ecosystemBrands.length - 1) / 2;
            const offset = i - centerIndex;
            const rotate = offset * 6.5;
            const lift = Math.abs(offset) * 14;
            return (
              <a
                key={b.name}
                href={b.href}
                target={isLive ? "_blank" : undefined}
                rel={isLive ? "noopener noreferrer" : undefined}
                className={`group relative h-[150px] w-[19%] max-w-[180px] shrink-0 overflow-hidden rounded-2xl shadow-[0_18px_40px_-12px_rgba(15,35,24,0.45)] transition-transform duration-500 ease-out [transform:rotate(var(--rot))_translateY(var(--lift))] hover:z-10 hover:[transform:rotate(0deg)_translateY(-10px)] sm:h-[190px] md:h-[min(240px,28vh)] ${
                  isLive ? "cursor-pointer" : "cursor-default"
                }`}
                style={
                  {
                    "--rot": `${rotate}deg`,
                    "--lift": `${lift}px`,
                    transformOrigin: "bottom center",
                    background: `linear-gradient(160deg, ${b.accent}66 0%, #1B3B2B 72%)`,
                  } as CSSProperties
                }
              >
                <div className="absolute inset-x-0 top-0 bottom-14 flex items-center justify-center p-5">
                  {b.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={b.logo}
                      alt={`${b.name} logo`}
                      className="max-h-full max-w-full object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                    />
                  ) : (
                    <b.Icon size={26} color={b.accent} />
                  )}
                </div>
                <div className="absolute inset-x-0 bottom-0 px-2 pb-3 text-center sm:px-3">
                  <p className="flex items-center justify-center gap-1 text-[10px] font-medium text-white sm:text-[12px]">
                    {b.name}
                    {isLive && <ExternalLinkIcon size={9} color="rgba(255,255,255,0.6)" />}
                  </p>
                  <p className="mt-0.5 hidden text-[9px] leading-snug text-white/60 sm:block">{b.tag}</p>
                </div>
              </a>
            );
          })}
        </div>

        <p className="mt-8 mb-[4vh] text-center text-[11px] leading-relaxed text-paper-70 md:text-[12px]">
          Different expressions, one philosophy — brands that solve real human needs,
          <br className="hidden sm:block" />
          built with technology and care.
        </p>
      </div>
    </main>
  );
}
