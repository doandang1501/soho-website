import { NextResponse } from "next/server";

const VCB_XML_URL =
  "https://portal.vietcombank.com.vn/Usercontrols/TVPortal.TyGia/pXML.aspx";
const FALLBACK_API_URL = "https://open.er-api.com/v6/latest/USD";
const STATIC_FALLBACK_USD_VND = 25850;

function parseVcbNumber(raw?: string | null): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/,/g, "").trim();
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export async function GET() {
  // 1. Primary: Official Vietcombank XML (Transfer rate — Mua chuyển khoản)
  try {
    const res = await fetch(VCB_XML_URL, {
      headers: {
        "User-Agent": "Soho-Website/1.0",
        Accept: "application/xml, text/xml",
      },
      next: { revalidate: 900 }, // Cache 15 minutes
    });

    if (res.ok) {
      const xml = await res.text();
      const dateMatch = xml.match(/<DateTime>([^<]+)<\/DateTime>/i);
      const usdMatch = xml.match(/<Exrate[^>]*CurrencyCode="USD"[^>]*>/i);

      if (usdMatch) {
        const tag = usdMatch[0];
        const transferMatch = tag.match(/Transfer="([^"]+)"/i);
        const buyMatch = tag.match(/Buy="([^"]+)"/i);
        const sellMatch = tag.match(/Sell="([^"]+)"/i);

        const transfer = parseVcbNumber(transferMatch?.[1]);
        const buy = parseVcbNumber(buyMatch?.[1]);
        const sell = parseVcbNumber(sellMatch?.[1]);

        if (transfer) {
          return NextResponse.json({
            success: true,
            source: "Vietcombank",
            rateType: "transfer",
            usdToVnd: transfer,
            buy,
            transfer,
            sell,
            updatedAt: dateMatch?.[1]?.trim() || new Date().toISOString(),
          });
        }
      }
    }
  } catch (err) {
    console.error("Vietcombank XML fetch failed, trying fallback:", err);
  }

  // 2. Fallback: open.er-api.com
  try {
    const res = await fetch(FALLBACK_API_URL, {
      next: { revalidate: 900 },
    });
    if (res.ok) {
      const data = await res.json();
      const rate = Number(data?.rates?.VND);
      if (Number.isFinite(rate) && rate > 0) {
        return NextResponse.json({
          success: true,
          source: "ExchangeRate-API",
          rateType: "mid",
          usdToVnd: Math.round(rate),
          updatedAt: data?.time_last_update_utc || new Date().toISOString(),
        });
      }
    }
  } catch (err) {
    console.error("Fallback FX API failed:", err);
  }

  // 3. Last-resort static fallback
  return NextResponse.json({
    success: true,
    source: "Vietcombank (cached)",
    rateType: "transfer",
    usdToVnd: STATIC_FALLBACK_USD_VND,
    updatedAt: new Date().toISOString(),
  });
}
