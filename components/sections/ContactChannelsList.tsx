"use client";

import { useState } from "react";
import AnimateInView from "@/components/ui/AnimateInView";
import QrContactModal, { type QrPlatform } from "@/components/ui/QrContactModal";

const CONTACT_CHANNELS = [
  {
    id: "email",
    icon: "✉",
    label: "Email",
    value: "booking@sohoresidencehotel.vn",
    href: "mailto:booking@sohoresidencehotel.vn",
    qrPlatform: null as QrPlatform | null,
  },
  {
    id: "phone",
    icon: "📞",
    label: "Phone / Zalo",
    value: "(+84) 91 771 9966",
    href: "tel:+84917719966",
    qrPlatform: null as QrPlatform | null,
  },
  {
    id: "whatsapp",
    icon: "💬",
    label: "WhatsApp / Viber",
    value: "(+84) 91 771 9966",
    href: "https://wa.me/84917719966",
    qrPlatform: null as QrPlatform | null,
  },
  {
    id: "kakao",
    icon: "💛",
    label: "KakaoTalk",
    value: "sohoresidencehotel",
    href: null as string | null,
    qrPlatform: "kakao" as QrPlatform,
  },
  {
    id: "wechat",
    icon: "💚",
    label: "WeChat",
    value: "sohoresidencehotel",
    href: null as string | null,
    qrPlatform: "wechat" as QrPlatform,
  },
  {
    id: "address",
    icon: "📍",
    label: "Address",
    value: "100 Cô Giang, Cầu Ông Lãnh, HCMC",
    href: "https://maps.google.com/?q=QM7V%2BFR+Cau+Ong+Lanh,+Ho+Chi+Minh,+Vietnam",
    qrPlatform: null as QrPlatform | null,
  },
] as const;

export default function ContactChannelsList() {
  const [qrPlatform, setQrPlatform] = useState<QrPlatform | null>(null);

  const cardClass =
    "group w-full text-left flex items-start gap-5 p-6 border border-[#e9ecef] bg-[#f8f9fa] hover:border-[rgba(201,168,76,0.45)] hover:bg-[rgba(201,168,76,0.04)] transition-all duration-300 cursor-pointer";

  return (
    <>
      <div className="lg:col-span-2 flex flex-col gap-4">
        {CONTACT_CHANNELS.map((ch, i) => {
          const inner = (
            <>
              <span className="text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                {ch.icon}
              </span>
              <div className="min-w-0">
                <span className="block font-sans text-[10px] tracking-[0.18em] uppercase text-[#6c757d] mb-1">
                  {ch.label}
                </span>
                <span className="block font-sans text-sm text-[#1e2022] group-hover:text-[var(--color-gold)] transition-colors duration-300 break-all">
                  {ch.value}
                </span>
              </div>
              <span className="ml-auto self-center text-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm shrink-0">
                {ch.qrPlatform ? "QR →" : "→"}
              </span>
            </>
          );

          return (
            <AnimateInView key={ch.id} delay={i * 0.08} direction="left">
              {ch.href ? (
                <a
                  href={ch.href}
                  target={ch.href.startsWith("http") ? "_blank" : undefined}
                  rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={cardClass}
                >
                  {inner}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setQrPlatform(ch.qrPlatform)}
                  className={cardClass}
                >
                  {inner}
                </button>
              )}
            </AnimateInView>
          );
        })}
      </div>

      <QrContactModal
        isOpen={!!qrPlatform}
        initialPlatform={qrPlatform}
        onClose={() => setQrPlatform(null)}
      />
    </>
  );
}
