import { siteConfig } from "@/config/site";
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const runtime = "nodejs";
export const alt = siteConfig.meta.ogImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const artwork = await readFile(
    path.join(process.cwd(), "public/images/og/shrey.svg"),
  );

  const image = await sharp(artwork).png().toBuffer();
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": contentType },
  });
}
