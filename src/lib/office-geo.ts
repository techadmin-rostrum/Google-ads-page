export type OfficeId = "delhi" | "dubai" | "hong-kong";

const OFFICES: { id: OfficeId; lat: number; lon: number }[] = [
  { id: "delhi", lat: 28.6289, lon: 77.2195 },
  { id: "dubai", lat: 25.1851, lon: 55.272 },
  { id: "hong-kong", lat: 22.2783, lon: 114.182 },
];

const COUNTRY_OFFICE: Record<string, OfficeId> = {
  IN: "delhi",
  AE: "dubai",
  HK: "hong-kong",
  MO: "hong-kong",
};

const TIMEZONE_OFFICE: Record<string, OfficeId> = {
  "Asia/Kolkata": "delhi",
  "Asia/Calcutta": "delhi",
  "Asia/Dubai": "dubai",
  "Asia/Hong_Kong": "hong-kong",
};

type GeoResult = {
  countryCode?: string;
  latitude?: number;
  longitude?: number;
};

function toNumber(value: unknown) {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function officeFromCountry(countryCode?: string): OfficeId | null {
  if (!countryCode) return null;
  return COUNTRY_OFFICE[countryCode.toUpperCase()] ?? null;
}

export function officeFromCoords(latitude?: number, longitude?: number): OfficeId | null {
  if (latitude == null || longitude == null) return null;

  return OFFICES.reduce((nearest, office) => {
    const next = distanceKm(latitude, longitude, office.lat, office.lon);
    const current = distanceKm(latitude, longitude, nearest.lat, nearest.lon);
    return next < current ? office : nearest;
  }).id;
}

export function officeFromTimezone(timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone): OfficeId | null {
  return TIMEZONE_OFFICE[timeZone] ?? null;
}

export function officeFromGeo(geo: GeoResult): OfficeId | null {
  return officeFromCountry(geo.countryCode) ?? officeFromCoords(geo.latitude, geo.longitude);
}

async function readJson(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Geo lookup failed: ${response.status}`);
  return response.json() as Promise<Record<string, unknown>>;
}

async function lookupIpWho(signal: AbortSignal): Promise<GeoResult> {
  const data = await readJson("https://ipwho.is/", signal);
  if (data.success === false) throw new Error("ipwho lookup failed");
  return {
    countryCode: typeof data.country_code === "string" ? data.country_code : undefined,
    latitude: toNumber(data.latitude),
    longitude: toNumber(data.longitude),
  };
}

async function lookupGeoJs(signal: AbortSignal): Promise<GeoResult> {
  const data = await readJson("https://get.geojs.io/v1/ip/geo.json", signal);
  return {
    countryCode: typeof data.country_code === "string" ? data.country_code : undefined,
    latitude: toNumber(data.latitude),
    longitude: toNumber(data.longitude),
  };
}

export async function detectOfficeFromIp(signal: AbortSignal): Promise<OfficeId | null> {
  for (const lookup of [lookupIpWho, lookupGeoJs]) {
    try {
      const office = officeFromGeo(await lookup(signal));
      if (office) return office;
    } catch {
      if (signal.aborted) return null;
    }
  }

  return null;
}
