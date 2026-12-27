import { previewImage, previewSize } from "@/lib/preview-image";
import { profile } from "@/lib/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = previewSize;
export const contentType = "image/png";

export default function Image() {
  return previewImage({
    label: profile.name,
    title: profile.headline.lead,
    accent: profile.headline.accent,
    text: `${profile.role}. ${profile.city}.`,
  });
}
