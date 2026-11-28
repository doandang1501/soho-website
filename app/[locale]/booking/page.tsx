import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import BookingPageClient from "@/components/booking/BookingPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (locale === "vi") {
    return {
      title: "Đặt Phòng Trực Tuyến | SOHO Residence & Hotel",
      description:
        "Đặt phòng căn hộ dịch vụ cao cấp trực tuyến tại SOHO Residence & Hotel, Quận 1, TP.HCM. Giá tốt nhất khi đặt trực tiếp.",
    };
  }

  if (locale === "zh") {
    return {
      title: "在线预订 | SOHO Residence & Hotel",
      description: "在胡志明市第一郡 SOHO Residence & Hotel 在线预订优质服务式公寓。官方直订享最优惠价格。",
    };
  }

  return {
    title: "Online Booking | SOHO Residence & Hotel",
    description:
      "Book serviced apartments directly online at SOHO Residence & Hotel, District 1, Ho Chi Minh City. Best rates guaranteed.",
  };
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fcfcfd] flex items-center justify-center pt-20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-2 border-[#c99a2c] border-t-transparent rounded-full animate-spin" />
            <p className="font-sans text-xs text-[#6c757d]">Đang tải trang đặt phòng...</p>
          </div>
        </div>
      }
    >
      <BookingPageClient />
    </Suspense>
  );
}

