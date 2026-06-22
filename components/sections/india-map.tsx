"use client";

import { motion } from "framer-motion";
import { plants } from "@/lib/data/plants";
import { Reveal } from "@/components/common/reveal";

const capabilityChips = [
  "Press Shop",
  "Hot Stamping",
  "Robotic Welding",
  "Laser Cutting",
  "Hydroforming",
  "Paint Shop",
  "CNC Bending",
  "Tool Room",
  "Assembly",
];

export function IndiaMap() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <Reveal>
          <div className="mb-12 max-w-[760px]">
            <div className="eyebrow">Our Pan India Presence</div>
            <h2 className="mt-4">
              14 Plants. One Integrated Network. Built For Every OEM Hub.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From Haridwar in the north to Sri City in the south — ALF
              facilities reach every major Indian mobility hub.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[24px] bg-alf-ink p-7 md:p-10">
            {/* Radial glows */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(circle at 70% 30%, rgba(215,25,32,0.22), transparent 50%), radial-gradient(circle at 30% 80%, rgba(215,25,32,0.12), transparent 50%)",
              }}
            />
            <div aria-hidden className="absolute inset-0 -z-10 grid-overlay" />

            <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
              <MapWithPins />

              <div className="text-white">
                <span className="pill bg-white/15 text-white mb-4">
                  Multi-Locational Infrastructure
                </span>
                <h3 className="text-white">
                  14 Plants Across India&apos;s Auto Heartland
                </h3>
                <p className="mt-4 text-white/70">
                  From Haridwar and Pantnagar in the north to Sri City and Hosur
                  in the south. From Nashik, Chakan, Khed City and Talegaon in
                  the west to Zaheerabad in central India.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {capabilityChips.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-heading text-xs font-semibold text-white"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <KPI value="14" label="Manufacturing Plants" />
                  <KPI value="9" label="Capabilities" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function KPI({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-heading text-4xl font-extrabold leading-none text-alf-red">
        {value}
      </div>
      <div className="mt-1 font-heading text-[12px] font-semibold uppercase tracking-[0.1em] text-white/70">
        {label}
      </div>
    </div>
  );
}

function MapWithPins() {
  return (
    <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[560px]">
      <svg
        viewBox="0 0 500 560"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        aria-label="Map of India with ALF plant locations"
      >
        {/* Main outline (stylised but recognisable) */}
        <path
          d="M150 60 C168 50 188 52 205 58 C218 62 230 70 240 65 C252 60 265 56 278 62 C290 68 300 72 312 70 C322 68 335 64 345 70 C358 78 365 90 370 102 C375 115 380 125 388 130 C398 135 405 142 405 152 C405 162 398 168 388 172 C378 175 365 175 358 180 C352 188 360 195 372 200 C385 205 395 215 398 228 C400 240 395 250 388 258 C380 268 372 278 365 285 C355 292 350 300 358 310 C365 322 360 332 348 335 C338 338 325 338 318 345 C310 355 305 368 300 380 C297 395 295 410 292 425 C290 440 285 458 278 472 C270 488 260 500 250 510 C242 518 234 528 228 536 C222 542 215 545 208 540 C202 535 198 525 198 515 C198 502 200 488 198 475 C195 462 188 450 182 440 C175 428 168 418 162 408 C155 395 150 380 148 365 C145 350 142 335 138 320 C134 305 128 290 122 278 C115 265 105 252 95 240 C85 228 80 215 82 200 C84 188 92 178 96 168 C100 158 98 148 95 138 C92 128 92 118 96 108 C100 96 108 86 118 78 C128 70 138 65 150 60 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={0.6}
        />
        {/* Northeast lobe */}
        <path
          d="M380 105 C395 100 412 105 420 115 C426 125 428 138 425 148 C420 158 410 162 400 158 C390 152 385 142 382 132 C380 122 378 112 380 105 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={0.6}
        />
        {/* Sri Lanka */}
        <path
          d="M232 528 C242 525 250 535 248 548 C244 558 234 558 226 548 C220 540 224 530 232 528 Z"
          fill="rgba(255,255,255,0.05)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth={0.5}
        />
      </svg>

      {/* Pins */}
      {plants.map((plant, i) => (
        <Pin key={plant.id} plant={plant} delay={i * 0.06} />
      ))}
    </div>
  );
}

function Pin({
  plant,
  delay,
}: {
  plant: (typeof plants)[number];
  delay: number;
}) {
  return (
    <motion.a
      href="#plant-cards"
      aria-label={plant.name}
      className="group absolute z-10 -translate-x-1/2 -translate-y-full cursor-pointer"
      style={{ left: plant.mapPosition.left, top: plant.mapPosition.top }}
      initial={{ opacity: 0, y: -8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative h-[22px] w-[22px]">
        {/* pulse */}
        <span className="absolute left-1/2 top-[2px] h-[14px] w-[14px] -translate-x-1/2 rounded-full bg-alf-red opacity-60 animate-pulse" />
        {/* dot */}
        <span className="relative z-10 mx-auto block h-[14px] w-[14px] rounded-full border-2 border-white bg-alf-red shadow-[0_0_0_3px_rgba(215,25,32,0.35)]" />
      </div>
      {/* tooltip */}
      <span className="pointer-events-none absolute -top-1.5 left-6 z-20 whitespace-nowrap rounded-full bg-white px-2.5 py-1 font-heading text-[11px] font-bold text-alf-ink opacity-0 shadow-soft transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100">
        {plant.shortName ?? plant.name}
      </span>
    </motion.a>
  );
}
