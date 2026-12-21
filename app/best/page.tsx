import type { Metadata } from "next";
import { TypeHub } from "@/components/type-hub";

export const metadata: Metadata = {
  title: "Best Movies & Ranked Guides",
  description: "Curated best-movie roundups and ranked guides organized by genre, mood, craft, and viewing value.",
  alternates: { canonical: "/best" },
};

export default function BestPage() {
  return <TypeHub type="roundup" title="Best Movies & Ranked Guides" description="Curated recommendations designed to help you choose what is actually worth your time." />;
}
