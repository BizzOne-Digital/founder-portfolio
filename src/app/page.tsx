"use client";

import type { CSSProperties } from "react";
import {
  PawIcon,
  HandHeartIcon,
  SoundwaveIcon,
  LightningIcon,
  MirrorIcon,
  ArrowRightIcon,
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
    href: "https://share.google/4pLmnTHAJZvzAhMo9",
  },
  {
    name: "ABCL",
    tag: "Movement. Progress. Potential.",
    Icon: LightningIcon,
    logo: "/abclpng.png",
    accent: "#5f8fd6",
    href: "https://ahmedabadboxcricket.in/",
  },
  {
    name: "Aeon Salon",
    tag: "AI. Imagination. Visualization.",
    Icon: MirrorIcon,
    logo: "/logos/aeon.png",
    accent: "#d6c9e8",
    href: "https://aeonsalon.in",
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
    <main className="relative flex min-h-[100dvh] flex-col bg-void text-paper selection:bg-gold selection:text-ink md:h-[100dvh] md:overflow-hidden">
      {/* ── CITIES ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 order-1 mx-auto mt-[3vh] hidden w-full grid-cols-6 gap-x-4 px-5 md:grid md:px-10">
        {cities.map((c) => (
          <div key={c.name}>
            <p className="font-display text-[15px] text-paper md:text-lg">{c.name}</p>
            <p className="mt-0.5 text-[10px] leading-snug text-paper-70 md:text-[11px]">{c.body}</p>
          </div>
        ))}
      </div>

      {/* panorama: full, uncropped strip on mobile; full-screen backdrop from md up */}
      <div className="pointer-events-none relative order-2 aspect-[2000/1072] w-full md:absolute md:inset-0 md:order-none md:mt-0 md:aspect-auto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/world-journey.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />

        {/* comet travelling the flight path */}
        <svg
          viewBox="0 0 2000 1072"
          preserveAspectRatio="xMidYMin slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle r="10" fill="#fff6dc">
            <animateMotion dur="9s" repeatCount="indefinite" path={flightPath} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.94;1" dur="9s" repeatCount="indefinite" />
          </circle>
          <circle r="26" fill="#D4AF37" opacity="0.5" filter="blur(8px)">
            <animateMotion dur="9s" repeatCount="indefinite" path={flightPath} />
            <animate attributeName="opacity" values="0;0.5;0.5;0" keyTimes="0;0.06;0.94;1" dur="9s" repeatCount="indefinite" />
          </circle>
          {/* plane flying the route, nose follows the curve */}
          <g>
            <path
              d="M-44 0 L22 -5 L44 0 L22 5 Z M2 -4 L-14 -34 L-4 -34 L18 -4 Z M2 4 L-14 34 L-4 34 L18 4 Z M-36 -2 L-46 -16 L-39 -16 L-28 -2 Z M-36 2 L-46 16 L-39 16 L-28 2 Z"
              fill="#ffffff"
              stroke="#c9a24a"
              strokeWidth="2"
            />
            <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path={flightPath} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.06;0.94;1" dur="9s" repeatCount="indefinite" />
          </g>
        </svg>

        {/* soften the water so cards and copy read cleanly */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-void to-transparent md:h-[58%] md:via-void/85" />
      </div>

      {/* ── ECOSYSTEM ──────────────────────────────────────────────────── */}
      <div className="relative z-10 order-3 mx-auto mt-2 w-full max-w-5xl px-4 md:mt-auto md:px-6">
        <div className="mb-4 flex justify-end">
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
        <div className="flex items-end justify-center gap-1.5 pt-4 sm:gap-3 md:gap-4 md:pt-6">
          {ecosystemBrands.map((b, i) => {
            const centerIndex = (ecosystemBrands.length - 1) / 2;
            const offset = i - centerIndex;
            const rotate = offset * 6.5;
            const lift = Math.abs(offset) * 10;
            return (
              <a
                key={b.name}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={b.name}
                className="group relative aspect-[3/4] w-[19%] max-w-[180px] shrink-0 overflow-hidden rounded-xl shadow-[0_18px_40px_-12px_rgba(15,35,24,0.45)] transition-transform duration-500 ease-out [transform:rotate(var(--rot))_translateY(var(--lift))] hover:z-10 hover:[transform:rotate(0deg)_translateY(-10px)] md:aspect-auto md:h-[min(240px,28vh)] md:rounded-2xl"
                style={
                  {
                    "--rot": `${rotate}deg`,
                    "--lift": `${lift}px`,
                    transformOrigin: "bottom center",
                    background: `linear-gradient(160deg, ${b.accent}66 0%, #1B3B2B 72%)`,
                  } as CSSProperties
                }
              >
                <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4 md:p-5">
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
              </a>
            );
          })}
        </div>

        <p className="mt-8 mb-8 text-center text-[11px] leading-relaxed text-paper-70 md:mb-[4vh] md:text-[12px]">
          Different industries. One vision. Creating value that matters.
        </p>
      </div>
    </main>
  );
}
