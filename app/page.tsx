import { readdirSync } from "node:fs";
import path from "node:path";
import Experience from "@/components/Experience";
import { wedding } from "@/content/wedding";

// Every picture dropped into public/photos is shown in the gallery, in name order.
function engagementPhotos() {
  const base = process.env.PAGES_BASE_PATH || "";
  try {
    return readdirSync(path.join(process.cwd(), "public", "photos"))
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `${base}/photos/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}

export default function Home() {
  return <Experience w={wedding} photos={engagementPhotos()} />;
}
