import { CONTENT } from "@/lib/data";
import { OG_SIZE, renderOgImage } from "@/lib/seo";

export const alt = CONTENT.pt.meta.title;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("pt");
}
