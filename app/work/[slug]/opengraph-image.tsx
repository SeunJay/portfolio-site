import { notFound } from "next/navigation";
import { previewImage, previewSize } from "@/lib/preview-image";
import { profile } from "@/lib/profile";
import { caseStudies } from "@/lib/projects";

export const alt = `Case study by ${profile.name}`;
export const size = previewSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) notFound();

  return previewImage({
    label: `${profile.name}, case study`,
    title: project.title,
    text: project.summary,
  });
}
