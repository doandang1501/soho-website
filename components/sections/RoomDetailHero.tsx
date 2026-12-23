"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import AnimateInView from "@/components/ui/AnimateInView";

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

interface RoomDetailHeroProps {
  tagline:     string;
  name:        string;
  description: string;
  price:       string;
  perNight:    string;
  images:      string[];
  features:    string[];
  specs: { label: string; value: string }[];
  roomKey?: "studio" | "twobed" | "threebed";
}

export default function RoomDetailHero({
  tagline,
  name,
  description,
  price,
  perNight,
  images,
  features,
  specs,
  roomKey,
}: RoomDetailHeroProps) {
  const locale  = useLocale();
  const tNav    = useTranslations("nav");
  const tRooms  = useTranslations("rooms");
  const [active, setActive] = useState(0);

  const localePath = (href: string) =>
    locale === "en" ? href : `/${locale}${href}`;

  return (
    <div>
      {/* ── Breadcrumb ──────────────────────────────────────────────────── */}
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full pt-10 pb-4">
        <nav className="flex items-center gap-2 font-sans text-xs text-[#6c757d]" aria-label="Breadcrumb">
          <Link href={localePath("/")} className="hover:text-[var(--color-gold)] transition-colors duration-200">
            {tNav("home")}
          </Link>
          <span className="opacity-40">/</span>
          <Link href={localePath("/rooms")} className="hover:text-[var(--color-gold)] transition-colors duration-200">
            {tNav("rooms")}
          </Link>
          <span className="opacity-40">/</span>
          <span className="text-[var(--color-gold)]">{tagline}</span>
        </nav>
      </div>

      {/* ── Main layout ─────────────────────────────────────────────────── */}
      <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left — Gallery */}
          <div className="flex flex-col gap-3">
            {/* Main image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#f8f9fa] border border-[#e9ecef]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE } }}
                  exit={{   opacity: 0, scale: 0.97, transition: { duration: 0.3,  ease: EASE } }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[active]}
                    alt={`${name} — hình ảnh ${active + 1}`}
                    fill
                    priority={active === 0}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={90}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Gold corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--color-gold)] z-10 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--color-gold)] z-10 pointer-events-none" />
            </div>

            {/* Thumbnail strip */}
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${images.length}, 1fr)` }}>
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`
                    relative aspect-[4/3] overflow-hidden transition-all duration-300 border border-[#e9ecef]
                    ${i === active ? "ring-1 ring-[var(--color-gold)] opacity-100" : "opacity-60 hover:opacity-90"}
                  `}
                  aria-label={`Xem ảnh ${i + 1}`}
                >
                  <Image src={src} alt={`Ảnh thu nhỏ ${i + 1}`} fill className="object-cover" sizes="15vw" />
                </button>
              ))}
            </div>

            {/* Image Disclaimer */}
            <p className="font-sans text-[11px] text-[#6c757d] italic mt-2">
              * {tRooms("imageDisclaimer")}
            </p>
          </div>

          {/* Right — Info */}
          <div className="flex flex-col">
            <AnimateInView direction="right" delay={0.05}>
              <div className="flex items-center gap-3 mb-3">
                <span className="block w-6 h-px bg-[var(--color-gold)]" />
                <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-[var(--color-gold)] font-medium">
                  {tagline}
                </span>
              </div>
            </AnimateInView>

            <AnimateInView direction="right" delay={0.1}>
              {/* Single H1 per room page */}
              <h1 className="font-serif text-[clamp(1.8rem,3.5vw,3rem)] text-[#1e2022] mb-5 leading-tight">
                {name}
              </h1>
            </AnimateInView>

            <AnimateInView direction="right" delay={0.15}>
              <p className="font-sans text-sm sm:text-base text-[#6c757d] leading-relaxed mb-8">
                {description}
              </p>
            </AnimateInView>

            {/* Specs grid — 2x2 layout (Mobile & Desktop) + Full-width Bed Type line */}
            <AnimateInView direction="right" delay={0.2}>
              {(() => {
                const roomMeta =
                  roomKey === "studio"
                    ? {
                        bedrooms: locale === "vi" ? "Không gian mở" : locale === "zh" ? "开放式" : "Open plan",
                        bathrooms: locale === "vi" ? "1 phòng tắm" : locale === "zh" ? "1间浴室" : "1 Bathroom",
                      }
                    : roomKey === "twobed"
                    ? {
                        bedrooms: locale === "vi" ? "2 phòng ngủ" : locale === "zh" ? "2间卧室" : "2 Bedrooms",
                        bathrooms: locale === "vi" ? "1 phòng tắm" : locale === "zh" ? "1间浴室" : "1 Bathroom",
                      }
                    : {
                        bedrooms: locale === "vi" ? "3 phòng ngủ" : locale === "zh" ? "3间卧室" : "3 Bedrooms",
                        bathrooms: locale === "vi" ? "2 phòng tắm" : locale === "zh" ? "2间浴室" : "2 Bathrooms",
                      };

                const sizeVal = specs[0]?.value || "";
                const guestsVal = specs[1]?.value || "";
                const bedVal = specs[2]?.value || "";
                const bedroomLabel = locale === "vi" ? "Phòng ngủ" : locale === "zh" ? "卧室" : "Bedrooms";
                const bathroomLabel = locale === "vi" ? "Phòng tắm" : locale === "zh" ? "浴室" : "Bathrooms";
                const bedTypePrefix = locale === "vi" ? "Loại giường:" : locale === "zh" ? "床型：" : "Bed type:";

                return (
                  <div className="mb-8 rounded-2xl border border-[#e9ecef] bg-[#f8f9fa] p-4 sm:p-5">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white border border-[#e9ecef] p-3.5 text-center">
                        <span className="block font-sans text-[10px] tracking-[0.14em] uppercase text-[#6c757d] mb-1">
                          {specs[0]?.label}
                        </span>
                        <span className="block font-sans text-sm sm:text-base font-semibold text-[#1e2022]">
                          {sizeVal}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white border border-[#e9ecef] p-3.5 text-center">
                        <span className="block font-sans text-[10px] tracking-[0.14em] uppercase text-[#6c757d] mb-1">
                          {specs[1]?.label}
                        </span>
                        <span className="block font-sans text-sm sm:text-base font-semibold text-[#1e2022]">
                          {guestsVal}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white border border-[#e9ecef] p-3.5 text-center">
                        <span className="block font-sans text-[10px] tracking-[0.14em] uppercase text-[#6c757d] mb-1">
                          {bedroomLabel}
                        </span>
                        <span className="block font-sans text-sm sm:text-base font-semibold text-[#1e2022]">
                          {roomMeta.bedrooms}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white border border-[#e9ecef] p-3.5 text-center">
                        <span className="block font-sans text-[10px] tracking-[0.14em] uppercase text-[#6c757d] mb-1">
                          {bathroomLabel}
                        </span>
                        <span className="block font-sans text-sm sm:text-base font-semibold text-[#1e2022]">
                          {roomMeta.bathrooms}
                        </span>
                      </div>
                    </div>
                    {bedVal && (
                      <p className="mt-3.5 pt-3 border-t border-[#e9ecef] font-sans text-xs sm:text-sm text-[#495057]">
                        <span className="font-semibold text-[#1e2022]">{bedTypePrefix}</span> {bedVal}
                      </p>
                    )}
                  </div>
                );
              })()}
            </AnimateInView>

            {/* Features */}
            <AnimateInView direction="right" delay={0.25}>
              <ul className="flex flex-wrap gap-2 mb-8">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-1.5 font-sans text-xs text-[#6c757d] border border-[#e9ecef] px-3 py-1.5 bg-[#f8f9fa]"
                  >
                    <span className="text-[var(--color-gold)] text-[10px]">✦</span>
                    {f}
                  </li>
                ))}
              </ul>
            </AnimateInView>

            {/* Price + CTA */}
            <AnimateInView direction="right" delay={0.3}>
              <div className="border-t border-[#e9ecef] pt-7">
                <div className="rounded-2xl bg-[#f8f9fa] border border-[#e9ecef] p-5 sm:p-6 space-y-4">
                  <div className="space-y-1.5">
                    <span className="block font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6c757d]">
                      {tRooms("startingRateLabel")}
                    </span>
                    <div className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--color-gold)] leading-snug whitespace-nowrap">
                      {roomKey ? tRooms(`${roomKey}.startingRateDisplay`) : `${price} ${perNight}`}
                    </div>
                    {roomKey && (
                      <p className="font-sans text-sm font-medium text-[#1e2022] pt-1">
                        {tRooms(`${roomKey}.standardGuestsNote`)}
                      </p>
                    )}
                    <p className="font-sans text-xs sm:text-sm text-[#6c757d] leading-relaxed">
                      {tRooms("startingRateNote")}
                    </p>
                  </div>

                  <Link
                    href={roomKey ? `/booking?preselectedRoomKey=${roomKey}` : "/booking"}
                    className="
                      w-full inline-flex items-center justify-center gap-3 rounded-xl
                      bg-[var(--color-gold)] text-[var(--color-charcoal)]
                      font-sans font-semibold text-xs tracking-[0.16em] uppercase
                      px-6 py-4 transition-all duration-300
                      hover:bg-[var(--color-gold-light)]
                      hover:shadow-[0_0_30px_rgba(201,168,76,0.25)]
                      active:scale-[0.99] group cursor-pointer
                    "
                  >
                    {tRooms("checkRatesCta")}
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </AnimateInView>
          </div>

        </div>
      </div>
    </div>
  );
}
