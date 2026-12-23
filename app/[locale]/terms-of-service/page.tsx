import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/navigation";
import AnimateInView from "@/components/ui/AnimateInView";
import LegalDocumentView from "@/components/ui/LegalDocumentView";
import { TERMS_CONTENT, type LegalLocale } from "@/lib/legalContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles = {
    vi: "Điều Khoản Dịch Vụ | SOHO Residence & Hotel",
    en: "Terms & Conditions | SOHO Residence & Hotel",
    zh: "服务条款 | SOHO Residence & Hotel",
  };
  const descriptions = {
    vi: "Điều khoản đặt phòng, nhận trả phòng, thanh toán, hủy phòng và nội quy lưu trú tại SOHO Residence & Hotel Quận 1, TP. Hồ Chí Minh.",
    en: "Booking terms, check-in/check-out policies, payment, cancellation, and house rules at SOHO Residence & Hotel in District 1, Ho Chi Minh City.",
    zh: "胡志明市第一郡 SOHO Residence & Hotel 预订条款、入住退房政策、付款与取消政策及住客须知。",
  };

  const lang: LegalLocale = locale === "vi" ? "vi" : locale === "zh" ? "zh" : "en";
  const canonical =
    lang === "en"
      ? "https://sohoresidencehotel.vn/terms-of-service"
      : `https://sohoresidencehotel.vn/${lang}/terms-of-service`;

  return {
    title: titles[lang],
    description: descriptions[lang],
    alternates: {
      canonical,
      languages: {
        vi: "https://sohoresidencehotel.vn/vi/terms-of-service",
        en: "https://sohoresidencehotel.vn/terms-of-service",
        "zh-CN": "https://sohoresidencehotel.vn/zh/terms-of-service",
      },
    },
  };
}

export default async function TermsOfServicePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang: LegalLocale = locale === "vi" ? "vi" : locale === "zh" ? "zh" : "en";
  const data = TERMS_CONTENT[lang];

  const backHome = lang === "vi" ? "← Về trang chủ" : lang === "zh" ? "← 返回首页" : "← Back to Home";
  const privacyLink =
    lang === "vi"
      ? "Xem Chính sách bảo mật →"
      : lang === "zh"
      ? "查看隐私政策 →"
      : "View Privacy Policy →";

  return (
    <div className="pt-20 md:pt-28 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <AnimateInView direction="up">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-px bg-[#c99a2c]" />
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-[#c99a2c]">
              {data.eyebrow}
            </span>
          </div>
          <h1 className="font-serif text-[clamp(2rem,4.5vw,3.2rem)] text-[#1e2022] mb-3">
            {data.heading}
          </h1>
          <p className="font-sans text-xs text-[#868e96] mb-8">{data.updated}</p>
        </AnimateInView>

        <LegalDocumentView doc={data} />

        <div className="mt-12 pt-6 border-t border-[#e9ecef] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="font-sans text-sm font-semibold text-[#6c757d] hover:text-[#1e2022] transition-colors"
          >
            {backHome}
          </Link>
          <Link
            href="/privacy-policy"
            className="font-sans text-sm font-semibold text-[#c99a2c] hover:text-[#a77b1b] transition-colors"
          >
            {privacyLink}
          </Link>
        </div>
      </div>
    </div>
  );
}
