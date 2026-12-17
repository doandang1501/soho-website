"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";

export type QrPlatform = "kakao" | "wechat";

interface QrContactModalProps {
  isOpen: boolean;
  initialPlatform?: QrPlatform | null;
  onClose: () => void;
}

const PLATFORMS: Record<
  QrPlatform,
  {
    name: string;
    src: string;
    downloadName: string;
    badgeColor: string;
  }
> = {
  kakao: {
    name: "KakaoTalk",
    src: "/images/qr-kakaotalk.webp",
    downloadName: "soho-residence-kakaotalk-qr.webp",
    badgeColor: "bg-[#FEE500]/20 text-[#3C1E1E] border-[#FEE500]",
  },
  wechat: {
    name: "WeChat",
    src: "/images/qr-wechat.webp",
    downloadName: "soho-residence-wechat-qr.webp",
    badgeColor: "bg-[#07C160]/15 text-[#067D3E] border-[#07C160]/40",
  },
};

export default function QrContactModal({
  isOpen,
  initialPlatform = null,
  onClose,
}: QrContactModalProps) {
  const locale = useLocale();
  const [selected, setSelected] = useState<QrPlatform | null>(initialPlatform);

  useEffect(() => {
    if (isOpen) {
      setSelected(initialPlatform);
    }
  }, [isOpen, initialPlatform]);

  if (!isOpen) return null;

  const active = selected ? PLATFORMS[selected] : null;

  const t = {
    title:
      locale === "vi"
        ? "Kết nối qua QR"
        : locale === "zh"
        ? "扫码联系我们"
        : "Connect via QR",
    subtitle:
      locale === "vi"
        ? "Chọn ứng dụng để phóng to mã QR và lưu ảnh"
        : locale === "zh"
        ? "选择应用以放大并保存二维码"
        : "Select an app to zoom & save the QR code",
    zoomHint:
      locale === "vi"
        ? "Bấm để phóng to"
        : locale === "zh"
        ? "点击放大"
        : "Tap to zoom",
    scanHint:
      locale === "vi"
        ? "Quét mã QR hoặc lưu ảnh về máy để thêm bạn"
        : locale === "zh"
        ? "扫描二维码或保存图片至手机添加好友"
        : "Scan QR code or save image to your device",
    saveQr:
      locale === "vi"
        ? "Lưu ảnh QR"
        : locale === "zh"
        ? "保存二维码"
        : "Save QR Image",
    back:
      locale === "vi"
        ? "← Quay lại"
        : locale === "zh"
        ? "← 返回"
        : "← Back",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl border border-[#e9ecef] shadow-2xl p-5 sm:p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            {active && !initialPlatform && (
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-xs font-sans font-semibold text-[#c99a2c] hover:text-[#a77b1b] px-2 py-1 rounded-lg bg-[#fff9eb] cursor-pointer"
              >
                {t.back}
              </button>
            )}
            <div>
              <h4 className="font-serif text-lg font-semibold text-[#1e2022]">
                {active ? active.name : t.title}
              </h4>
              <p className="font-sans text-xs text-[#6c757d]">
                {active ? t.scanHint : t.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#f8f9fa] hover:bg-[#e9ecef] flex items-center justify-center text-[#6c757d] shrink-0 cursor-pointer"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* View 1: 2-Card Selector (KakaoTalk & WeChat) */}
        {!active ? (
          <div className="grid grid-cols-2 gap-3.5">
            {(["kakao", "wechat"] as QrPlatform[]).map((key) => {
              const item = PLATFORMS[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className="group flex flex-col items-center p-3.5 rounded-2xl bg-[#f8f9fa] hover:bg-white border border-[#e9ecef] hover:border-[#c99a2c] hover:shadow-md transition-all cursor-pointer"
                >
                  <span
                    className={`font-sans text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-2.5 ${item.badgeColor}`}
                  >
                    {item.name}
                  </span>
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 bg-white rounded-xl p-1.5 border border-[#e9ecef] overflow-hidden">
                    <Image
                      src={item.src}
                      alt={`${item.name} QR`}
                      width={160}
                      height={160}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="mt-2.5 font-sans text-[11px] font-semibold text-[#c99a2c]">
                    {t.zoomHint} →
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          /* View 2: Zoomed QR + Save Image Button */
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[280px] sm:max-w-[300px] aspect-square bg-[#f8f9fa] rounded-2xl p-3 border border-[#e9ecef] shadow-inner mb-5 flex items-center justify-center">
              <Image
                src={active.src}
                alt={`SOHO Residence ${active.name} QR`}
                width={320}
                height={320}
                className="w-full h-full object-contain rounded-xl bg-white"
              />
            </div>

            <a
              href={active.src}
              download={active.downloadName}
              className="w-full sm:w-auto min-w-[220px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#c99a2c] hover:bg-[#b58922] text-white font-sans text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"
                />
              </svg>
              <span>{t.saveQr}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
