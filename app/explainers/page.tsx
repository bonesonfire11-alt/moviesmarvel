import type { Metadata } from "next";
import { TypeHub } from "@/components/type-hub";

export const metadata: Metadata = {
  title: "Movie Explainers",
  description: "Spoiler-filled ending explainers, story analysis, character breakdowns, and interpretation guides.",
  alternates: { canonical: "/explainers" },
};

export default function ExplainersPage() {
  return <TypeHub type="explainer" title="Movie Explainers" description="Clearly labeled spoiler analysis for endings, themes, characters, and confusing final scenes." />;
}
