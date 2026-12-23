"use client";

import { useState, useEffect, useRef, useMemo, useTransition } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import DatePicker from "@/components/ui/DatePicker";
import LegalModal, { type LegalDocType } from "@/components/ui/LegalModal";
import type { AvailableRoomType, RatePlan } from "@/lib/gohost";
import { Link, useRouter } from "@/navigation";

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const WISE_CURRENCIES = [
  {
    code: "SGD",
    name: "Đô la Singapore (SGD)",
    method: "FAST / PayNow",
    bank: "Wise Asia-Pacific Pte. Ltd.",
    accountNumber: "337-134-96",
    codeLabel: "Bank Code",
    codeValue: "0516",
  },
  {
    code: "GBP",
    name: "Bảng Anh (GBP)",
    method: "Faster Payments",
    bank: "Wise Payments Limited",
    accountNumber: "67509291",
    codeLabel: "Sort Code",
    codeValue: "60-84-64",
  },
  {
    code: "CAD",
    name: "Đô la Canada (CAD)",
    method: "EFT",
    bank: "Wise Payments Canada Inc.",
    accountNumber: "104260989",
    codeLabel: "Institution / Branch",
    codeValue: "Institution: 705 | Branch: 00001",
  },
  {
    code: "PHP",
    name: "Peso Philippines (PHP)",
    method: "InstaPay",
    bank: "Wise Pilipinas Inc.",
    accountNumber: "2012265198",
    codeLabel: "BRSTN",
    codeValue: "01828-001-6",
  },
  {
    code: "NZD",
    name: "Đô la New Zealand (NZD)",
    method: "Local {txt.wiseBankTransfer}",
    bank: "Wise Payments New Zealand Ltd.",
    accountNumber: "04-2021-0438828-89",
  },
  {
    code: "EUR",
    name: "Euro (EUR)",
    method: "SEPA Instant",
    bank: "Wise Europe SA",
    accountNumber: "BE73 9030 5992 7760",
    codeLabel: "IBAN",
    codeValue: "BE73 9030 5992 7760",
  },
];

// ── Copy Icon Only Button ─────────────────────────────────────────────────────
function CopyIconButton({
  valueToCopy,
  title = "Sao chép",
}: {
  valueToCopy: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(valueToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={title}
      className="p-1 rounded text-[#6c757d] hover:text-[#c99a2c] hover:bg-[#c99a2c]/10 transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
      aria-label={title}
    >
      {copied ? (
        <span className="text-[10px] text-emerald-600 font-sans font-semibold flex items-center gap-0.5 shrink-0">
          ✓ Đã chép
        </span>
      ) : (
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
    </button>
  );
}

// ── Currency Flag SVG Component ───────────────────────────────────────────────
function CurrencyFlag({ code }: { code: string }) {
  switch (code) {
    case "SGD":
      return (
        <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 640 480">
          <path fill="#ed2939" d="M0 0h640v240H0z" />
          <path fill="#fff" d="M0 240h640v240H0z" />
          <path fill="#fff" d="M205 120a70 70 0 1 1-140 0 70 70 0 0 1 140 0" />
          <path fill="#ed2939" d="M216 120a60 60 0 1 1-120 0 60 60 0 0 1 120 0" />
        </svg>
      );
    case "GBP":
      return (
        <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 640 480">
          <path fill="#012169" d="M0 0h640v480H0z" />
          <path fill="#fff" d="m75 0 245 180L565 0h75v60L435 240l205 180v60h-75L320 300 75 480H0v-60l205-180L0 60V0z" />
          <path fill="#c8102e" d="m425 285 215 155v40h-40L390 320zm-210-90L0 40V0h40l210 160zm-15 90L0 440v40h40l185-140zm240-90L640 40V0h-40L380 150z" />
          <path fill="#fff" d="M260 0h120v480H260zM0 180h640v120H0z" />
          <path fill="#c8102e" d="M280 0h80v480h-80zM0 200h640v80H0z" />
        </svg>
      );
    case "CAD":
      return (
        <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 640 480">
          <path fill="#f00" d="M0 0h160v480H0zm480 0h160v480H480z" />
          <path fill="#fff" d="M160 0h320v480H160z" />
          <path fill="#f00" d="m320 90 20 40 40-10-15 45 35 15-30 20 15 40-40-10-5 50h-40l-5-50-40 10 15-40-30-20 35-15-15-45 40 10z" />
        </svg>
      );
    case "PHP":
      return (
        <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 640 480">
          <path fill="#0038a8" d="M0 0h640v240H0z" />
          <path fill="#ce1126" d="M0 240h640v240H0z" />
          <path fill="#fff" d="m0 0 360 240L0 480z" />
          <circle cx="110" cy="240" r="40" fill="#fcd116" />
        </svg>
      );
    case "NZD":
      return (
        <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 640 480">
          <path fill="#00247d" d="M0 0h640v480H0z" />
          <path fill="#fff" d="m0 0 240 180H0zm320 0-80 60V0zM0 240l80-60H0z" />
          <path fill="#cc142b" d="m480 120 10 30h30l-25 20 10 30-25-20-25 20 10-30-25-20h30zm80 140 8 24h24l-20 16 8 24-20-16-20 16 8-24-20-16h24z" />
        </svg>
      );
    case "EUR":
      return (
        <svg className="w-5 h-3.5 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 640 480">
          <path fill="#039" d="M0 0h640v480H0z" />
          <circle cx="320" cy="140" r="14" fill="#fc0" />
          <circle cx="320" cy="340" r="14" fill="#fc0" />
          <circle cx="220" cy="240" r="14" fill="#fc0" />
          <circle cx="420" cy="240" r="14" fill="#fc0" />
          <circle cx="250" cy="170" r="14" fill="#fc0" />
          <circle cx="390" cy="170" r="14" fill="#fc0" />
          <circle cx="250" cy="310" r="14" fill="#fc0" />
          <circle cx="390" cy="310" r="14" fill="#fc0" />
        </svg>
      );
    default:
      return null;
  }
}

// ── Default Room Specs Info ───────────────────────────────────────────────────
const DEFAULT_HIGHLIGHTED_AMENITIES: Record<string, string[]> = {
  vi: ["Có ban công", "Có bếp", "Có máy giặt", "Có WiFi"],
  en: ["Private balcony", "Kitchen", "Washing machine", "Free WiFi"],
  zh: ["有阳台", "有厨房", "有洗衣机", "有WiFi"],
};

const ROOM_EXTRAS: Record<
  string,
  {
    bed: string;
    size: string;
    amenities: string[];
    descriptionVi: string;
    descriptionEn: string;
    descriptionZh: string;
  }
> = {
  studio: {
    bed: "1 Queen",
    size: "30m²",
    amenities: [
      "WiFi miễn phí",
      "Máy lạnh 2 chiều",
      "Smart TV",
      "Bếp nấu riêng",
      "Tủ lạnh & lò vi sóng",
      "Máy giặt & ban công riêng",
    ],
    descriptionVi:
      "Không gian hiện đại, ấm cúng và đầy đủ tiện nghi bếp, máy giặt riêng — lý tưởng cho 2-3 khách.",
    descriptionEn:
      "Modern and cozy living space with private kitchen and washing machine — ideal for 2-3 guests.",
    descriptionZh: "现代温馨的居住空间，配有独立厨房与专属洗衣机，适合2-3人入住。",
  },
  twobed: {
    bed: "1 Queen, 1 Double",
    size: "55m²",
    amenities: [
      "WiFi miễn phí",
      "Máy lạnh từng phòng",
      "Smart TV phòng khách",
      "Bếp đầy đủ dụng cụ",
      "Tủ lạnh 2 cánh",
      "Máy giặt & ban công thoáng",
    ],
    descriptionVi:
      "Căn hộ 2 phòng ngủ tiện nghi, phù hợp cho gia đình hoặc nhóm bạn từ 4-6 khách nghỉ dưỡng tại Quận 1.",
    descriptionEn:
      "Comfortable 2-bedroom residence, perfect for families or small groups of 4-6 guests.",
    descriptionZh: "舒适的两居室公寓，非常适合4-6人的家庭或朋友结伴出行。",
  },
  threebed: {
    bed: "2 Queen, 1 Double",
    size: "95m²",
    amenities: [
      "WiFi miễn phí",
      "Máy lạnh từng phòng",
      "Smart TV lớn",
      "Bếp nấu gia đình",
      "Bàn ăn & phòng khách rộng",
      "Máy giặt & ban công dài",
    ],
    descriptionVi:
      "Không gian 95m² sang trọng với 3 phòng ngủ riêng biệt, phòng khách rộng rãi cho đại gia đình 6-8 khách.",
    descriptionEn:
      "Spacious 95m² luxury residence featuring 3 private bedrooms and large living area for 6-8 guests.",
    descriptionZh: "豪华95平米三居室公寓，拥有宽敞客厅与独立卧室，适合6-8人大家庭入住。",
  },
};

// ── Country Dial Code Definitions ─────────────────────────────────────────────
export interface CountryDialCode {
  code: string; // ISO 3166-1 alpha-2 (VN, KR, US, ...)
  nameVi: string;
  nameEn: string;
  dialCode: string;
  numericDial: number;
  flag: string;
}

// 10 thị trường khách du lịch hàng đầu đến Việt Nam (Tổng cục Du lịch Việt Nam)
const TOP_TOURIST_COUNTRIES: CountryDialCode[] = [
  { code: "VN", nameVi: "Việt Nam", nameEn: "Vietnam", dialCode: "+84", numericDial: 84, flag: "🇻🇳" },
  { code: "KR", nameVi: "Hàn Quốc", nameEn: "South Korea", dialCode: "+82", numericDial: 82, flag: "🇰🇷" },
  { code: "CN", nameVi: "Trung Quốc", nameEn: "China", dialCode: "+86", numericDial: 86, flag: "🇨🇳" },
  { code: "TW", nameVi: "Đài Loan", nameEn: "Taiwan", dialCode: "+886", numericDial: 886, flag: "🇹🇼" },
  { code: "US", nameVi: "Hoa Kỳ (USA)", nameEn: "United States", dialCode: "+1", numericDial: 1, flag: "🇺🇸" },
  { code: "JP", nameVi: "Nhật Bản", nameEn: "Japan", dialCode: "+81", numericDial: 81, flag: "🇯🇵" },
  { code: "MY", nameVi: "Malaysia", nameEn: "Malaysia", dialCode: "+60", numericDial: 60, flag: "🇲🇾" },
  { code: "AU", nameVi: "Úc (Australia)", nameEn: "Australia", dialCode: "+61", numericDial: 61, flag: "🇦🇺" },
  { code: "TH", nameVi: "Thái Lan", nameEn: "Thailand", dialCode: "+66", numericDial: 66, flag: "🇹🇭" },
  { code: "IN", nameVi: "Ấn Độ", nameEn: "India", dialCode: "+91", numericDial: 91, flag: "🇮🇳" },
];

// Từ vị trí 11 trở đi: Xếp hạng theo số mã vùng (numeric dial code tăng dần)
const OTHER_COUNTRIES: CountryDialCode[] = [
  { code: "CA", nameVi: "Canada", nameEn: "Canada", dialCode: "+1", numericDial: 1, flag: "🇨🇦" },
  { code: "RU", nameVi: "Nga", nameEn: "Russia", dialCode: "+7", numericDial: 7, flag: "🇷🇺" },
  { code: "KZ", nameVi: "Kazakhstan", nameEn: "Kazakhstan", dialCode: "+7", numericDial: 7, flag: "🇰🇿" },
  { code: "EG", nameVi: "Ai Cập", nameEn: "Egypt", dialCode: "+20", numericDial: 20, flag: "🇪🇬" },
  { code: "ZA", nameVi: "Nam Phi", nameEn: "South Africa", dialCode: "+27", numericDial: 27, flag: "🇿🇦" },
  { code: "GR", nameVi: "Hy Lạp", nameEn: "Greece", dialCode: "+30", numericDial: 30, flag: "🇬🇷" },
  { code: "NL", nameVi: "Hà Lan", nameEn: "Netherlands", dialCode: "+31", numericDial: 31, flag: "🇳🇱" },
  { code: "BE", nameVi: "Bỉ", nameEn: "Belgium", dialCode: "+32", numericDial: 32, flag: "🇧🇪" },
  { code: "FR", nameVi: "Pháp", nameEn: "France", dialCode: "+33", numericDial: 33, flag: "🇫🇷" },
  { code: "ES", nameVi: "Tây Ban Nha", nameEn: "Spain", dialCode: "+34", numericDial: 34, flag: "🇪🇸" },
  { code: "PT", nameVi: "Bồ Đào Nha", nameEn: "Portugal", dialCode: "+351", numericDial: 351, flag: "🇵🇹" },
  { code: "IE", nameVi: "Ireland", nameEn: "Ireland", dialCode: "+353", numericDial: 353, flag: "🇮🇪" },
  { code: "HU", nameVi: "Hungary", nameEn: "Hungary", dialCode: "+36", numericDial: 36, flag: "🇭🇺" },
  { code: "IT", nameVi: "Ý (Italy)", nameEn: "Italy", dialCode: "+39", numericDial: 39, flag: "🇮🇹" },
  { code: "RO", nameVi: "Romania", nameEn: "Romania", dialCode: "+40", numericDial: 40, flag: "🇷🇴" },
  { code: "CH", nameVi: "Thụy Sĩ", nameEn: "Switzerland", dialCode: "+41", numericDial: 41, flag: "🇨🇭" },
  { code: "AT", nameVi: "Áo", nameEn: "Austria", dialCode: "+43", numericDial: 43, flag: "🇦🇹" },
  { code: "GB", nameVi: "Vương quốc Anh", nameEn: "United Kingdom", dialCode: "+44", numericDial: 44, flag: "🇬🇧" },
  { code: "DK", nameVi: "Đan Mạch", nameEn: "Denmark", dialCode: "+45", numericDial: 45, flag: "🇩🇰" },
  { code: "SE", nameVi: "Thụy Điển", nameEn: "Sweden", dialCode: "+46", numericDial: 46, flag: "🇸🇪" },
  { code: "NO", nameVi: "Na Uy", nameEn: "Norway", dialCode: "+47", numericDial: 47, flag: "🇳🇴" },
  { code: "PL", nameVi: "Ba Lan", nameEn: "Poland", dialCode: "+48", numericDial: 48, flag: "🇵🇱" },
  { code: "DE", nameVi: "Đức", nameEn: "Germany", dialCode: "+49", numericDial: 49, flag: "🇩🇪" },
  { code: "MX", nameVi: "Mexico", nameEn: "Mexico", dialCode: "+52", numericDial: 52, flag: "🇲🇽" },
  { code: "BR", nameVi: "Brazil", nameEn: "Brazil", dialCode: "+55", numericDial: 55, flag: "🇧🇷" },
  { code: "ID", nameVi: "Indonesia", nameEn: "Indonesia", dialCode: "+62", numericDial: 62, flag: "🇮🇩" },
  { code: "PH", nameVi: "Philippines", nameEn: "Philippines", dialCode: "+63", numericDial: 63, flag: "🇵🇭" },
  { code: "NZ", nameVi: "New Zealand", nameEn: "New Zealand", dialCode: "+64", numericDial: 64, flag: "🇳🇿" },
  { code: "SG", nameVi: "Singapore", nameEn: "Singapore", dialCode: "+65", numericDial: 65, flag: "🇸🇬" },
  { code: "TR", nameVi: "Thổ Nhĩ Kỳ", nameEn: "Turkey", dialCode: "+90", numericDial: 90, flag: "🇹🇷" },
  { code: "PK", nameVi: "Pakistan", nameEn: "Pakistan", dialCode: "+92", numericDial: 92, flag: "🇵🇰" },
  { code: "MM", nameVi: "Myanmar", nameEn: "Myanmar", dialCode: "+95", numericDial: 95, flag: "🇲🇲" },
  { code: "HK", nameVi: "Hồng Kông", nameEn: "Hong Kong", dialCode: "+852", numericDial: 852, flag: "🇭🇰" },
  { code: "MO", nameVi: "Ma-cao", nameEn: "Macau", dialCode: "+853", numericDial: 853, flag: "🇲🇴" },
  { code: "KH", nameVi: "Campuchia", nameEn: "Cambodia", dialCode: "+855", numericDial: 855, flag: "🇰🇭" },
  { code: "LA", nameVi: "Lào", nameEn: "Laos", dialCode: "+856", numericDial: 856, flag: "🇱🇦" },
  { code: "BD", nameVi: "Bangladesh", nameEn: "Bangladesh", dialCode: "+880", numericDial: 880, flag: "🇧🇩" },
  { code: "AE", nameVi: "UAE", nameEn: "United Arab Emirates", dialCode: "+971", numericDial: 971, flag: "🇦🇪" },
  { code: "IL", nameVi: "Israel", nameEn: "Israel", dialCode: "+972", numericDial: 972, flag: "🇮🇱" },
  { code: "QA", nameVi: "Qatar", nameEn: "Qatar", dialCode: "+974", numericDial: 974, flag: "🇶🇦" },
].sort((a, b) => a.numericDial - b.numericDial);

const ALL_COUNTRY_DIAL_CODES: CountryDialCode[] = [
  ...TOP_TOURIST_COUNTRIES,
  ...OTHER_COUNTRIES,
];

const removeAccents = (str: string) =>
  str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const BOOKING_PAGE_I18N = {
  vi: {
    heroTag: "SOHO Residence & Hotel",
    heroTitle: "Đặt phòng trực tuyến",
    heroSubtitle: "Chọn ngày lưu trú, xem phòng còn trống và đặt phòng nhanh chóng với giá ưu đãi trực tiếp.",
    step1: "XÁC NHẬN PHÒNG",
    step2: "THÔNG TIN KHÁCH",
    step3: "THANH TOÁN",
    stayInfo: "1. Thông tin lưu trú",
    checkInLabel: "Ngày nhận *",
    checkOutLabel: "Ngày trả *",
    adultsLabel: "Người lớn",
    childrenLabel: "Trẻ em",
    checkBtn: "Kiểm tra phòng",
    tipBanner: "Bạn có thể chọn số lượng phòng phù hợp bằng nút + và − bên dưới mỗi căn hộ.",
    loadingRooms: "Đang kiểm tra phòng trống...",
    noRoomsTitle: "Hiện không còn phòng trống cho lịch lưu trú đã chọn. Quý khách vui lòng chọn ngày khác hoặc liên hệ hotline.",
    callHotline: "Gọi Hotline: (+84) 91 771 9966",
    maxGuests: (n: number) => `Tối đa ${n} khách`,
    availableCount: (n: number) => `Phòng còn trống: ${n}`,
    soldOut: "Hết phòng",
    bestRateBadge: "Giá tốt nhất khi đặt trực tiếp",
    ratePlanHeader: "Gói giá",
    totalEstHeader: "Tổng tạm tính",
    selectRoomsHeader: "Chọn số phòng",
    roomOnly: "Chỉ phòng",
    directOffer: "Ưu đãi trực tiếp",
    nightsRoomsSummary: (nights: number) => `${nights} Số đêm · 1 phòng`,
    unavailable: "Không khả dụng",
    taxIncluded: "Giá bao gồm tất cả các loại thuế và phí",
    nonRefundable: "Không hoàn trả phí khi hủy phòng",
    guestInfoStepTag: "BƯỚC 2 / 3",
    guestInfoTitle: "Thông tin khách hàng",
    guestInfoSubtitle: "Vui lòng nhập thông tin để khách sạn liên hệ xác nhận và chuẩn bị đón tiếp.",
    nameLabel: "Họ và tên *",
    phoneLabel: "Số điện thoại *",
    emailLabel: "Email liên hệ *",
    arrivalLabel: "Thời gian đến dự kiến *",
    arrivalTip: "Lễ tân sẽ chuẩn bị phòng và đón tiếp quý khách đúng thời gian này.",
    minsOption: (m: number) => `${m} phút`,
    backToRooms: "← Quay lại chọn phòng",
    toPayment: "Tiếp tục đến thanh toán →",
    errName: "Vui lòng nhập họ và tên.",
    errPhone: "Vui lòng nhập số điện thoại.",
    errEmail: "Vui lòng nhập địa chỉ email hợp lệ.",
    errSelectRoom: "Vui lòng chọn ít nhất 1 phòng.",
    errPaymentMethod: "Vui lòng chọn phương thức thanh toán (Wise hoặc Zelle).",
    errGeneral: "Đặt phòng không thành công. Vui lòng thử lại.",
    errNetwork: "Lỗi kết nối khi gửi thông tin đặt phòng.",
    paymentStepTag: "BƯỚC 3 / 3",
    paymentTitle: "Phương thức thanh toán",
    paymentSubtitle: "Chọn phương thức chuyển khoản thuận tiện để giữ phòng.",
    wiseBadge: "Quốc tế",
    wiseDesc: "Chuyển khoản quốc tế — SGD, GBP, CAD, EUR, PHP, NZD",
    wiseBankTransfer: "Bank Transfer",
    wiseSelectCurrency: "Select your currency to view local bank details.",
    scanWiseQR: "Quét mã Wise",
    accountHolder: "Chủ tài khoản:",
    bankName: "Ngân hàng:",
    accountNumber: "Số tài khoản",
    copyBtn: "Copy",
    copiedBtn: "✓ Đã chép",
    transferRefTitle: "ℹ️ Nội dung chuyển khoản:",
    transferRefDesc: (name: string) => `Quý khách vui lòng chỉ điền Tên đặt phòng trong nội dung chuyển khoản (ví dụ: ${name || "Nguyen Van A"}).`,
    zelleBadge: "US Direct",
    zelleDesc: "Dành cho khách hàng có tài khoản ngân hàng tại Mỹ",
    scanZelleQR: "Quét mã Zelle",
    zellePhone: "Số điện thoại Zelle:",
    recipient: "Người nhận:",
    zelleRefTitle: "ℹ️ Nội dung chuyển khoản Zelle:",
    zelleRefDesc: (name: string) => `Quý khách vui lòng chỉ điền Tên đặt phòng trong nội dung chuyển khoản (ví dụ: ${name || "Nguyen Van A"}).`,
    backToGuest: "← Quay lại thông tin khách",
    confirmBooking: "Xác nhận đặt phòng ✓",
    confirmingBooking: "Đang xử lý...",
    bookingSummaryTitle: "Tóm tắt đặt phòng",
    fromTime: "từ 14:00",
    toTime: "cho đến 12:00",
    stayNights: (n: number) => `${n} Số đêm`,
    stayRooms: (n: number) => `${n} Phòng`,
    stayGuests: (n: number) => `${n} Người lớn`,
    roomsInfoTitle: "Thông tin phòng",
    noRoomsSelected: "Chưa chọn phòng nào",
    qtyLabel: (qty: number) => `Số lượng: ${qty} phòng`,
    estTotal: "Tổng tạm tính",
    continueBtn: "TIẾP TỤC →",
    proceedToPaymentBtn: "ĐẾN THANH TOÁN →",
    confirmReservationBtn: "XÁC NHẬN ĐẶT PHÒNG ✓",
    nightsSuffix: (n: number) => `${n} đêm`,
    mobileSelectRoomQty: "Vui lòng chọn số lượng phòng để tiếp tục",
    mobileRoomTypesCount: (types: number, rooms: number) => `${types} loại phòng (${rooms} phòng)`,
    detailsBtn: "Chi tiết ▾",
    collapseBtn: "Thu gọn ▴",
    mobileTaxIncluded: "Giá đã gồm tất cả thuế, phí",
    mobileNoRoomSelected: "Chưa chọn phòng",
    successTitle: "Đặt phòng thành công!",
    successSubtitle: "Đơn đặt phòng của quý khách đã được tạo thành công trên hệ thống SOHO Residence & Hotel.",
    bookingIdLabel: "MÃ ĐẶT PHÒNG (BOOKING ID)",
    guestLabel: "Khách hàng:",
    confirmEmailLabel: "Email xác nhận:",
    estArrivalLabel: "Thời gian đến dự kiến:",
    stayDatesLabel: "Lịch lưu trú:",
    paymentMethodLabel: "Phương thức thanh toán:",
    totalCostLabel: "Tổng chi phí:",
    checkinGuideTitle: "ℹ️ Hướng dẫn nhận phòng:",
    checkinGuideLine1: "• Giờ nhận phòng: từ 14:00 (Khách đến sau 22:00 vui lòng thông báo trước)",
    checkinGuideLine2: "• Khi đến sảnh 100 Cô Giang, Q1, vui lòng gọi hotline lễ tân: (+84) 91 771 9966",
    backHomeBtn: "Về trang chủ",
    modalFullAmenities: "Tiện nghi đầy đủ",
    noCountryFound: "Không tìm thấy quốc gia",
  },
  en: {
    heroTag: "SOHO Residence & Hotel",
    heroTitle: "Online Booking",
    heroSubtitle: "Select stay dates, check live room availability and book directly with best rates.",
    step1: "1. ROOM SELECTION",
    step2: "2. GUEST INFO",
    step3: "3. PAYMENT",
    stayInfo: "1. Stay Information",
    checkInLabel: "Check-in *",
    checkOutLabel: "Check-out *",
    adultsLabel: "Adults",
    childrenLabel: "Children",
    checkBtn: "Check Rooms",
    tipBanner: "You can select the number of rooms using the + and − buttons below each apartment.",
    loadingRooms: "Checking room availability...",
    noRoomsTitle: "No rooms available for the selected dates. Please select other dates or contact our hotline.",
    callHotline: "Call Hotline: (+84) 91 771 9966",
    maxGuests: (n: number) => `Up to ${n} guests`,
    availableCount: (n: number) => `Available: ${n}`,
    soldOut: "Sold out",
    bestRateBadge: "Best rate for direct booking",
    ratePlanHeader: "Rate Plan",
    totalEstHeader: "Total Estimate",
    selectRoomsHeader: "Select Rooms",
    roomOnly: "Room Only",
    directOffer: "Direct Offer",
    nightsRoomsSummary: (nights: number) => `${nights} Night(s) · 1 room`,
    unavailable: "Unavailable",
    taxIncluded: "Price includes all taxes and fees",
    nonRefundable: "Non-refundable upon cancellation",
    guestInfoStepTag: "STEP 2 / 3",
    guestInfoTitle: "Guest Information",
    guestInfoSubtitle: "Please provide your details so our reception can confirm your reservation and welcome you.",
    nameLabel: "Full Name *",
    phoneLabel: "Phone Number *",
    emailLabel: "Contact Email *",
    arrivalLabel: "Estimated Arrival Time *",
    arrivalTip: "Front desk will prepare your apartment and welcome you at this time.",
    minsOption: (m: number) => `${m} minutes`,
    backToRooms: "← Back to Room Selection",
    toPayment: "Proceed to Payment →",
    errName: "Please enter your full name.",
    errPhone: "Please enter your phone number.",
    errEmail: "Please enter a valid email address.",
    errSelectRoom: "Please select at least 1 room.",
    errPaymentMethod: "Please select a payment method (Wise or Zelle).",
    errGeneral: "Booking could not be created. Please try again.",
    errNetwork: "Network error while submitting reservation.",
    paymentStepTag: "STEP 3 / 3",
    paymentTitle: "Payment Method",
    paymentSubtitle: "Choose a convenient bank transfer method to secure your booking.",
    wiseBadge: "International",
    wiseDesc: "International transfer — SGD, GBP, CAD, EUR, PHP, NZD",
    wiseBankTransfer: "Bank Transfer",
    wiseSelectCurrency: "Select your currency to view local bank details.",
    scanWiseQR: "Scan Wise QR",
    accountHolder: "Account Holder:",
    bankName: "Bank Name:",
    accountNumber: "Account Number",
    copyBtn: "Copy",
    copiedBtn: "✓ Copied",
    transferRefTitle: "ℹ️ Transfer Reference:",
    transferRefDesc: (name: string) => `Please enter only your Booking Name in the transfer reference (e.g. ${name || "John Doe"}).`,
    zelleBadge: "US Direct",
    zelleDesc: "Instant transfer for customers with a US bank account",
    scanZelleQR: "Scan Zelle QR",
    zellePhone: "Zelle Phone / Email:",
    recipient: "Recipient:",
    zelleRefTitle: "ℹ️ Zelle Memo / Note:",
    zelleRefDesc: (name: string) => `Please enter only your Booking Name in the memo (e.g. ${name || "John Doe"}).`,
    backToGuest: "← Back to Guest Info",
    confirmBooking: "Confirm Reservation ✓",
    confirmingBooking: "Processing...",
    bookingSummaryTitle: "Booking Summary",
    fromTime: "from 14:00",
    toTime: "until 12:00",
    stayNights: (n: number) => `${n} Night(s)`,
    stayRooms: (n: number) => `${n} Room(s)`,
    stayGuests: (n: number) => `${n} Guest(s)`,
    roomsInfoTitle: "Selected Rooms",
    noRoomsSelected: "No rooms selected yet",
    qtyLabel: (qty: number) => `Quantity: ${qty} room(s)`,
    estTotal: "Estimated Total",
    continueBtn: "CONTINUE →",
    proceedToPaymentBtn: "PROCEED TO PAYMENT →",
    confirmReservationBtn: "CONFIRM RESERVATION ✓",
    nightsSuffix: (n: number) => `${n} night(s)`,
    mobileSelectRoomQty: "Please select room quantity to proceed",
    mobileRoomTypesCount: (types: number, rooms: number) => `${types} room types (${rooms} rooms)`,
    detailsBtn: "Details ▾",
    collapseBtn: "Collapse ▴",
    mobileTaxIncluded: "Includes all taxes & fees",
    mobileNoRoomSelected: "No room selected",
    successTitle: "Booking Confirmed!",
    successSubtitle: "Your reservation has been successfully created in SOHO Residence & Hotel system.",
    bookingIdLabel: "BOOKING ID",
    guestLabel: "Guest:",
    confirmEmailLabel: "Confirmation Email:",
    estArrivalLabel: "Estimated Arrival:",
    stayDatesLabel: "Stay Dates:",
    paymentMethodLabel: "Payment Method:",
    totalCostLabel: "Total Cost:",
    checkinGuideTitle: "ℹ️ Check-in Instructions:",
    checkinGuideLine1: "• Check-in time: from 14:00 (Please notify us in advance if arriving after 22:00)",
    checkinGuideLine2: "• Upon arrival at 100 Co Giang Lobby, D1, please call front desk: (+84) 91 771 9966",
    backHomeBtn: "Back to Home",
    modalFullAmenities: "All Amenities",
    noCountryFound: "No country found",
  },
  zh: {
    heroTag: "SOHO Residence & Hotel",
    heroTitle: "在线预订",
    heroSubtitle: "选择入住日期，查看实时房态，尊享直订最优价格。",
    step1: "1. 确认房型",
    step2: "2. 客人信息",
    step3: "3. 支付方式",
    stayInfo: "1. 入住信息",
    checkInLabel: "入住日期 *",
    checkOutLabel: "退房日期 *",
    adultsLabel: "成人数",
    childrenLabel: "儿童数",
    checkBtn: "查询房态",
    tipBanner: "您可以在每间公寓下方使用 + 和 − 按钮选择所需房间数量。",
    loadingRooms: "正在查询实时房态...",
    noRoomsTitle: "所选日期暂无空房。请选择其他日期或拨打客服热线。",
    callHotline: "拨打客服热线: (+84) 91 771 9966",
    maxGuests: (n: number) => `最多 ${n} 位客人`,
    availableCount: (n: number) => `剩余房间: ${n}`,
    soldOut: "已售罄",
    bestRateBadge: "官方直订最优价格",
    ratePlanHeader: "房价方案",
    totalEstHeader: "预估总价",
    selectRoomsHeader: "选择间数",
    roomOnly: "纯房价格",
    directOffer: "直订特惠",
    nightsRoomsSummary: (nights: number) => `${nights} 晚 · 1 间房`,
    unavailable: "不可选",
    taxIncluded: "价格已含所有税费",
    nonRefundable: "取消订单不可退款",
    guestInfoStepTag: "步骤 2 / 3",
    guestInfoTitle: "客人信息",
    guestInfoSubtitle: "请填写您的信息，以便我们确认预订并做好接待。",
    nameLabel: "姓名 *",
    phoneLabel: "联系电话 *",
    emailLabel: "电子邮箱 *",
    arrivalLabel: "预计到达时间 *",
    arrivalTip: "前台将根据此时间为您准备房间并做好接待。",
    minsOption: (m: number) => `${m} 分钟`,
    backToRooms: "← 返回选择房间",
    toPayment: "继续前往支付 →",
    errName: "请输入客人姓名。",
    errPhone: "请输入联系电话。",
    errEmail: "请输入有效的电子邮箱地址。",
    errSelectRoom: "请至少选择 1 间房间。",
    errPaymentMethod: "请选择支付方式（Wise 或 Zelle）。",
    errGeneral: "预订创建失败，请稍后重试。",
    errNetwork: "提交预订时网络连接错误。",
    paymentStepTag: "步骤 3 / 3",
    paymentTitle: "支付方式",
    paymentSubtitle: "请选择便捷的转账方式以锁定房源。",
    wiseBadge: "国际",
    wiseDesc: "支持多种国际货币 — SGD, GBP, CAD, EUR, PHP, NZD",
    wiseBankTransfer: "Bank Transfer",
    wiseSelectCurrency: "选择您的币种以查看当地银行账户信息。",
    scanWiseQR: "扫码 Wise QR",
    accountHolder: "账户持有人：",
    bankName: "开户银行：",
    accountNumber: "银行账号",
    copyBtn: "复制",
    copiedBtn: "✓ 已复制",
    transferRefTitle: "ℹ️ 转账附言/备注：",
    transferRefDesc: (name: string) => `转账附言/备注请仅填写预订人姓名（例如：${name || "张三"}）。`,
    zelleBadge: "US Direct",
    zelleDesc: "适用于持有美国银行账户的客户免费转账",
    scanZelleQR: "扫码 Zelle QR",
    zellePhone: "Zelle 电话 / 邮箱：",
    recipient: "收款人：",
    zelleRefTitle: "ℹ️ Zelle 备注：",
    zelleRefDesc: (name: string) => `Zelle 转账备注请仅填写预订人姓名（例如：${name || "张三"}）。`,
    backToGuest: "← 返回客人信息",
    confirmBooking: "确认预订 ✓",
    confirmingBooking: "处理中...",
    bookingSummaryTitle: "预订摘要",
    fromTime: "14:00 起",
    toTime: "至 12:00",
    stayNights: (n: number) => `${n} 晚`,
    stayRooms: (n: number) => `${n} 间房`,
    stayGuests: (n: number) => `${n} 位客人`,
    roomsInfoTitle: "已选房型",
    noRoomsSelected: "尚未选择房间",
    qtyLabel: (qty: number) => `数量：${qty} 间`,
    estTotal: "预估总价",
    continueBtn: "下一步 →",
    proceedToPaymentBtn: "前往支付 →",
    confirmReservationBtn: "确认预订 ✓",
    nightsSuffix: (n: number) => `${n} 晚`,
    mobileSelectRoomQty: "请选择房间数量以继续",
    mobileRoomTypesCount: (types: number, rooms: number) => `${types} 种房型 (${rooms} 间)`,
    detailsBtn: "详情 ▾",
    collapseBtn: "收起 ▴",
    mobileTaxIncluded: "已含所有税费",
    mobileNoRoomSelected: "未选房间",
    successTitle: "预订成功！",
    successSubtitle: "您的预订已在 SOHO Residence & Hotel 系统中成功生成。",
    bookingIdLabel: "预订编号 (BOOKING ID)",
    guestLabel: "预订人：",
    confirmEmailLabel: "确认邮箱：",
    estArrivalLabel: "预计到达时间：",
    stayDatesLabel: "入住日程：",
    paymentMethodLabel: "支付方式：",
    totalCostLabel: "总费用：",
    checkinGuideTitle: "ℹ️ 入住指南：",
    checkinGuideLine1: "• 入住时间：14:00 起（如在 22:00 后到达请提前通知）",
    checkinGuideLine2: "• 到达第一郡 Cô Giang 街 100 号大堂时，请拨打前台热线：(+84) 91 771 9966",
    backHomeBtn: "返回首页",
    modalFullAmenities: "全部设施",
    noCountryFound: "未找到匹配国家",
  },
};


export default function BookingPageClient() {
  const t = useTranslations("booking");
  const locale = useLocale();
  const txt = BOOKING_PAGE_I18N[locale as "vi" | "en" | "zh"] || BOOKING_PAGE_I18N.vi;
  const router = useRouter();
  const searchParams = useSearchParams();

  // Helper date functions
  const formatDateISO = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const tomorrow = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d;
  }, []);

  const dayAfterTomorrow = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d;
  }, []);

  // Form search state
  const [checkIn, setCheckIn] = useState<string>(
    searchParams.get("checkIn") || formatDateISO(tomorrow)
  );
  const [checkOut, setCheckOut] = useState<string>(
    searchParams.get("checkOut") || formatDateISO(dayAfterTomorrow)
  );
  const [adults, setAdults] = useState<number>(
    parseInt(searchParams.get("adults") || "1", 10) || 1
  );
  const [children, setChildren] = useState<number>(
    parseInt(searchParams.get("children") || "0", 10) || 0
  );

  // Stepper flow: 1: select_room, 2: guest_info, 3: payment, 4: success
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Availability state
  const [rooms, setRooms] = useState<AvailableRoomType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchError, setSearchError] = useState("");

  // Room quantities selection: { [roomTypeId]: quantity }
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>({});

  // Room preview modal
  const [previewRoom, setPreviewRoom] = useState<AvailableRoomType | null>(null);

  // Mobile drawer summary open state
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  // Guest info form state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [formError, setFormError] = useState("");

  // Country dial code combobox state
  const [selectedCountry, setSelectedCountry] = useState<CountryDialCode>(TOP_TOURIST_COUNTRIES[0]);
  const [countrySearch, setCountrySearch] = useState<string>("+84");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const countryComboboxRef = useRef<HTMLDivElement>(null);

  // Estimated arrival time: 24h hour (0-23, default user's current hour), minute (0, 15, 30, 45), & day offset
  const [arrivalHourNum, setArrivalHourNum] = useState<number>(() => new Date().getHours());
  const [arrivalMinuteNum, setArrivalMinuteNum] = useState<number>(0);
  const [arrivalDayOffset, setArrivalDayOffset] = useState<number>(0);
  const [desktopTimeOpen, setDesktopTimeOpen] = useState<boolean>(false);
  const desktopTimeRef = useRef<HTMLDivElement>(null);
  const hourScrollRef = useRef<HTMLDivElement>(null);
  const minuteScrollRef = useRef<HTMLDivElement>(null);
  const prevHourRef = useRef<number>(arrivalHourNum);
  const isJumpingHourRef = useRef<boolean>(false);
  const isJumpingMinRef = useRef<boolean>(false);

  const selectDesktopTime = (h: number, m: number, dayOffset?: number) => {
    prevHourRef.current = h;
    setArrivalHourNum(h);
    setArrivalMinuteNum(m);
    if (typeof dayOffset === "number") {
      setArrivalDayOffset(dayOffset);
    }
  };

  const formattedArrivalTime = `${String(arrivalHourNum).padStart(2, "0")}:${String(arrivalMinuteNum).padStart(2, "0")}`;
  const dayOffsetLabel =
    arrivalDayOffset > 0
      ? arrivalDayOffset === 1
        ? locale === "vi"
          ? "Ngày hôm sau"
          : locale === "zh"
          ? "次日"
          : "Next day"
        : locale === "vi"
        ? `+${arrivalDayOffset} ngày`
        : locale === "zh"
        ? `+${arrivalDayOffset} 天`
        : `+${arrivalDayOffset} days`
      : "";

  // Scroll wheels to middle copy on mount / step 2
  useEffect(() => {
    const itemHeight = 36;
    if (hourScrollRef.current) {
      isJumpingHourRef.current = true;
      hourScrollRef.current.scrollTop = (24 + arrivalHourNum) * itemHeight;
      requestAnimationFrame(() => {
        isJumpingHourRef.current = false;
      });
    }
    if (minuteScrollRef.current) {
      isJumpingMinRef.current = true;
      const minIdx = [0, 15, 30, 45].indexOf(arrivalMinuteNum);
      if (minIdx >= 0) {
        minuteScrollRef.current.scrollTop = (8 + minIdx) * itemHeight;
      }
      requestAnimationFrame(() => {
        isJumpingMinRef.current = false;
      });
    }
  }, [currentStep]);

  // Close country dropdown & desktop time popover on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (countryComboboxRef.current && !countryComboboxRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false);
        setCountrySearch(selectedCountry.dialCode);
      }
      if (desktopTimeRef.current && !desktopTimeRef.current.contains(e.target as Node)) {
        setDesktopTimeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedCountry]);

  const filteredCountries = useMemo(() => {
    const q = removeAccents(countrySearch.trim());
    if (!q || q === selectedCountry.dialCode.toLowerCase()) {
      return ALL_COUNTRY_DIAL_CODES;
    }
    return ALL_COUNTRY_DIAL_CODES.filter((c) => {
      const nameVi = removeAccents(c.nameVi);
      const nameEn = removeAccents(c.nameEn);
      const code = c.code.toLowerCase();
      const dial = c.dialCode.replace("+", "");
      const cleanQ = q.replace("+", "");
      return (
        nameVi.includes(q) ||
        nameEn.includes(q) ||
        code.includes(q) ||
        dial.includes(cleanQ)
      );
    });
  }, [countrySearch, selectedCountry]);

  const formatEstimatedTime = (mins: number) => {
    const d = new Date(Date.now() + mins * 60 * 1000);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  };

  const handleSelectCountry = (c: CountryDialCode) => {
    setSelectedCountry(c);
    setCountrySearch(c.dialCode);
    setCountryDropdownOpen(false);
  };

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<"wise" | "zelle" | null>(null);
  const [agreedLegal, setAgreedLegal] = useState<boolean>(false);
  const [legalModalDoc, setLegalModalDoc] = useState<LegalDocType | null>(null);
  const [usdRate, setUsdRate] = useState<number | null>(null);
  const [usdRateSource, setUsdRateSource] = useState<string>("Vietcombank");

  // Fetch live Vietcombank USD transfer exchange rate for Zelle conversion
  useEffect(() => {
    let active = true;
    fetch("/api/exchange-rate")
      .then((r) => r.json())
      .then((res) => {
        if (active && res?.success && res?.usdToVnd) {
          setUsdRate(Number(res.usdToVnd));
          if (res.source) setUsdRateSource(res.source);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  const [selectedCurrency, setSelectedCurrency] = useState("SGD");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<any>(null);

  const wiseRef = useRef<HTMLDivElement>(null);
  const zelleRef = useRef<HTMLDivElement>(null);

  const calculateNights = (inDate: string, outDate: string) => {
    if (!inDate || !outDate) return 1;
    const start = new Date(inDate).getTime();
    const end = new Date(outDate).getTime();
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  const nights = calculateNights(checkIn, checkOut);

  // Fetch room availability from API
  const fetchAvailability = async (cIn = checkIn, cOut = checkOut, ad = adults, ch = children) => {
    setIsLoading(true);
    setSearchError("");
    try {
      const query = new URLSearchParams({
        checkIn: cIn,
        checkOut: cOut,
        adults: String(ad),
        children: String(ch),
      });

      const res = await fetch(`/api/gohost/availability?${query.toString()}`);
      const data = await res.json();

      if (!data.success) {
        setSearchError(data.error || "Không thể kiểm tra phòng trống. Vui lòng thử lại.");
        setRooms([]);
      } else {
        const list: AvailableRoomType[] = data.data || [];
        setRooms(list);

        // Auto-calculate optimal room quantities (supports both same-type multi-room & cross-type combinations)
        const totalGuests = ad + ch;
        const preselectKey = searchParams.get("preselectedRoomKey");
        const available = list.filter((r) => r.quantity > 0);

        const computeAutoSelection = (): Record<string, number> => {
          if (available.length === 0) return {};

          // 1. Preselected room type if it alone can accommodate totalGuests
          if (preselectKey) {
            const match = available.find((r) => r.meta?.key === preselectKey);
            if (match) {
              const maxPerRoom = match.meta?.maxOccupancy || match.occ_adults || 1;
              if (match.quantity * maxPerRoom >= totalGuests) {
                return { [match.id]: Math.max(1, Math.ceil(totalGuests / maxPerRoom)) };
              }
            }
          }

          // 2. First single room type that alone can accommodate totalGuests
          const singleFit = available.find((r) => {
            const maxPerRoom = r.meta?.maxOccupancy || r.occ_adults || 1;
            return r.quantity * maxPerRoom >= totalGuests;
          });
          if (singleFit) {
            const maxPerRoom = singleFit.meta?.maxOccupancy || singleFit.occ_adults || 1;
            return { [singleFit.id]: Math.max(1, Math.ceil(totalGuests / maxPerRoom)) };
          }

          // 3. Cross-type optimal combination (lowest total price covering >= totalGuests, tie-break by fewest rooms)
          let bestCombo: Record<string, number> | null = null;
          let bestPrice = Infinity;
          let bestRooms = Infinity;

          const search = (
            idx: number,
            currentCap: number,
            currentPrice: number,
            currentRooms: number,
            currentSelection: Record<string, number>
          ) => {
            if (currentCap >= totalGuests) {
              if (
                currentPrice < bestPrice ||
                (currentPrice === bestPrice && currentRooms < bestRooms)
              ) {
                bestPrice = currentPrice;
                bestRooms = currentRooms;
                bestCombo = { ...currentSelection };
              }
              return;
            }
            if (idx >= available.length || currentPrice > bestPrice) return;

            const room = available[idx];
            const maxPerRoom = room.meta?.maxOccupancy || room.occ_adults || 1;
            const unitPrice = room.rate_plans?.[0]?.estimated_total_price || 0;
            const maxNeeded = Math.min(
              room.quantity,
              Math.ceil((totalGuests - currentCap) / maxPerRoom)
            );

            for (let qty = 0; qty <= maxNeeded; qty++) {
              if (qty > 0) {
                currentSelection[room.id] = qty;
              } else {
                delete currentSelection[room.id];
              }
              search(
                idx + 1,
                currentCap + qty * maxPerRoom,
                currentPrice + qty * unitPrice,
                currentRooms + qty,
                currentSelection
              );
            }
            delete currentSelection[room.id];
          };

          search(0, 0, 0, 0, {});
          return bestCombo || {};
        };

        setSelectedQuantities(computeAutoSelection());
      }
    } catch (err: any) {
      setSearchError(err.message || "Lỗi kết nối khi tải danh sách phòng.");
      setRooms([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailability(checkIn, checkOut, adults, children);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Format currency
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount) + " VNĐ";
  };

  // Format short date for display: DD/MM/YYYY
  const formatDisplayDate = (iso: string) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  };

  // Handle room quantity counter (+ / -)
  const handleQuantityChange = (roomId: string, maxQty: number, delta: number) => {
    setSelectedQuantities((prev) => {
      const current = prev[roomId] || 0;
      const updated = Math.max(0, Math.min(maxQty, current + delta));
      if (updated === 0) {
        const copy = { ...prev };
        delete copy[roomId];
        return copy;
      }
      return { ...prev, [roomId]: updated };
    });
  };

  // Calculate totals
  const { totalRoomsCount, totalPrice, selectedItems } = useMemo(() => {
    let count = 0;
    let total = 0;
    const items: Array<{ room: AvailableRoomType; qty: number; subtotal: number }> = [];

    for (const [roomId, qty] of Object.entries(selectedQuantities)) {
      if (qty > 0) {
        const room = rooms.find((r) => r.id === roomId);
        if (room) {
          const ratePlan = room.rate_plans?.[0];
          const estimated = ratePlan?.estimated_total_price || 0;
          const subtotal = estimated * qty;
          count += qty;
          total += subtotal;
          items.push({ room, qty, subtotal });
        }
      }
    }

    return { totalRoomsCount: count, totalPrice: total, selectedItems: items };
  }, [selectedQuantities, rooms]);

  // Handle Search Submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setSearchError(locale === "en" ? "Please select check-in and check-out dates." : locale === "zh" ? "请选择入住和退房日期。" : "Vui lòng chọn ngày nhận phòng và ngày trả phòng.");
      return;
    }
    if (checkOut <= checkIn) {
      setSearchError(locale === "en" ? "Check-out date must be after check-in date." : locale === "zh" ? "退房日期必须在入住日期之后。" : "Ngày trả phòng phải sau ngày nhận phòng.");
      return;
    }
    setSelectedQuantities({});
    setCurrentStep(1);
    fetchAvailability(checkIn, checkOut, adults, children);
  };

  // Toggle payment accordion
  const handleSelectPayment = (method: "wise" | "zelle") => {
    if (paymentMethod === method) {
      setPaymentMethod(null);
      return;
    }
    setPaymentMethod(method);
    setFormError("");
    setTimeout(() => {
      const target = method === "wise" ? wiseRef.current : zelleRef.current;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);
  };

  // Handle Booking submission
  const handleSubmitBooking = async () => {
    if (selectedItems.length === 0) {
      setFormError(txt.errSelectRoom);
      return;
    }
    if (!fullName.trim()) {
      setFormError(txt.errName);
      setCurrentStep(2);
      return;
    }
    if (!phone.trim()) {
      setFormError(txt.errPhone);
      setCurrentStep(2);
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(txt.errEmail);
      setCurrentStep(2);
      return;
    }
    if (!paymentMethod) {
      setFormError(txt.errPaymentMethod);
      return;
    }
    if (!agreedLegal) {
      setFormError(
        locale === "vi"
          ? "Vui lòng đọc và đồng ý với Chính sách bảo mật và Điều khoản dịch vụ trước khi đặt phòng."
          : locale === "zh"
          ? "请在完成预订前阅读并同意隐私政策及服务条款。"
          : "Please read and agree to the Privacy Policy and Terms & Conditions before confirming."
      );
      return;
    }

    setIsSubmitting(true);
    setFormError("");

    try {
      const primaryItem = selectedItems[0];
      const ratePlan = primaryItem.room.rate_plans?.[0];

      const roomSummaryNote = selectedItems
        .map((it) => `${it.room.meta?.nameVi || it.room.title} (x${it.qty})`)
        .join(", ");

      let arrivalHour: string | undefined = formattedArrivalTime;
      let arrivalNote = `[Dự kiến đến: ${formattedArrivalTime}]`;

      if (arrivalDayOffset > 0) {
        // GoHost attaches arrival_hour directly to checkin_date, so omit arrival_hour for next-day late arrivals
        // and write the exact calendar date in notes so reception sees the real date (e.g. 17/12/2026).
        arrivalHour = undefined;
        const [y, m, d] = checkIn.split("-").map(Number);
        const exactDate = new Date(y, m - 1, d + arrivalDayOffset);
        const exactDateStr = `${String(exactDate.getDate()).padStart(2, "0")}/${String(
          exactDate.getMonth() + 1
        ).padStart(2, "0")}/${exactDate.getFullYear()}`;
        arrivalNote = `[Dự kiến đến: ${formattedArrivalTime} ngày ${exactDateStr} (nhận phòng muộn)]`;
      }

      const zelleUsdNote =
        usdRate && totalPrice > 0
          ? `$${(totalPrice / usdRate).toFixed(2)} USD @ ${new Intl.NumberFormat("vi-VN").format(usdRate)}`
          : "USD";

      const paymentNote =
        paymentMethod === "wise"
          ? `[Phương thức TT: Wise (${selectedCurrency})]`
          : `[Phương thức TT: Zelle (${zelleUsdNote})]`;

      const fullNotes = [`[Phòng: ${roomSummaryNote}]`, arrivalNote, paymentNote]
        .filter(Boolean)
        .join(" - ");

      // Expand selectedItems into individual booking_rooms entries and distribute guests per room
      const expandedRooms: Array<{
        roomTypeId: string;
        ratePlanId?: string;
        estimatedPrice?: number;
        daysBreakdown?: Array<{ day: string; price: number }>;
        occupancyAdults: number;
        maxCap: number;
      }> = [];

      for (const item of selectedItems) {
        const rp = item.room.rate_plans?.[0];
        const maxCap = item.room.occ_adults || item.room.meta?.maxOccupancy || 1;
        for (let i = 0; i < item.qty; i++) {
          expandedRooms.push({
            roomTypeId: item.room.id,
            ratePlanId: rp?.id,
            estimatedPrice: rp?.estimated_total_price,
            daysBreakdown: rp?.days_breakdown,
            occupancyAdults: 1,
            maxCap,
          });
        }
      }

      let remainingGuests = Math.max(0, adults + children - expandedRooms.length);
      for (const r of expandedRooms) {
        if (remainingGuests <= 0) break;
        const canAdd = Math.max(0, r.maxCap - r.occupancyAdults);
        const add = Math.min(canAdd, remainingGuests);
        r.occupancyAdults += add;
        remainingGuests -= add;
      }

      const payload = {
        checkIn,
        checkOut,
        roomTypeId: primaryItem.room.id,
        ratePlanId: ratePlan?.id,
        rooms: expandedRooms.map(({ maxCap: _maxCap, ...rest }) => rest),
        adults,
        children,
        arrivalHour,
        customer: {
          name: fullName.trim(),
          phone: `${selectedCountry.dialCode} ${phone.trim()}`,
          email: email.trim(),
          country: selectedCountry.code,
        },
        notes: fullNotes,
        estimatedPrice: totalPrice,
        daysBreakdown: ratePlan?.days_breakdown,
      };

      const res = await fetch("/api/gohost/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!data.success) {
        setFormError(data.error || txt.errGeneral);
        setIsSubmitting(false);
        return;
      }

      setCreatedBooking(data.data);
      setCurrentStep(4);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setFormError(err.message || txt.errNetwork);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentWiseInfo =
    WISE_CURRENCIES.find((c) => c.code === selectedCurrency) || WISE_CURRENCIES[0];

  const minCheckOutDate = checkIn
    ? new Date(new Date(checkIn).getTime() + 86400000)
    : tomorrow;

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-[#1e2022] pt-20 pb-36 sm:pb-40 lg:pb-20">
      {/* ── Top Hero Title Banner (The Bok Phú Quốc Style) ────────────────── */}
      <section className="bg-gradient-to-r from-[#191b1d] via-[#23272a] to-[#191b1d] text-white py-10 md:py-14 px-5 sm:px-8 border-b border-[#343a40]">
        <div className="max-w-7xl mx-auto text-center md:text-left">
          <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
            <span className="w-5 h-px bg-[#c99a2c]" />
            <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#e8b948] font-bold">
              SOHO Residence & Hotel
            </span>
          </div>
          <h1
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-wide !text-white mb-3"
            style={{ color: "#ffffff" }}
          >
            {txt.heroTitle}
          </h1>
          <p
            className="font-sans text-xs sm:text-sm !text-[#e9ecef] max-w-xl"
            style={{ color: "#e9ecef" }}
          >
            {txt.heroSubtitle}
          </p>
        </div>
      </section>

      {/* ── Stepper Navigation (3 Bước The Bok) ────────────────────────────── */}
      <div className="bg-white border-b border-[#e9ecef] sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-center sm:justify-start gap-2 sm:gap-4 overflow-x-auto">
          {/* Step 1 */}
          <button
            type="button"
            onClick={() => {
              if (currentStep > 1 && currentStep < 4) setCurrentStep(1);
            }}
            className={`
              inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-sans transition-all cursor-pointer whitespace-nowrap
              ${currentStep === 1
                ? "bg-[#c99a2c] text-white font-bold shadow-xs"
                : currentStep > 1
                ? "text-[#1e2022] font-semibold hover:text-[#c99a2c]"
                : "text-[#adb5bd]"
              }
            `}
          >
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
              1
            </span>
            <span>{txt.step1}</span>
          </button>

          <span className="text-[#dee2e6] text-xs">›</span>

          {/* Step 2 */}
          <button
            type="button"
            onClick={() => {
              if (totalRoomsCount > 0 && currentStep < 4) setCurrentStep(2);
            }}
            className={`
              inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-sans transition-all whitespace-nowrap
              ${currentStep === 2
                ? "bg-[#c99a2c] text-white font-bold shadow-xs cursor-pointer"
                : currentStep > 2
                ? "text-[#1e2022] font-semibold hover:text-[#c99a2c] cursor-pointer"
                : "text-[#adb5bd] cursor-not-allowed"
              }
            `}
          >
            <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-[10px]">
              2
            </span>
            <span>{txt.step2}</span>
          </button>

          <span className="text-[#dee2e6] text-xs">›</span>

          {/* Step 3 */}
          <button
            type="button"
            className={`
              inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-sans transition-all whitespace-nowrap
              ${currentStep === 3
                ? "bg-[#c99a2c] text-white font-bold shadow-xs cursor-pointer"
                : "text-[#adb5bd] cursor-not-allowed"
              }
            `}
          >
            <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-[10px]">
              3
            </span>
            <span>{txt.step3}</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* ── STEP 4: SUCCESS VIEW ─────────────────────────────────────────── */}
        {currentStep === 4 && createdBooking && (
          <div className="max-w-2xl mx-auto py-12 px-6 bg-white rounded-2xl border border-[#e9ecef] shadow-lg text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-4">
              ✓
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1e2022] mb-2">
              {txt.successTitle}
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#6c757d] mb-6">
              {txt.successSubtitle}
            </p>

            <div className="border border-[#c99a2c]/60 bg-[#fdfaf3] px-6 py-4 rounded-xl mb-6 inline-block">
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#6c757d] block mb-1">
                {txt.bookingIdLabel}
              </span>
              <span className="font-mono text-xl sm:text-2xl font-bold text-[#1e2022] tracking-wider">
                {createdBooking.id?.slice(0, 8).toUpperCase()}
              </span>
            </div>

            <div className="border border-[#e9ecef] bg-[#f8f9fa] rounded-xl p-4 text-left font-sans text-xs space-y-2.5 mb-6">
              <div className="flex justify-between py-1 border-b border-[#e9ecef]">
                <span className="text-[#6c757d]">{txt.guestLabel}</span>
                <span className="font-semibold text-[#1e2022]">
                  {fullName} ({selectedCountry.dialCode} {phone})
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#e9ecef]">
                <span className="text-[#6c757d]">{txt.confirmEmailLabel}</span>
                <span className="font-semibold text-[#1e2022]">
                  {email}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#e9ecef]">
                <span className="text-[#6c757d]">{txt.estArrivalLabel}</span>
                <span className="font-semibold text-[#1e2022]">
                  {formattedArrivalTime}{dayOffsetLabel ? ` (${dayOffsetLabel})` : ""}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#e9ecef]">
                <span className="text-[#6c757d]">{txt.stayDatesLabel}</span>
                <span className="font-semibold text-[#1e2022]">
                  {formatDisplayDate(checkIn)} → {formatDisplayDate(checkOut)} ({txt.nightsSuffix(nights)})
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#e9ecef]">
                <span className="text-[#6c757d]">{txt.paymentMethodLabel}</span>
                <span className="font-semibold text-[#c99a2c]">
                  {paymentMethod === "wise"
                    ? `Wise Transfer (${selectedCurrency})`
                    : "Zelle (USD Transfer)"}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#6c757d]">{txt.totalCostLabel}</span>
                <span className="font-bold text-[#c99a2c] text-sm">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl text-left font-sans text-xs text-[#2b593f] mb-8 leading-relaxed">
              <p className="font-bold mb-1">{txt.checkinGuideTitle}</p>
              <p>{txt.checkinGuideLine1}</p>
              <p>{txt.checkinGuideLine2}</p>
            </div>

            <div className="flex justify-center gap-4">
              <Link
                href="/"
                className="bg-[#c99a2c] text-white px-8 py-3 rounded-xl font-sans text-xs uppercase tracking-wider font-bold hover:bg-[#a77b1b] transition-all"
              >
                {txt.backHomeBtn}
              </Link>
            </div>
          </div>
        )}

        {/* ── STEPS 1, 2, 3 LAYOUT ────────────────────────────────────────── */}
        {currentStep < 4 && (
          <div className="space-y-6">
            {/* ── Search Bar: {txt.stayInfo} ─────────────────────────── */}
            <div className="bg-white rounded-2xl border border-[#e9ecef] p-4 sm:p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#c99a2c]" />
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1e2022]">
                  {txt.stayInfo}
                </h3>
              </div>

              <form onSubmit={handleSearchSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_0.8fr_0.8fr_auto] gap-3 items-end">
                  <DatePicker
                    label={txt.checkInLabel}
                    id="booking-page-checkin"
                    value={checkIn}
                    onChange={(v) => {
                      setCheckIn(v);
                      if (checkOut && checkOut <= v) setCheckOut("");
                    }}
                    placeholder="DD Mon YYYY"
                  />

                  <DatePicker
                    label={txt.checkOutLabel}
                    id="booking-page-checkout"
                    value={checkOut}
                    minDate={minCheckOutDate}
                    onChange={setCheckOut}
                    placeholder="DD Mon YYYY"
                  />

                  {/* Adults Counter */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-sans font-medium tracking-[0.12em] uppercase text-[#6c757d]">
                      {txt.adultsLabel}
                    </span>
                    <div className="flex items-center justify-between border border-[#e9ecef] rounded-lg px-2 py-1.5 bg-[#f8f9fa] h-[42px]">
                      <button
                        type="button"
                        onClick={() => setAdults((v) => Math.max(1, v - 1))}
                        className="w-7 h-7 rounded flex items-center justify-center text-sm font-bold text-[#495057] hover:bg-[#e9ecef] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="font-sans font-semibold text-xs text-[#1e2022]">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults((v) => v + 1)}
                        className="w-7 h-7 rounded flex items-center justify-center text-sm font-bold text-[#495057] hover:bg-[#e9ecef] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Children Counter */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-sans font-medium tracking-[0.12em] uppercase text-[#6c757d]">
                      {txt.childrenLabel}
                    </span>
                    <div className="flex items-center justify-between border border-[#e9ecef] rounded-lg px-2 py-1.5 bg-[#f8f9fa] h-[42px]">
                      <button
                        type="button"
                        onClick={() => setChildren((v) => Math.max(0, v - 1))}
                        className="w-7 h-7 rounded flex items-center justify-center text-sm font-bold text-[#495057] hover:bg-[#e9ecef] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="font-sans font-semibold text-xs text-[#1e2022]">{children}</span>
                      <button
                        type="button"
                        onClick={() => setChildren((v) => v + 1)}
                        className="w-7 h-7 rounded flex items-center justify-center text-sm font-bold text-[#495057] hover:bg-[#e9ecef] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Search Button */}
                  <button
                    type="submit"
                    className="
                      h-[42px] px-6 rounded-lg bg-[#c99a2c] text-white
                      font-sans font-bold text-xs uppercase tracking-wider
                      hover:bg-[#a77b1b] transition-all cursor-pointer shadow-sm
                    "
                  >
                    {txt.checkBtn}
                  </button>
                </div>
              </form>

              {searchError && (
                <p className="font-sans text-xs text-red-600 mt-2.5">{searchError}</p>
              )}
            </div>

            {/* Helper Notice banner */}
            <div className="px-4 py-2.5 bg-blue-50/70 border border-blue-200 rounded-xl text-blue-800 font-sans text-xs flex items-center gap-2">
              <span>💡</span>
              <span>{txt.tipBanner}</span>
            </div>

            {/* ── MAIN 3-COLUMN CONTENT GRID ──────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
              {/* ── CỘT GIỮA / MAIN COLUMN: CÁC LOẠI PHÒNG (STEP 1) HOẶC FORM (STEP 2, 3) ── */}
              <div className="space-y-6">
                {/* ── STEP 1: ROOM LIST CARDS (Clone The Bok) ── */}
                {currentStep === 1 && (
                  <div>
                    {isLoading ? (
                      <div className="py-20 flex flex-col items-center justify-center gap-3 text-center bg-white rounded-2xl border border-[#e9ecef]">
                        <div className="w-10 h-10 border-2 border-[#c99a2c] border-t-transparent rounded-full animate-spin" />
                        <p className="font-sans text-xs text-[#6c757d]">{txt.loadingRooms}</p>
                      </div>
                    ) : rooms.length === 0 ? (
                      <div className="py-16 text-center bg-white rounded-2xl border border-[#e9ecef] p-6">
                        <p className="font-sans text-sm text-[#6c757d] mb-4">
                          {txt.noRoomsTitle}
                        </p>
                        <a
                          href="tel:+84917719966"
                          className="inline-block border border-[#c99a2c] text-[#c99a2c] px-6 py-2.5 rounded-xl font-sans text-xs uppercase font-bold"
                        >
                          {txt.callHotline}
                        </a>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {rooms.map((room) => {
                          const metaKey = room.meta?.key || "studio";
                          const extra = ROOM_EXTRAS[metaKey] || ROOM_EXTRAS.studio;
                          const ratePlan = room.rate_plans?.[0];
                          const totalPriceEstimate = ratePlan?.estimated_total_price || 0;
                          const isSoldOut = room.quantity <= 0;
                          const currentQty = selectedQuantities[room.id] || 0;

                          return (
                            <div
                              key={room.id}
                              className="bg-white rounded-2xl border border-[#e9ecef] shadow-xs overflow-hidden transition-all duration-300 hover:border-[#c99a2c]/50"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] items-stretch">
                                {/* ── Cột trái thẻ phòng: Ảnh & Tiện ích ── */}
                                <div className="p-4 sm:p-5 border-b md:border-b-0 md:border-r border-[#f1f3f5] flex flex-col justify-between bg-[#fbfbfc]">
                                  <div>
                                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black/10 mb-3 group cursor-pointer"
                                      onClick={() => setPreviewRoom(room)}
                                    >
                                      <Image
                                        src={room.meta?.image || "/images/rooms/studio/soho-studio-1.webp"}
                                        alt={room.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        sizes="(max-width: 768px) 100vw, 240px"
                                      />
                                      <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1 font-sans">
                                        <span>📷</span>
                                        <span>{room.meta?.gallery?.length || 3}</span>
                                      </div>
                                    </div>

                                    {/* Specs pills */}
                                    <div className="space-y-1.5 font-sans text-xs text-[#495057] mb-3">
                                      <p className="flex items-center gap-1.5 font-medium">
                                        <span>🛏️</span>
                                        <span>{extra.bed}</span>
                                        <span>•</span>
                                        <span>{extra.size}</span>
                                      </p>
                                      <p className="flex items-center gap-1.5 text-[11px] text-[#6c757d]">
                                        <span>👥</span>
                                        <span>{txt.maxGuests(room.meta?.maxOccupancy || room.occ_adults)}</span>
                                      </p>
                                    </div>

                                    {/* Quick Amenities Checklist */}
                                    <div className="border-t border-[#e9ecef] pt-2.5">
                                      <span className="font-sans text-[10px] uppercase font-bold tracking-wider text-[#6c757d] block mb-1.5">
                                        {locale === "en"
                                          ? "Highlights"
                                          : locale === "zh"
                                          ? "核心设施"
                                          : locale === "en" ? "Key Amenities" : "Tiện ích nổi bật"}
                                      </span>
                                      <ul className="space-y-1 text-[11px] font-sans text-[#495057]">
                                        {(DEFAULT_HIGHLIGHTED_AMENITIES[locale] || DEFAULT_HIGHLIGHTED_AMENITIES.vi).map(
                                          (am, i) => (
                                            <li key={i} className="flex items-center gap-1.5">
                                              <span className="text-emerald-600 font-bold">✓</span>
                                              <span>{am}</span>
                                            </li>
                                          )
                                        )}
                                      </ul>
                                    </div>
                                  </div>
                                </div>

                                {/* ── Cột giữa thẻ phòng: Tiêu đề & Bảng Gói Giá (The Bok clone) ── */}
                                <div className="p-4 sm:p-5 flex flex-col justify-between">
                                  <div>
                                    {/* Room Title & Status Header */}
                                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1e2022]">
                                        {locale === "vi"
                                          ? room.meta?.nameVi || room.title
                                          : locale === "zh"
                                          ? room.meta?.nameZh || room.title
                                          : room.meta?.nameEn || room.title}
                                      </h3>

                                      {isSoldOut ? (
                                        <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-sans font-bold">
                                          {txt.soldOut}
                                        </span>
                                      ) : (
                                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-sans font-bold">
                                          {txt.availableCount(room.quantity)}
                                        </span>
                                      )}
                                    </div>

                                    {/* Direct Booking Badge */}
                                    <div className="flex items-center gap-1.5 text-xs text-[#c99a2c] font-semibold mb-2">
                                      <span>🏷️</span>
                                      <span>{txt.bestRateBadge}</span>
                                    </div>

                                    {/* Short description */}
                                    <p className="font-sans text-xs text-[#6c757d] leading-relaxed mb-4">
                                      {locale === "vi"
                                        ? extra.descriptionVi
                                        : locale === "zh"
                                        ? extra.descriptionZh
                                        : extra.descriptionEn}
                                    </p>

                                    {/* ── BẢNG GÓI GIÁ THE BOK STYLE ── */}
                                    <div className="border border-[#e9ecef] rounded-xl overflow-hidden mb-3">
                                      <div className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-[1.5fr_1.2fr_1fr] bg-[#1e2022] text-white px-3 py-2 text-[11px] font-sans font-semibold">
                                        <span>{txt.ratePlanHeader}</span>
                                        <span className="text-right sm:text-left">{txt.totalEstHeader}</span>
                                        <span className="text-right">{txt.selectRoomsHeader}</span>
                                      </div>

                                      {/* Rate row */}
                                      <div className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-[1.5fr_1.2fr_1fr] items-center p-3 gap-2 bg-white hover:bg-[#fdfaf3] transition-colors">
                                        <div>
                                          <span className="font-sans text-xs font-bold text-[#1e2022] block">
                                            {txt.roomOnly}
                                          </span>
                                          <span className="text-[10px] text-emerald-600 block">
                                            {txt.directOffer}
                                          </span>
                                        </div>

                                        <div className="text-right sm:text-left">
                                          <span className="font-serif text-sm sm:text-base font-bold text-[#c99a2c] block">
                                            {formatPrice(totalPriceEstimate)}
                                          </span>
                                          <span className="text-[10px] text-[#6c757d] block">
                                            {txt.nightsRoomsSummary(nights)}
                                          </span>
                                        </div>

                                        {/* + / - Quantity Selector */}
                                        <div className="flex items-center justify-end">
                                          {isSoldOut ? (
                                            <span className="text-xs text-[#adb5bd] italic">{txt.unavailable}</span>
                                          ) : (
                                            <div className="flex items-center gap-1.5 border border-[#dee2e6] rounded-lg p-1 bg-white">
                                              <button
                                                type="button"
                                                disabled={currentQty <= 0}
                                                onClick={() => handleQuantityChange(room.id, room.quantity, -1)}
                                                className="w-7 h-7 rounded bg-[#f8f9fa] hover:bg-[#e9ecef] disabled:opacity-40 flex items-center justify-center font-bold text-xs text-[#1e2022] cursor-pointer"
                                              >
                                                −
                                              </button>
                                              <span className="w-6 text-center font-mono font-bold text-xs text-[#1e2022]">
                                                {currentQty}
                                              </span>
                                              <button
                                                type="button"
                                                disabled={currentQty >= room.quantity}
                                                onClick={() => handleQuantityChange(room.id, room.quantity, 1)}
                                                className="w-7 h-7 rounded bg-[#f8f9fa] hover:bg-[#e9ecef] disabled:opacity-40 flex items-center justify-center font-bold text-xs text-[#1e2022] cursor-pointer"
                                              >
                                                +
                                              </button>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    </div>

                                    {/* Policy bullet points */}
                                    <div className="space-y-1 font-sans text-[11px] text-[#6c757d]">
                                      <p className="flex items-center gap-1.5">
                                        <span className="text-emerald-600">✓</span>
                                        <span>{txt.taxIncluded}</span>
                                      </p>
                                      <p className="flex items-center gap-1.5">
                                        <span>•</span>
                                        <span>{txt.nonRefundable}</span>
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* ── STEP 2: THÔNG TIN KHÁCH (GUEST FORM) ── */}
                {currentStep === 2 && (
                  <div className="bg-white rounded-2xl border border-[#e9ecef] p-5 sm:p-7 shadow-xs space-y-5">
                    <div className="border-b border-[#e9ecef] pb-3">
                      <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#c99a2c] font-bold block mb-1">
                        {txt.guestInfoStepTag}
                      </span>
                      <h2 className="font-serif text-2xl font-bold text-[#1e2022]">
                        {txt.guestInfoTitle}
                      </h2>
                      <p className="font-sans text-xs text-[#6c757d]">
                        {txt.guestInfoSubtitle}
                      </p>
                    </div>

                    {formError && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-sans rounded-xl">
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Họ và tên */}
                      <div>
                        <label className="block font-sans text-xs text-[#6c757d] mb-1.5 font-medium">
                          {txt.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={locale === "en" ? "John Doe" : locale === "zh" ? "张三" : "Nguyễn Văn A"}
                          className="w-full bg-[#f8f9fa] border border-[#e9ecef] rounded-xl text-[#1e2022] px-3.5 py-2.5 font-sans text-sm focus:border-[#c99a2c] focus:outline-none"
                        />
                      </div>

                      {/* Số điện thoại kèm Combobox Mã vùng */}
                      <div>
                        <label className="block font-sans text-xs text-[#6c757d] mb-1.5 font-medium">
                          {txt.phoneLabel}
                        </label>
                        <div className="flex items-center gap-2">
                          {/* Searchable Dial Code Combobox */}
                          <div className="relative w-36 sm:w-44 shrink-0" ref={countryComboboxRef}>
                            <div className="relative flex items-center">
                              <span className="absolute left-2.5 text-base pointer-events-none select-none">
                                {selectedCountry.flag}
                              </span>
                              <input
                                type="text"
                                value={countrySearch}
                                onFocus={() => {
                                  setCountryDropdownOpen(true);
                                  setCountrySearch("");
                                }}
                                onChange={(e) => {
                                  setCountrySearch(e.target.value);
                                  if (!countryDropdownOpen) setCountryDropdownOpen(true);
                                }}
                                placeholder="+84"
                                className="w-full bg-[#f8f9fa] border border-[#e9ecef] rounded-xl text-[#1e2022] pl-8 pr-6 py-2.5 font-sans text-sm font-semibold focus:border-[#c99a2c] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => setCountryDropdownOpen((v) => !v)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[#6c757d] cursor-pointer"
                              >
                                {countryDropdownOpen ? "▲" : "▼"}
                              </button>
                            </div>

                            {/* Dropdown suggestions */}
                            {countryDropdownOpen && (
                              <div className="absolute left-0 top-full mt-1.5 w-64 max-h-56 overflow-y-auto bg-white border border-[#e9ecef] rounded-xl shadow-xl z-50 py-1 divide-y divide-[#f8f9fa]">
                                {filteredCountries.length > 0 ? (
                                  filteredCountries.map((c, idx) => {
                                    const isSelected = c.code === selectedCountry.code;
                                    return (
                                      <button
                                        key={`${c.code}-${c.dialCode}-${idx}`}
                                        type="button"
                                        onClick={() => handleSelectCountry(c)}
                                        className={`w-full px-3 py-2 text-left flex items-center justify-between text-xs font-sans hover:bg-[#fbf9f5] transition-colors cursor-pointer ${
                                          isSelected ? "bg-[#fbf9f5] font-bold text-[#c99a2c]" : "text-[#1e2022]"
                                        }`}
                                      >
                                        <div className="flex items-center gap-2 truncate">
                                          <span className="text-sm shrink-0">{c.flag}</span>
                                          <span className="truncate">{locale === "vi" ? c.nameVi : c.nameEn}</span>
                                          <span className="text-[10px] text-[#868e96] shrink-0 font-mono">({c.code})</span>
                                        </div>
                                        <span className="font-semibold text-[#6c757d] shrink-0 ml-2 font-mono">
                                          {c.dialCode}
                                        </span>
                                      </button>
                                    );
                                  })
                                ) : (
                                  <div className="px-3 py-3 text-xs text-center text-[#adb5bd] font-sans">
                                    {txt.noCountryFound}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Ô nhập số điện thoại */}
                          <div className="flex-1">
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="0912 345 678"
                              className="w-full bg-[#f8f9fa] border border-[#e9ecef] rounded-xl text-[#1e2022] px-3.5 py-2.5 font-sans text-sm focus:border-[#c99a2c] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email liên hệ (Bắt buộc) */}
                      <div>
                        <label className="block font-sans text-xs text-[#6c757d] mb-1.5 font-medium">
                          {txt.emailLabel}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="email@example.com"
                          className="w-full bg-[#f8f9fa] border border-[#e9ecef] rounded-xl text-[#1e2022] px-3.5 py-2.5 font-sans text-sm focus:border-[#c99a2c] focus:outline-none"
                        />
                      </div>

                      {/* Thời gian đến dự kiến — Responsive: Mobile (Infinite Scroll Wheel) & Desktop (Smart Input + Presets + 2-Col Popover) */}
                      <div>
                        {/* MOBILE UI (< 768px): Giữ nguyên Infinite-scroll Alarm Picker */}
                        <div className="md:hidden flex flex-col items-center">
                          <div className="flex items-center justify-center gap-2 mb-1.5">
                            <label className="font-sans text-xs text-[#6c757d] font-medium">
                              {txt.arrivalLabel} ({formattedArrivalTime})
                            </label>
                            {arrivalDayOffset > 0 && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#c99a2c]/15 text-[#9e7415] border border-[#c99a2c]/30">
                                {dayOffsetLabel}
                              </span>
                            )}
                          </div>
                          <div className="relative flex items-center w-[200px] mx-auto bg-[#f8f9fa] border border-[#e9ecef] rounded-xl overflow-hidden focus-within:border-[#c99a2c]">
                            {/* Center selection highlight bar */}
                            <div className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 h-[36px] rounded-lg bg-white border border-[#c99a2c]/40 shadow-sm z-0" />

                            {/* Hour Wheel (Infinite 3x24 = 72 items) */}
                            <div
                              ref={hourScrollRef}
                              style={{ WebkitOverflowScrolling: "touch" }}
                              onScroll={(e) => {
                                if (isJumpingHourRef.current) return;
                                const el = e.currentTarget;
                                const itemHeight = 36;
                                const blockHeight = 24 * itemHeight;
                                const idx = Math.round(el.scrollTop / itemHeight);
                                const newHour = ((idx % 24) + 24) % 24;

                                if (newHour !== prevHourRef.current) {
                                  if (prevHourRef.current === 23 && newHour === 0) {
                                    setArrivalDayOffset((d) => d + 1);
                                  } else if (prevHourRef.current === 0 && newHour === 23) {
                                    setArrivalDayOffset((d) => Math.max(0, d - 1));
                                  }
                                  prevHourRef.current = newHour;
                                  setArrivalHourNum(newHour);
                                }

                                // Keep scroll position in the middle copy for infinite loop
                                if (idx < 12) {
                                  isJumpingHourRef.current = true;
                                  el.scrollTop += blockHeight;
                                  requestAnimationFrame(() => { isJumpingHourRef.current = false; });
                                } else if (idx >= 60) {
                                  isJumpingHourRef.current = true;
                                  el.scrollTop -= blockHeight;
                                  requestAnimationFrame(() => { isJumpingHourRef.current = false; });
                                }
                              }}
                              className="relative z-10 flex-1 h-[108px] overflow-y-auto touch-pan-y overscroll-contain snap-y snap-mandatory py-[36px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                            >
                              {Array.from({ length: 72 }, (_, i) => {
                                const h = i % 24;
                                return (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => {
                                      if (prevHourRef.current === 23 && h === 0) {
                                        setArrivalDayOffset((d) => d + 1);
                                      } else if (prevHourRef.current === 0 && h === 23) {
                                        setArrivalDayOffset((d) => Math.max(0, d - 1));
                                      }
                                      prevHourRef.current = h;
                                      setArrivalHourNum(h);
                                      hourScrollRef.current?.scrollTo({ top: i * 36, behavior: "smooth" });
                                    }}
                                    className={`w-full h-[36px] flex items-center justify-center snap-center font-sans text-sm transition-colors cursor-pointer ${
                                      arrivalHourNum === h
                                        ? "font-bold text-[#1e2022]"
                                        : "text-[#868e96] hover:text-[#495057]"
                                    }`}
                                  >
                                    {String(h).padStart(2, "0")}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Colon separator */}
                            <div className="relative z-10 px-1 font-sans font-bold text-base text-[#c99a2c] select-none">
                              :
                            </div>

                            {/* Minute Wheel (Infinite 5x4 = 20 items: 00, 15, 30, 45) */}
                            <div
                              ref={minuteScrollRef}
                              style={{ WebkitOverflowScrolling: "touch" }}
                              onScroll={(e) => {
                                if (isJumpingMinRef.current) return;
                                const el = e.currentTarget;
                                const itemHeight = 36;
                                const blockHeight = 4 * itemHeight;
                                const mins = [0, 15, 30, 45];
                                const idx = Math.round(el.scrollTop / itemHeight);
                                const newMin = mins[((idx % 4) + 4) % 4];
                                if (newMin !== arrivalMinuteNum) {
                                  setArrivalMinuteNum(newMin);
                                }

                                if (idx < 4) {
                                  isJumpingMinRef.current = true;
                                  el.scrollTop += blockHeight * 2;
                                  requestAnimationFrame(() => { isJumpingMinRef.current = false; });
                                } else if (idx >= 16) {
                                  isJumpingMinRef.current = true;
                                  el.scrollTop -= blockHeight * 2;
                                  requestAnimationFrame(() => { isJumpingMinRef.current = false; });
                                }
                              }}
                              className="relative z-10 flex-1 h-[108px] overflow-y-auto touch-pan-y overscroll-contain snap-y snap-mandatory py-[36px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                            >
                              {Array.from({ length: 20 }, (_, i) => {
                                const m = [0, 15, 30, 45][i % 4];
                                return (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => {
                                      setArrivalMinuteNum(m);
                                      minuteScrollRef.current?.scrollTo({ top: i * 36, behavior: "smooth" });
                                    }}
                                    className={`w-full h-[36px] flex items-center justify-center snap-center font-sans text-sm transition-colors cursor-pointer ${
                                      arrivalMinuteNum === m
                                        ? "font-bold text-[#1e2022]"
                                        : "text-[#868e96] hover:text-[#495057]"
                                    }`}
                                  >
                                    {String(m).padStart(2, "0")}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                          <p className="text-[11px] text-[#868e96] mt-1.5 font-sans text-center">
                            {txt.arrivalTip}
                          </p>
                        </div>

                        {/* DESKTOP UI (>= 768px): Smart Time Input + Quick Presets + 2-Column Click Popover */}
                        <div className="hidden md:block" ref={desktopTimeRef}>
                          <label className="block font-sans text-xs text-[#6c757d] mb-1.5 font-medium">
                            {txt.arrivalLabel}
                          </label>
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => setDesktopTimeOpen((prev) => !prev)}
                              className={`w-full flex items-center justify-between bg-[#f8f9fa] border rounded-xl px-3.5 py-2.5 font-sans text-sm transition-colors cursor-pointer ${
                                desktopTimeOpen
                                  ? "border-[#c99a2c] bg-white shadow-sm"
                                  : "border-[#e9ecef] hover:border-[#c99a2c]/60"
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <svg
                                  className="w-4 h-4 text-[#c99a2c] shrink-0"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                >
                                  <circle cx="12" cy="12" r="9" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                                </svg>
                                <span className="font-semibold text-[#1e2022] tracking-wide">
                                  {formattedArrivalTime}
                                </span>
                                {arrivalDayOffset > 0 && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#c99a2c]/15 text-[#9e7415] border border-[#c99a2c]/30">
                                    {dayOffsetLabel}
                                  </span>
                                )}
                              </div>
                              <span
                                className={`text-[10px] text-[#6c757d] transition-transform duration-200 ${
                                  desktopTimeOpen ? "rotate-180 text-[#c99a2c]" : ""
                                }`}
                              >
                                ▼
                              </span>
                            </button>

                            {/* 2-Column Direct Click Popover */}
                            {desktopTimeOpen && (
                              <div className="absolute left-0 mt-2 z-50 w-[340px] bg-white border border-[#e9ecef] rounded-2xl shadow-xl p-4">
                                <div className="flex gap-3">
                                  {/* Left: Hour Grid (00-23 for Same day, 00-09 for Next day) */}
                                  <div className="flex-1">
                                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#868e96] mb-2">
                                      {locale === "vi" ? "Giờ" : locale === "zh" ? "小时" : "Hour"}
                                      {arrivalDayOffset > 0 ? " (00–09)" : ""}
                                    </div>
                                    <div className="grid grid-cols-4 gap-1">
                                      {Array.from({ length: arrivalDayOffset > 0 ? 10 : 24 }, (_, h) => {
                                        const isSelected = arrivalHourNum === h;
                                        return (
                                          <button
                                            key={h}
                                            type="button"
                                            onClick={() => selectDesktopTime(h, arrivalMinuteNum)}
                                            className={`h-8 rounded-lg font-sans text-xs transition-all cursor-pointer ${
                                              isSelected
                                                ? "bg-[#c99a2c] text-white font-bold shadow-sm"
                                                : "bg-[#f8f9fa] text-[#1e2022] hover:bg-[#c99a2c]/15 hover:text-[#9e7415]"
                                            }`}
                                          >
                                            {String(h).padStart(2, "0")}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>

                                  {/* Vertical Divider */}
                                  <div className="w-px bg-[#e9ecef]" />

                                  {/* Right: Minute Selector (00, 15, 30, 45) */}
                                  <div className="w-[70px] flex flex-col">
                                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#868e96] mb-2 text-center">
                                      {locale === "vi" ? "Phút" : locale === "zh" ? "分钟" : "Min"}
                                    </div>
                                    <div className="flex flex-col gap-1.5 flex-1">
                                      {[0, 15, 30, 45].map((m) => {
                                        const isSelected = arrivalMinuteNum === m;
                                        return (
                                          <button
                                            key={m}
                                            type="button"
                                            onClick={() => selectDesktopTime(arrivalHourNum, m)}
                                            className={`h-9 rounded-lg font-sans text-xs transition-all cursor-pointer ${
                                              isSelected
                                                ? "bg-[#c99a2c] text-white font-bold shadow-sm"
                                                : "bg-[#f8f9fa] text-[#1e2022] hover:bg-[#c99a2c]/15 hover:text-[#9e7415]"
                                            }`}
                                          >
                                            :{String(m).padStart(2, "0")}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>

                                {/* Footer: Day offset toggle + Done button */}
                                <div className="mt-3 pt-3 border-t border-[#e9ecef] flex items-center justify-between gap-2">
                                  <div className="inline-flex rounded-lg bg-[#f8f9fa] p-0.5 border border-[#e9ecef]">
                                    <button
                                      type="button"
                                      onClick={() => setArrivalDayOffset(0)}
                                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                                        arrivalDayOffset === 0
                                          ? "bg-white text-[#1e2022] shadow-sm font-semibold"
                                          : "text-[#6c757d] hover:text-[#1e2022]"
                                      }`}
                                    >
                                      {locale === "vi" ? "Trong ngày" : locale === "zh" ? "当天" : "Same day"}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setArrivalDayOffset(1);
                                        if (arrivalHourNum > 9) {
                                          prevHourRef.current = 0;
                                          setArrivalHourNum(0);
                                        }
                                      }}
                                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                                        arrivalDayOffset > 0
                                          ? "bg-white text-[#9e7415] shadow-sm font-semibold"
                                          : "text-[#6c757d] hover:text-[#1e2022]"
                                      }`}
                                    >
                                      {locale === "vi" ? "Ngày hôm sau" : locale === "zh" ? "次日" : "Next day"}
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => setDesktopTimeOpen(false)}
                                    className="px-3 py-1 rounded-lg bg-[#1e2022] hover:bg-[#343a40] text-white text-xs font-semibold transition-colors cursor-pointer"
                                  >
                                    {locale === "vi" ? "Xong" : locale === "zh" ? "完成" : "Done"}
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Quick Preset Chips for 1-click selection */}
                          <div className="flex flex-wrap items-center gap-1.5 mt-2">
                            {[14, 15, 16, 17, 18].map((presetH) => {
                              const isActive =
                                arrivalHourNum === presetH &&
                                arrivalMinuteNum === 0 &&
                                arrivalDayOffset === 0;
                              return (
                                <button
                                  key={presetH}
                                  type="button"
                                  onClick={() => {
                                    selectDesktopTime(presetH, 0, 0);
                                    setDesktopTimeOpen(false);
                                  }}
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-sans font-medium border transition-all cursor-pointer ${
                                    isActive
                                      ? "bg-[#c99a2c] text-white border-[#c99a2c] shadow-sm"
                                      : "bg-white text-[#495057] border-[#e9ecef] hover:border-[#c99a2c]/60 hover:text-[#9e7415]"
                                  }`}
                                >
                                  {String(presetH).padStart(2, "0")}:00
                                </button>
                              );
                            })}
                          </div>

                          <p className="text-[11px] text-[#868e96] mt-1.5 font-sans">
                            {txt.arrivalTip}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#e9ecef]">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="text-xs font-sans text-[#6c757d] hover:text-[#1e2022] font-semibold cursor-pointer"
                      >
                        {txt.backToRooms}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (!fullName.trim()) {
                            setFormError(txt.errName);
                            return;
                          }
                          if (!phone.trim()) {
                            setFormError(txt.errPhone);
                            return;
                          }
                          if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                            setFormError(txt.errEmail);
                            return;
                          }
                          setFormError("");
                          setCurrentStep(3);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="bg-[#c99a2c] text-white px-8 py-3 rounded-xl font-sans text-xs uppercase tracking-wider font-bold hover:bg-[#a77b1b] transition-all cursor-pointer shadow-sm"
                      >
                        {txt.toPayment}
                      </button>
                    </div>
                  </div>
                )}

                {/* ── STEP 3: THANH TOÁN (PAYMENT ACCORDIONS) ── */}
                {currentStep === 3 && (
                  <div className="bg-white rounded-2xl border border-[#e9ecef] p-5 sm:p-7 shadow-xs space-y-6">
                    <div className="border-b border-[#e9ecef] pb-3">
                      <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#c99a2c] font-bold block mb-1">
                        {txt.paymentStepTag}
                      </span>
                      <h2 className="font-serif text-2xl font-bold text-[#1e2022]">
                        {txt.paymentTitle}
                      </h2>
                      <p className="font-sans text-xs text-[#6c757d]">
                        {txt.paymentSubtitle}
                      </p>
                    </div>

                    {formError && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-sans rounded-xl">
                        {formError}
                      </div>
                    )}

                    {/* ── ACCORDION 1: WISE TRANSFER ── */}
                    <div
                      ref={wiseRef}
                      className={`
                        rounded-xl border transition-all duration-300 overflow-hidden
                        ${paymentMethod === "wise"
                          ? "border-[#c99a2c] shadow-[0_2px_12px_rgba(201,154,44,0.12)]"
                          : "border-[#e9ecef] bg-white hover:border-[#c99a2c]/40"
                        }
                      `}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectPayment("wise")}
                        className={`
                          w-full px-4 py-3.5 flex items-center justify-between text-left transition-all duration-200 cursor-pointer
                          ${paymentMethod === "wise"
                            ? "bg-gradient-to-r from-[#fdfaf3] to-[#f8f4e8] border-b border-[#e9ecef]"
                            : "bg-white hover:bg-[#fdfaf3]"
                          }
                        `}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded-lg bg-[#9fe870]/20 flex items-center justify-center text-lg shrink-0">
                            🌐
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-sans text-sm font-bold text-[#1e2022]">
                                Wise Transfer
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#c99a2c]/10 text-[#c99a2c] font-semibold">
                                {txt.wiseBadge}
                              </span>
                            </div>
                            <p className="font-sans text-[11px] text-[#6c757d] truncate">
                              {txt.wiseDesc}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 ml-2">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`text-[#6c757d] transition-transform duration-200 ${paymentMethod === "wise" ? "rotate-180 text-[#c99a2c]" : ""}`}
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </div>
                      </button>

                      {paymentMethod === "wise" && (
                        <div className="p-4 bg-white space-y-3">
                          <div className="flex items-baseline justify-between border-b border-[#f1f3f5] pb-2">
                            <div>
                              <h4 className="font-sans text-sm font-bold text-[#1e2022]">Bank Transfer</h4>
                              <p className="font-sans text-[11px] text-[#6c757d]">
                                {txt.wiseSelectCurrency}
                              </p>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-[#c99a2c]/10 text-[#c99a2c] text-[11px] font-bold">
                              {currentWiseInfo.method}
                            </span>
                          </div>

                          {/* Currency Grid */}
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                            {WISE_CURRENCIES.map((c) => (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() => setSelectedCurrency(c.code)}
                                className={`
                                  flex flex-col items-center gap-1 py-1.5 px-1 rounded-lg border transition-all duration-200 cursor-pointer
                                  ${selectedCurrency === c.code
                                    ? "border-[#c99a2c] bg-gradient-to-b from-[#fdf8ed] to-[#f5ecd4] shadow-xs"
                                    : "border-[#e9ecef] bg-[#f8f9fa] hover:border-[#c99a2c]/40 hover:bg-[#fdfaf3]"
                                  }
                                `}
                              >
                                <CurrencyFlag code={c.code} />
                                <span className={`font-sans text-xs font-semibold ${selectedCurrency === c.code ? "text-[#c99a2c]" : "text-[#1e2022]"}`}>
                                  {c.code}
                                </span>
                              </button>
                            ))}
                          </div>

                          {/* QR + Details */}
                          {/* Live Vietcombank USD Conversion Box for Zelle */}
                          {usdRate && totalPrice > 0 && (() => {
                            const usdAmount = (totalPrice / usdRate).toFixed(2);
                            const formattedRate = new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US").format(usdRate);
                            return (
                              <div className="p-3 rounded-xl bg-[#fff9eb] border border-[#c99a2c]/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div>
                                  <span className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#9e7415]">
                                    {locale === "vi"
                                      ? "Số tiền quy đổi (Zelle USD)"
                                      : locale === "zh"
                                      ? "折合美元金额 (Zelle USD)"
                                      : "Converted Amount (Zelle USD)"}
                                  </span>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="font-serif text-xl font-bold text-[#1e2022]">
                                      ${usdAmount} USD
                                    </span>
                                    <CopyIconButton valueToCopy={usdAmount} />
                                  </div>
                                </div>
                                <div className="sm:text-right font-sans text-[11px] text-[#6c757d]">
                                  <span className="block font-semibold text-[#495057]">
                                    1 USD = {formattedRate} {locale === "vi" ? "VNĐ" : "VND"}
                                  </span>
                                  <span className="block text-[10px] text-[#868e96]">
                                    {locale === "vi"
                                      ? `Tỷ giá mua chuyển khoản ${usdRateSource}`
                                      : locale === "zh"
                                      ? `${usdRateSource} 现汇买入价参考`
                                      : `${usdRateSource} transfer buying rate`}
                                  </span>
                                </div>
                              </div>
                            );
                          })()}

                          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-3 items-start pt-1">
                            <div className="flex sm:flex-col items-center gap-2.5 p-2 rounded-lg border border-[#e9ecef] bg-[#f8f9fa] shrink-0">
                              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-md bg-white p-1 border border-[#e9ecef]">
                                <Image
                                  src="/images/wise-qr.png"
                                  alt="Wise QR Code"
                                  fill
                                  className="object-contain p-0.5"
                                  sizes="96px"
                                />
                              </div>
                              <span className="font-sans text-[10px] text-[#6c757d] uppercase tracking-wider block font-semibold text-center">
                                {txt.scanWiseQR}
                              </span>
                            </div>

                            <div className="space-y-2 font-sans text-xs">
                              <div className="flex items-center justify-between py-1 border-b border-[#f1f3f5]">
                                <span className="text-[#6c757d] text-[11px]">{txt.accountHolder}</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-semibold text-[#1e2022]">Ngan Thi Thu Vu</span>
                                  <CopyIconButton valueToCopy="Ngan Thi Thu Vu" />
                                </div>
                              </div>

                              <div className="flex items-center justify-between py-1 border-b border-[#f1f3f5]">
                                <span className="text-[#6c757d] text-[11px]">{txt.bankName}</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-semibold text-[#1e2022] truncate max-w-[170px] sm:max-w-none">
                                    {currentWiseInfo.bank}
                                  </span>
                                  <CopyIconButton valueToCopy={currentWiseInfo.bank} />
                                </div>
                              </div>

                              <div className="bg-[#f8f9fa] rounded-lg p-2.5 border border-[#e9ecef] flex items-center justify-between gap-2">
                                <div>
                                  <span className="block text-[10px] text-[#6c757d] uppercase tracking-wider">
                                    {txt.accountNumber}
                                  </span>
                                  <span className="font-mono text-base font-bold text-[#1e2022] tracking-wide">
                                    {currentWiseInfo.accountNumber}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    try {
                                      await navigator.clipboard.writeText(currentWiseInfo.accountNumber);
                                    } catch {}
                                  }}
                                  className="flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#dee2e6] bg-white hover:border-[#c99a2c] hover:text-[#c99a2c] text-xs font-sans font-medium text-[#495057] cursor-pointer"
                                >
                                  Copy
                                </button>
                              </div>

                              {/* 4th row (Spacer for NZD to keep layout rigid) */}
                              {currentWiseInfo.codeLabel ? (
                                <div className="flex items-center justify-between py-1 border-b border-[#f1f3f5]">
                                  <span className="text-[#6c757d] text-[11px]">{currentWiseInfo.codeLabel}:</span>
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-semibold text-[#1e2022]">{currentWiseInfo.codeValue}</span>
                                    <CopyIconButton
                                      valueToCopy={
                                        currentWiseInfo.code === "CAD"
                                          ? "705-00001"
                                          : currentWiseInfo.codeValue
                                      }
                                    />
                                  </div>
                                </div>
                              ) : (
                                <div className="flex items-center justify-between py-1 border-b border-transparent invisible select-none" aria-hidden="true">
                                  <span className="text-[#6c757d] text-[11px]">Routing:</span>
                                  <span className="font-semibold text-xs">—</span>
                                </div>
                              )}

                              {/* Transfer Reference Note Box */}
                              <div className="p-2.5 bg-[#fdfaf3] border border-[#c99a2c]/30 rounded-lg text-left mt-2">
                                <p className="font-sans text-[11px] font-bold text-[#c99a2c] mb-0.5">
                                  {txt.transferRefTitle}
                                </p>
                                <p className="font-sans text-[11px] text-[#495057]">
                                  {txt.transferRefDesc(fullName)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* ── ACCORDION 2: ZELLE (USD) ── */}
                    <div
                      ref={zelleRef}
                      className={`
                        rounded-xl border transition-all duration-300 overflow-hidden
                        ${paymentMethod === "zelle"
                          ? "border-[#c99a2c] shadow-[0_2px_12px_rgba(201,154,44,0.12)]"
                          : "border-[#e9ecef] bg-white hover:border-[#c99a2c]/40"
                        }
                      `}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectPayment("zelle")}
                        className={`
                          w-full px-4 py-3.5 flex items-center justify-between text-left transition-all duration-200 cursor-pointer
                          ${paymentMethod === "zelle"
                            ? "bg-gradient-to-r from-[#fdfaf3] to-[#f8f4e8] border-b border-[#e9ecef]"
                            : "bg-white hover:bg-[#fdfaf3]"
                          }
                        `}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded-lg bg-[#6d1ed4]/10 flex items-center justify-center text-lg shrink-0">
                            ⚡
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-sans text-sm font-bold text-[#1e2022]">Zelle (USD)</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#6d1ed4]/10 text-[#6d1ed4] font-semibold">
                                US Direct
                              </span>
                            </div>
                            <p className="font-sans text-[11px] text-[#6c757d] truncate">
                              {txt.zelleDesc}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 ml-2">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`text-[#6c757d] transition-transform duration-200 ${paymentMethod === "zelle" ? "rotate-180 text-[#c99a2c]" : ""}`}
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </div>
                      </button>

                      {paymentMethod === "zelle" && (
                        <div className="p-4 bg-white space-y-3">
                          <div className="flex items-baseline justify-between border-b border-[#f1f3f5] pb-2">
                            <div>
                              <h4 className="font-sans text-sm font-bold text-[#1e2022]">Zelle — USD Transfer</h4>
                              <p className="font-sans text-[11px] text-[#6c757d]">
                                {txt.zelleDesc}
                              </p>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-[#c99a2c]/10 text-[#c99a2c] text-[11px] font-bold">
                              US Direct
                            </span>
                          </div>

                          {/* Live Vietcombank USD Conversion Box for Zelle */}
                          {usdRate && totalPrice > 0 && (() => {
                            const usdAmount = (totalPrice / usdRate).toFixed(2);
                            const formattedRate = new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US").format(usdRate);
                            return (
                              <div className="p-3 rounded-xl bg-[#fff9eb] border border-[#c99a2c]/35 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div>
                                  <span className="block font-sans text-[10px] font-bold uppercase tracking-wider text-[#9e7415]">
                                    {locale === "vi"
                                      ? "Số tiền quy đổi (Zelle USD)"
                                      : locale === "zh"
                                      ? "折合美元金额 (Zelle USD)"
                                      : "Converted Amount (Zelle USD)"}
                                  </span>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="font-serif text-xl font-bold text-[#1e2022]">
                                      ${usdAmount} USD
                                    </span>
                                    <CopyIconButton valueToCopy={usdAmount} />
                                  </div>
                                </div>
                                <div className="sm:text-right font-sans text-[11px] text-[#6c757d]">
                                  <span className="block font-semibold text-[#495057]">
                                    1 USD = {formattedRate} {locale === "vi" ? "VNĐ" : "VND"}
                                  </span>
                                  <span className="block text-[10px] text-[#868e96]">
                                    {locale === "vi"
                                      ? `Tỷ giá mua chuyển khoản ${usdRateSource}`
                                      : locale === "zh"
                                      ? `${usdRateSource} 现汇买入价参考`
                                      : `${usdRateSource} transfer buying rate`}
                                  </span>
                                </div>
                              </div>
                            );
                          })()}

                          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-3 items-start pt-1">
                            <div className="flex sm:flex-col items-center gap-2.5 p-2 rounded-lg border border-[#e9ecef] bg-[#f8f9fa] shrink-0">
                              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-md bg-white p-1 border border-[#e9ecef]">
                                <Image
                                  src="/images/zelle-qr.png"
                                  alt="Zelle QR Code"
                                  fill
                                  className="object-contain p-0.5"
                                  sizes="96px"
                                />
                              </div>
                              <span className="font-sans text-[10px] text-[#6c757d] uppercase tracking-wider block font-semibold text-center">
                                {txt.scanZelleQR}
                              </span>
                            </div>

                            <div className="space-y-2 font-sans text-xs">
                              <div className="flex items-center justify-between py-1 border-b border-[#f1f3f5]">
                                <span className="text-[#6c757d] text-[11px]">{txt.zellePhone}</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-semibold text-[#1e2022]">656-214-1655</span>
                                  <CopyIconButton valueToCopy="6562141655" />
                                </div>
                              </div>

                              <div className="flex items-center justify-between py-1 border-b border-[#f1f3f5]">
                                <span className="text-[#6c757d] text-[11px]">{txt.recipient}</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-semibold text-[#1e2022]">Ngan Vu</span>
                                  <CopyIconButton valueToCopy="Ngan Vu" />
                                </div>
                              </div>

                              {/* Transfer Reference Note Box */}
                              <div className="p-2.5 bg-[#fdfaf3] border border-[#c99a2c]/30 rounded-lg text-left mt-2">
                                <p className="font-sans text-[11px] font-bold text-[#c99a2c] mb-0.5">
                                  {txt.zelleRefTitle}
                                </p>
                                <p className="font-sans text-[11px] text-[#495057]">
                                  {txt.zelleRefDesc(fullName)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Legal Consent Checkbox (Required before confirming booking) */}
                    <div className="pt-4 border-t border-[#e9ecef]">
                      <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={agreedLegal}
                          onChange={(e) => {
                            setAgreedLegal(e.target.checked);
                            if (e.target.checked) setFormError("");
                          }}
                          className="mt-0.5 w-4 h-4 rounded border-[#ced4da] accent-[#c99a2c] cursor-pointer shrink-0"
                        />
                        <span className="font-sans text-xs sm:text-sm text-[#495057] leading-relaxed">
                          {locale === "vi" ? (
                            <>
                              Tôi đã đọc và đồng ý với{" "}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setLegalModalDoc("privacy");
                                }}
                                className="font-semibold text-[#c99a2c] hover:text-[#a77b1b] underline underline-offset-2 cursor-pointer"
                              >
                                Chính sách bảo mật
                              </button>{" "}
                              và{" "}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setLegalModalDoc("terms");
                                }}
                                className="font-semibold text-[#c99a2c] hover:text-[#a77b1b] underline underline-offset-2 cursor-pointer"
                              >
                                Điều khoản dịch vụ
                              </button>{" "}
                              của SOHO Residence &amp; Hotel.
                            </>
                          ) : locale === "zh" ? (
                            <>
                              我已阅读并同意 SOHO Residence &amp; Hotel 的{" "}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setLegalModalDoc("privacy");
                                }}
                                className="font-semibold text-[#c99a2c] hover:text-[#a77b1b] underline underline-offset-2 cursor-pointer"
                              >
                                隐私政策
                              </button>{" "}
                              和{" "}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setLegalModalDoc("terms");
                                }}
                                className="font-semibold text-[#c99a2c] hover:text-[#a77b1b] underline underline-offset-2 cursor-pointer"
                              >
                                服务条款
                              </button>
                              。
                            </>
                          ) : (
                            <>
                              I have read and agree to the{" "}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setLegalModalDoc("privacy");
                                }}
                                className="font-semibold text-[#c99a2c] hover:text-[#a77b1b] underline underline-offset-2 cursor-pointer"
                              >
                                Privacy Policy
                              </button>{" "}
                              and{" "}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setLegalModalDoc("terms");
                                }}
                                className="font-semibold text-[#c99a2c] hover:text-[#a77b1b] underline underline-offset-2 cursor-pointer"
                              >
                                Terms &amp; Conditions
                              </button>{" "}
                              of SOHO Residence &amp; Hotel.
                            </>
                          )}
                        </span>
                      </label>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#e9ecef]">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="text-xs font-sans text-[#6c757d] hover:text-[#1e2022] font-semibold cursor-pointer"
                      >
                        {txt.backToGuest}
                      </button>

                      <button
                        type="button"
                        disabled={isSubmitting || !agreedLegal}
                        onClick={handleSubmitBooking}
                        className="
                          bg-[#c99a2c] text-white px-8 py-3.5 rounded-xl font-sans text-xs uppercase tracking-wider font-bold
                          hover:bg-[#a77b1b] transition-all cursor-pointer shadow-md disabled:opacity-45 disabled:cursor-not-allowed
                        "
                      >
                        {isSubmitting ? txt.confirmingBooking : txt.confirmBooking}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* ── CỘT PHẢI: TÓM TẮT ĐẶT PHÒNG (STICKY SIDEBAR) ─────────────── */}
              <div className="hidden lg:block sticky top-36">
                <div className="bg-white rounded-2xl border border-[#e9ecef] p-5 shadow-xs space-y-4">
                  <h3 className="font-serif text-lg font-bold text-[#1e2022] border-b border-[#e9ecef] pb-3">
                    {txt.bookingSummaryTitle}
                  </h3>

                  {/* Dates & times */}
                  <div className="space-y-1 font-sans text-xs">
                    <div className="flex items-center justify-between font-bold text-[#1e2022]">
                      <span>{formatDisplayDate(checkIn)}</span>
                      <span>–</span>
                      <span>{formatDisplayDate(checkOut)}</span>
                    </div>
                    <div className="flex items-center justify-between text-[#6c757d] text-[11px]">
                      <span>{txt.fromTime}</span>
                      <span>{txt.toTime}</span>
                    </div>
                  </div>

                  {/* Stay details badge */}
                  <div className="p-2.5 bg-[#f8f9fa] rounded-xl border border-[#e9ecef] flex items-center justify-between text-xs font-sans text-[#495057]">
                    <span>{txt.stayNights(nights)}</span>
                    <span>•</span>
                    <span>{txt.stayRooms(totalRoomsCount)}</span>
                    <span>•</span>
                    <span>{txt.stayGuests(adults)}</span>
                  </div>

                  {/* Selected rooms breakdown */}
                  <div className="space-y-2 border-t border-[#f1f3f5] pt-3">
                    <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#6c757d] block">
                      {txt.roomsInfoTitle}
                    </span>

                    {selectedItems.length === 0 ? (
                      <p className="font-sans text-xs text-[#adb5bd] italic">{txt.noRoomsSelected}</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedItems.map(({ room, qty, subtotal }) => (
                          <div
                            key={room.id}
                            className="flex items-center justify-between text-xs font-sans py-1 border-b border-[#f8f9fa]"
                          >
                            <div>
                              <span className="font-semibold text-[#1e2022] block">
                                {locale === "vi" ? room.meta?.nameVi : room.title}
                              </span>
                              <span className="text-[11px] text-[#6c757d]">{txt.qtyLabel(qty)}</span>
                            </div>
                            <span className="font-semibold text-[#c99a2c]">
                              {formatPrice(subtotal)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Total summary */}
                  <div className="border-t border-[#e9ecef] pt-3">
                    <span className="font-sans text-xs text-[#6c757d] block mb-0.5">{txt.estTotal}</span>
                    <span className="font-serif text-2xl font-bold text-[#c99a2c] block">
                      {formatPrice(totalPrice)}
                    </span>
                    <span className="font-sans text-[10px] text-[#adb5bd] block mt-0.5">
                      {txt.taxIncluded}
                    </span>
                  </div>

                  {/* Continue Button */}
                  {currentStep === 1 && (
                    <button
                      type="button"
                      disabled={totalRoomsCount === 0}
                      onClick={() => {
                        setCurrentStep(2);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="
                        w-full py-3.5 rounded-xl font-sans text-xs uppercase tracking-wider font-bold
                        bg-[#c99a2c] text-white hover:bg-[#a77b1b] transition-all cursor-pointer shadow-md
                        disabled:bg-[#dee2e6] disabled:text-[#adb5bd] disabled:cursor-not-allowed disabled:shadow-none
                      "
                    >
                      {txt.continueBtn}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── MOBILE STICKY BOTTOM BAR (Locked in place while scrolling) ── */}
      {currentStep < 4 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-[#e9ecef] px-4 py-2.5 shadow-[0_-4px_25px_rgba(0,0,0,0.12)]">
          {/* CASE 1: <= 1 room type (0 rooms or exactly 1 room type) -> No dropdown, show full info directly */}
          {selectedItems.length <= 1 ? (
            <div className="space-y-1.5 pb-2 mb-2 border-b border-[#f1f3f5] font-sans text-xs">
              <div className="flex items-center justify-between text-[11px] text-[#6c757d]">
                <span>
                  {formatDisplayDate(checkIn)} – {formatDisplayDate(checkOut)} ({txt.nightsSuffix(nights)})
                </span>
                <span className="text-[10px] text-[#868e96]">
                  {totalRoomsCount > 0
                    ? `${txt.stayRooms(totalRoomsCount)} • ${txt.stayGuests(adults + children)}`
                    : txt.mobileNoRoomSelected}
                </span>
              </div>
              {selectedItems.length === 1 ? (
                <div className="flex items-center justify-between text-xs font-sans">
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c99a2c] shrink-0" />
                    <span className="font-semibold text-[#1e2022] truncate">
                      {locale === "vi" ? selectedItems[0].room.meta?.nameVi : selectedItems[0].room.title}
                    </span>
                    <span className="text-[#6c757d] shrink-0 font-medium">
                      (x{selectedItems[0].qty})
                    </span>
                  </div>
                  <span className="font-bold text-[#c99a2c] shrink-0 ml-2">
                    {formatPrice(selectedItems[0].subtotal)}
                  </span>
                </div>
              ) : (
                <div className="text-[11px] text-[#adb5bd] italic">
                  {txt.mobileSelectRoomQty}
                </div>
              )}
            </div>
          ) : (
            /* CASE 2: >= 2 different room types -> Collapsible to save space, expand on click */
            <div className="pb-1.5 mb-2 border-b border-[#f1f3f5] font-sans">
              {!mobileSummaryOpen ? (
                /* Collapsed header with dropdown trigger */
                <button
                  type="button"
                  onClick={() => setMobileSummaryOpen(true)}
                  className="w-full flex items-center justify-between text-xs text-left cursor-pointer group py-0.5"
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c99a2c] shrink-0" />
                    <span className="font-semibold text-[#1e2022] truncate">
                      {txt.mobileRoomTypesCount(selectedItems.length, totalRoomsCount)}
                    </span>
                    <span className="text-[10px] text-[#6c757d] shrink-0">
                      • {txt.nightsSuffix(nights)}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#c99a2c] font-semibold shrink-0 ml-2 flex items-center gap-0.5 group-hover:underline">
                    {txt.detailsBtn}
                  </span>
                </button>
              ) : (
                /* Expanded list showing all room types */
                <div className="space-y-1.5 max-h-44 overflow-y-auto">
                  <div className="flex items-center justify-between text-[11px] text-[#6c757d]">
                    <span>
                      {formatDisplayDate(checkIn)} – {formatDisplayDate(checkOut)} ({txt.nightsSuffix(nights)})
                    </span>
                    <button
                      type="button"
                      onClick={() => setMobileSummaryOpen(false)}
                      className="text-[#c99a2c] font-semibold hover:underline text-[11px] flex items-center gap-0.5 cursor-pointer"
                    >
                      {txt.collapseBtn}
                    </button>
                  </div>
                  {selectedItems.map(({ room, qty, subtotal }) => (
                    <div key={room.id} className="flex items-center justify-between text-xs py-0.5">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c99a2c] shrink-0" />
                        <span className="font-medium text-[#1e2022] truncate">
                          {locale === "vi" ? room.meta?.nameVi : room.title}
                        </span>
                        <span className="text-[#6c757d] shrink-0">(x{qty})</span>
                      </div>
                      <span className="font-semibold text-[#c99a2c] shrink-0 ml-2">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Action row (Total Price + Stepper CTA Button) */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-serif text-base sm:text-lg font-bold text-[#c99a2c] block leading-tight">
                {formatPrice(totalPrice)}
              </span>
              <span className="text-[10px] text-[#6c757d] block">
                {totalRoomsCount > 0 ? txt.mobileTaxIncluded : txt.mobileNoRoomSelected}
              </span>
            </div>

            <div>
              {currentStep === 1 && (
                <button
                  type="button"
                  disabled={totalRoomsCount === 0}
                  onClick={() => {
                    setCurrentStep(2);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="
                    px-6 py-2.5 rounded-xl bg-[#c99a2c] text-white font-sans text-xs uppercase font-bold
                    hover:bg-[#a77b1b] transition-all disabled:bg-[#dee2e6] disabled:text-[#adb5bd]
                    shadow-xs cursor-pointer
                  "
                >
                  {txt.continueBtn}
                </button>
              )}

              {currentStep === 2 && (
                <button
                  type="button"
                  onClick={() => {
                    if (!fullName.trim()) {
                      setFormError(txt.errName);
                      return;
                    }
                    if (!phone.trim()) {
                      setFormError(txt.errPhone);
                      return;
                    }
                    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                      setFormError(txt.errEmail);
                      return;
                    }
                    setFormError("");
                    setCurrentStep(3);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#c99a2c] text-white font-sans text-xs uppercase font-bold hover:bg-[#a77b1b] shadow-xs cursor-pointer"
                >
                  {txt.proceedToPaymentBtn}
                </button>
              )}

              {currentStep === 3 && (
                <button
                  type="button"
                  disabled={isSubmitting || !agreedLegal}
                  onClick={handleSubmitBooking}
                  className="px-6 py-2.5 rounded-xl bg-[#c99a2c] text-white font-sans text-xs uppercase font-bold hover:bg-[#a77b1b] disabled:opacity-45 disabled:cursor-not-allowed shadow-xs cursor-pointer"
                >
                  {isSubmitting ? txt.confirmingBooking : txt.confirmReservationBtn}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── LEGAL DOCUMENT POPUP MODAL (Privacy Policy / Terms) ─────────── */}
      <LegalModal
        docType={legalModalDoc}
        onClose={() => setLegalModalDoc(null)}
      />

      {/* ── ROOM DETAIL MODAL (Gallery & Full Info) ───────────────────────── */}
      <AnimatePresence>
        {previewRoom && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewRoom(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#e9ecef] shadow-2xl z-10 overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#e9ecef]">
                <h3 className="font-serif text-lg font-bold text-[#1e2022]">
                  {locale === "vi" ? previewRoom.meta?.nameVi : previewRoom.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setPreviewRoom(null)}
                  className="w-7 h-7 rounded-full bg-[#f8f9fa] flex items-center justify-center text-sm text-[#6c757d] hover:text-[#1e2022] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
                {/* Gallery */}
                <div className="grid grid-cols-3 gap-2">
                  {(previewRoom.meta?.gallery || [previewRoom.meta?.image || "/images/rooms/studio/soho-studio-1.webp"]).map(
                    (src, idx) => (
                      <div key={idx} className="relative aspect-[4/3] rounded-lg overflow-hidden bg-black/10">
                        <Image src={src} alt="Room image" fill className="object-cover" />
                      </div>
                    )
                  )}
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#1e2022]">
                    {txt.modalFullAmenities}
                  </h4>
                  <ul className="grid grid-cols-2 gap-2 text-xs font-sans text-[#495057]">
                    {(ROOM_EXTRAS[previewRoom.meta?.key || "studio"]?.amenities || []).map(
                      (am, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{am}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

