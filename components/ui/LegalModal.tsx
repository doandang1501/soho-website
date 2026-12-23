"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import {
  PRIVACY_POLICY_CONTENT,
  TERMS_CONTENT,
  type LegalLocale,
} from "@/lib/legalContent";
import LegalDocumentView from "@/components/ui/LegalDocumentView";

export type LegalDocType = "privacy" | "terms";

interface LegalModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
}

export default function LegalModal({ docType, onClose }: LegalModalProps) {
  const locale = useLocale();
  const lang: LegalLocale = locale === "vi" ? "vi" : locale === "zh" ? "zh" : "en";

  useEffect(() => {
    if (!docType) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [docType, onClose]);

  if (!docType) return null;

  const doc =
    docType === "privacy"
      ? PRIVACY_POLICY_CONTENT[lang]
      : TERMS_CONTENT[lang];

  const closeLabel =
    lang === "vi" ? "Đóng" : lang === "zh" ? "关闭" : "Close";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[85vh] bg-white rounded-2xl border border-[#e9ecef] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#e9ecef] bg-white shrink-0">
          <div>
            <span className="block font-sans text-[10px] font-bold tracking-[0.22em] uppercase text-[#c99a2c] mb-1">
              {doc.eyebrow}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1e2022]">
              {doc.heading}
            </h3>
            <p className="font-sans text-xs text-[#868e96] mt-0.5">
              {doc.updated}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#f8f9fa] hover:bg-[#e9ecef] flex items-center justify-center text-[#6c757d] shrink-0 cursor-pointer"
            aria-label={closeLabel}
          >
            ✕
          </button>
        </div>

        {/* Scrollable Legal Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 overscroll-contain">
          <LegalDocumentView doc={doc} compact />
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-[#e9ecef] bg-[#f8f9fa] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#c99a2c] hover:bg-[#b58922] text-white font-sans text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
