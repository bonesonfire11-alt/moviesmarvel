import type { Metadata } from "next";
import { TypeHub } from "@/components/type-hub";

export const metadata: Metadata = {
  title: "Movie & TV Comparisons",
  description: "Head-to-head editorial comparisons that explain which film or series is the better fit for your time, mood, and viewing priorities.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return <TypeHub type="comparison" title="Movie & TV Comparisons" description="Practical head-to-head guidance: not which title is abstractly better, but which one is the better choice for you." />;
}
