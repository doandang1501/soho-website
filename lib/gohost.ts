/**
 * GoHost PMS API Integration Service
 * Runs server-side (Vercel Serverless Functions / Route Handlers)
 */

export const GOHOST_CONFIG = {
  baseUrl: process.env.GOHOST_API_BASE_URL || "https://platform.gohost.vn/pms/api/public/v1",
  apiKey: process.env.GOHOST_API_KEY || "",
  apiSecret: process.env.GOHOST_API_SECRET || "",
  propertyId: process.env.GOHOST_PROPERTY_ID || "319b2a80-91a1-4ba6-9345-98aa3d03182d",
  bookingSource: process.env.GOHOST_DEFAULT_BOOKING_SOURCE || "website",
};

export interface GoHostRoomMeta {
  key: "studio" | "twobed" | "threebed";
  nameVi: string;
  nameEn: string;
  nameZh: string;
  image: string;
  gallery: string[];
  detailHref: string;
  maxOccupancy: number;
}

export const ROOM_METADATA_MAP: Record<string, GoHostRoomMeta> = {
  "14f423dc-cd6a-4c0a-a43f-4643ef3f1b87": {
    key: "studio",
    nameVi: "Studio Căn Hộ",
    nameEn: "Studio Apartment",
    nameZh: "单间公寓",
    image: "/images/rooms/studio/soho-studio-1.webp",
    gallery: [
      "/images/rooms/studio/soho-studio-1.webp",
      "/images/rooms/studio/soho-studio-2.webp",
      "/images/rooms/studio/soho-studio-3.webp",
      "/images/rooms/studio/soho-studio-4.webp",
      "/images/rooms/studio/soho-studio-5.webp",
      "/images/rooms/studio/soho-studio-6.webp",
      "/images/rooms/studio/soho-studio-7.webp",
      "/images/rooms/studio/soho-studio-8.webp",
      "/images/rooms/studio/soho-studio-9.webp",
      "/images/rooms/studio/soho-studio-10.webp",
      "/images/rooms/studio/soho-studio-11.webp",
    ],
    detailHref: "/studio",
    maxOccupancy: 3,
  },
  "112eec22-8d8c-40ee-bfc6-ccc6aa967b4b": {
    key: "twobed",
    nameVi: "Căn Hộ 2 Phòng Ngủ",
    nameEn: "2-Bedroom Apartment",
    nameZh: "两居室公寓",
    image: "/images/rooms/2-bedroom/soho-2-bedroom-1.webp",
    gallery: [
      "/images/rooms/2-bedroom/soho-2-bedroom-1.webp",
      "/images/rooms/2-bedroom/soho-2-bedroom-2.webp",
      "/images/rooms/2-bedroom/soho-2-bedroom-3.webp",
      "/images/rooms/2-bedroom/soho-2-bedroom-4.webp",
      "/images/rooms/2-bedroom/soho-2-bedroom-5.webp",
    ],
    detailHref: "/2-bedroom",
    maxOccupancy: 6,
  },
  "00a9103a-3daf-4926-9313-d2c908d05be6": {
    key: "threebed",
    nameVi: "Căn Hộ 3 Phòng Ngủ",
    nameEn: "3-Bedroom Apartment",
    nameZh: "三居室公寓",
    image: "/images/rooms/3-bedroom/soho-3-bedroom-1.webp",
    gallery: [
      "/images/rooms/3-bedroom/soho-3-bedroom-1.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-2.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-3.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-4.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-5.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-6.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-7.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-8.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-9.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-10.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-11.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-12.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-13.webp",
      "/images/rooms/3-bedroom/soho-3-bedroom-14.webp",
    ],
    detailHref: "/3-bedroom",
    maxOccupancy: 8,
  },
};

export interface DayBreakdown {
  day: string;
  price: number;
}

export interface RatePlan {
  id: string;
  is_default: boolean;
  title: string;
  currency: string;
  sell_mode: string;
  has_breakfast: boolean;
  days_breakdown: DayBreakdown[];
  estimated_total_price: number;
}

export interface AvailableRoomType {
  id: string;
  title: string;
  quantity: number;
  occ_adults: number;
  occ_children: number;
  occ_infants: number;
  rate_plans: RatePlan[];
  meta?: GoHostRoomMeta;
}

export interface CheckAvailabilityParams {
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  adults?: number;
  children?: number;
}

export interface CustomerPayload {
  name: string;
  phone?: string;
  email?: string;
  country?: string;
}

export interface BookingRoomInput {
  roomTypeId: string;
  ratePlanId?: string;
  estimatedPrice?: number;
  daysBreakdown?: DayBreakdown[];
  occupancyAdults?: number;
}

export interface CreateBookingParams {
  checkIn: string;
  checkOut: string;
  roomTypeId?: string;
  ratePlanId?: string;
  rooms?: BookingRoomInput[];
  adults: number;
  children?: number;
  customer: CustomerPayload;
  notes?: string;
  estimatedPrice?: number;
  daysBreakdown?: DayBreakdown[];
  autoCancel?: boolean;
  arrivalHour?: string;
}

function getAuthHeader(): string {
  const key = GOHOST_CONFIG.apiKey;
  const secret = GOHOST_CONFIG.apiSecret;
  return `Bearer ${key}:${secret}`;
}

/**
 * Fetch available room types and dynamic rates from GoHost PMS
 */
export async function fetchRoomAvailability(params: CheckAvailabilityParams): Promise<AvailableRoomType[]> {
  const { checkIn, checkOut, adults = 1, children = 0 } = params;

  const searchParams = new URLSearchParams({
    checkin_date: checkIn,
    checkout_date: checkOut,
  });

  // Per GoHost engineering recommendation:
  // Use /room_types (which returns all room types with raw quantity & occ_adults without single-room occupancy filtering)
  // so the website can support both same-type multi-room and cross-type mixed-room combinations.
  const url = `${GOHOST_CONFIG.baseUrl}/properties/${GOHOST_CONFIG.propertyId}/room_types?${searchParams.toString()}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: getAuthHeader(),
      Accept: "application/json",
      "User-Agent": "Soho-Website/1.0",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`GoHost Availability API error: ${res.status} - ${errorText}`);
  }

  const json = await res.json();
  const rawList = json.data || [];

  const availableRooms: AvailableRoomType[] = rawList
    .map((item: { room_types: AvailableRoomType }) => {
      const room = item.room_types;

      // Filter and prioritize rate plans:
      // Priority 1: Direct rate plan whose title matches "WEB" (case-insensitive)
      // Priority 2: Exclude OTA rate plans (Google Hotel, Trip B2B, Expedia, Agoda B2B)
      // Priority 3: Fallback to existing direct rate plans
      let sortedRatePlans = room.rate_plans || [];
      if (sortedRatePlans.length > 0) {
        const webPlan = sortedRatePlans.find(
          (rp) => rp.title && rp.title.trim().toUpperCase() === "WEB"
        );
        if (webPlan) {
          // If WEB rate plan is present, put it first as the default target rate plan
          sortedRatePlans = [
            webPlan,
            ...sortedRatePlans.filter((rp) => rp.id !== webPlan.id),
          ];
        } else {
          // Filter out OTA rate plans as requested
          const filteredNonOta = sortedRatePlans.filter((rp) => {
            const titleUpper = (rp.title || "").toUpperCase();
            return (
              !titleUpper.includes("GOOGLE") &&
              !titleUpper.includes("TRIP") &&
              !titleUpper.includes("EXPEDIA") &&
              !titleUpper.includes("AGODA")
            );
          });
          if (filteredNonOta.length > 0) {
            sortedRatePlans = filteredNonOta;
          }
        }
      }

      return {
        ...room,
        rate_plans: sortedRatePlans,
        meta: ROOM_METADATA_MAP[room.id] || {
          key: "studio",
          nameVi: room.title,
          nameEn: room.title,
          nameZh: room.title,
          image: "/images/rooms/studio/soho-studio-1.webp",
          gallery: [],
          detailHref: "/rooms",
          maxOccupancy: room.occ_adults,
        },
      };
    })
    .filter((room: AvailableRoomType) => room.quantity > 0);

  // Check total combined capacity across all available room types
  const totalGuests = adults + children;
  const totalAvailableCapacity = availableRooms.reduce(
    (sum, room) => sum + room.quantity * (room.meta?.maxOccupancy || room.occ_adults || 1),
    0
  );

  if (totalAvailableCapacity < totalGuests) {
    return [];
  }

  return availableRooms;
}

/**
 * Create a new booking directly on GoHost PMS
 */
export async function createGoHostBooking(params: CreateBookingParams) {
  const {
    checkIn,
    checkOut,
    roomTypeId,
    ratePlanId,
    rooms,
    adults,
    children = 0,
    customer,
    notes,
    estimatedPrice,
    daysBreakdown,
    autoCancel = false,
    arrivalHour,
  } = params;

  const url = `${GOHOST_CONFIG.baseUrl}/properties/${GOHOST_CONFIG.propertyId}/bookings`;

  const buildRoomPayload = (r: BookingRoomInput) => {
    const item: any = {
      room_type_id: r.roomTypeId,
    };
    if (r.ratePlanId) item.rate_plan_id = r.ratePlanId;
    if (r.daysBreakdown && r.daysBreakdown.length > 0) {
      item.days_breakdown = r.daysBreakdown;
    } else if (r.estimatedPrice) {
      item.default_rate = r.estimatedPrice;
    }
    if (typeof r.occupancyAdults === "number" && r.occupancyAdults >= 1) {
      item.occupancy_adults = r.occupancyAdults;
    }
    return item;
  };

  const bookingRoomsList =
    rooms && rooms.length > 0
      ? rooms.map(buildRoomPayload)
      : [
          buildRoomPayload({
            roomTypeId: roomTypeId || "",
            ratePlanId,
            estimatedPrice,
            daysBreakdown,
          }),
        ];

  const payload: any = {
    checkin_date: checkIn,
    checkout_date: checkOut,
    source_name: GOHOST_CONFIG.bookingSource,
    customer: {
      name: customer.name.trim(),
      phone: customer.phone ? customer.phone.trim() : null,
      email: customer.email ? customer.email.trim() : null,
      country: customer.country ? customer.country.trim().toUpperCase() : null,
    },
    booking_rooms: bookingRoomsList,
    occupancy_adults: adults,
    occupancy_children: children,
    payment_collect: "property",
    auto_cancel: autoCancel,
    currency: "VND",
    notes: notes ? notes.trim() : "Đặt phòng trực tiếp từ website SOHO (Thanh toán tại quầy)",
  };

  if (arrivalHour) {
    payload.arrival_hour = arrivalHour;
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: getAuthHeader(),
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "Soho-Website/1.0",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const responseBody = await res.json().catch(() => null);

  if (!res.ok) {
    const errorMsg =
      responseBody?.message ||
      (responseBody?.errors ? JSON.stringify(responseBody.errors) : `HTTP ${res.status}`);
    throw new Error(errorMsg);
  }

  return responseBody.data;
}
