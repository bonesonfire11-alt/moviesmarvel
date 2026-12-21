import type { Metadata } from "next";
import { TypeHub } from "@/components/type-hub";

export const metadata: Metadata = {
  title: "Movie Viewing Guides",
  description: "Practical guides for choosing movies, understanding directors, exploring genres, and planning what to watch next.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return <TypeHub type="guide" title="Movie Viewing Guides" description="Practical viewing paths, recommendation systems, and reader-first guidance for better movie nights." />;
}
