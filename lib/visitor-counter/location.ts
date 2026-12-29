export interface VisitorEventLocation {
  city: string | null;
  region: string | null;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
}

export function readVisitorLocation(headers: Headers): VisitorEventLocation {
  const text = (name: string) => headers.get(name)?.trim().slice(0, 160) || null;
  const coordinate = (name: string, min: number, max: number) => {
    const raw = headers.get(name)?.trim();
    if (!raw) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= min && value <= max ? value : null;
  };

  return {
    city: text("x-vercel-ip-city"),
    region: text("x-vercel-ip-country-region"),
    country: text("x-vercel-ip-country"),
    latitude: coordinate("x-vercel-ip-latitude", -90, 90),
    longitude: coordinate("x-vercel-ip-longitude", -180, 180),
  };
}
