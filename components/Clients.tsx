"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { clientsData, type ClientLogo } from "@/data/clients";
import { MotionReveal } from "./MotionReveal";

function ClientTile({
  client,
  mobile = false,
  decorative = false,
}: {
  client: ClientLogo;
  mobile?: boolean;
  decorative?: boolean;
}) {
  const imageAlt = decorative ? "" : `${client.name} client logo`;

  return (
    <div
      className={`flex items-center justify-center rounded-2xl border border-[#E4E4E2]/80 bg-[#FFFFFF] p-4 ${
        mobile ? "h-24 w-44 shrink-0" : "h-28 w-full"
      }`}
    >
      {client.shape === "circle" ? (
        <div className="relative h-16 w-16 overflow-hidden rounded-full bg-[#FFFFFF]">
          <Image
            src={client.src}
            alt={imageAlt}
            fill
            sizes="64px"
            className="scale-[1.08] object-cover grayscale contrast-150 brightness-110"
          />
        </div>
      ) : client.shape === "wide" ? (
        <div className="relative h-12 w-36">
          <Image
            src={client.src}
            alt={imageAlt}
            fill
            sizes="144px"
            className="object-contain grayscale contrast-150 mix-blend-multiply"
          />
        </div>
      ) : (
        <div className="relative h-16 w-28 overflow-hidden rounded-lg">
          <Image
            src={client.src}
            alt={imageAlt}
            fill
            sizes="112px"
            className="object-contain grayscale contrast-150"
          />
        </div>
      )}
    </div>
  );
}

export function Clients() {
  const topRow = clientsData.items;
  const bottomRow = [
    ...clientsData.items.slice(4),
    ...clientsData.items.slice(0, 4),
  ];

  return (
    <section
      aria-labelledby="clients-heading"
      className="overflow-hidden border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <MotionReveal>
          {/* Header Row */}
          <div className="flex items-center justify-between gap-4 pb-8">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-[#171717] text-[#FFFFFF]"
              >
                <Plus className="h-3 w-3" strokeWidth={2.5} />
              </span>
              <h2
                id="clients-heading"
                className="font-heading text-sm sm:text-base font-semibold tracking-tight text-[#171717]"
              >
                {clientsData.label}
              </h2>
            </div>

            <span className="font-mono text-xs text-[#666666]">
              {clientsData.periodBadge}
            </span>
          </div>
        </MotionReveal>

        {/* Desktop Clean Monochrome Logo Grid */}
        <MotionReveal delay={0.05}>
          <div className="hidden md:grid md:grid-cols-3 gap-4">
            {clientsData.items.map((client) => (
              <ClientTile key={client.id} client={client} />
            ))}
          </div>
        </MotionReveal>

        {/* Mobile Dual-Direction Slider: Upper from Left, Lower from Right */}
        <MotionConfig reducedMotion="never">
          <div
            aria-label="Client brands marquee"
            className="md:hidden space-y-3 overflow-hidden -mx-5"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            {/* Upper row: slides continuously from left to right */}
            <motion.div
              className="flex w-max gap-3 pr-3 will-change-transform"
              initial={{ x: "-50%" }}
              animate={{ x: "0%" }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 28,
                ease: "linear",
              }}
            >
              {[...topRow, ...topRow].map((client, idx) => (
                <ClientTile
                  key={`top-${client.id}-${idx}`}
                  client={client}
                  mobile
                  decorative
                />
              ))}
            </motion.div>

            {/* Lower row: slides continuously from right to left */}
            <motion.div
              className="flex w-max gap-3 pr-3 will-change-transform"
              initial={{ x: "0%" }}
              animate={{ x: "-50%" }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 28,
                ease: "linear",
              }}
            >
              {[...bottomRow, ...bottomRow].map((client, idx) => (
                <ClientTile
                  key={`bottom-${client.id}-${idx}`}
                  client={client}
                  mobile
                  decorative
                />
              ))}
            </motion.div>
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}
