import type { Metadata } from "next";
import { TypeHub } from "@/components/type-hub";

export const metadata: Metadata = {
  title: "Movie Reviews",
  description: "Original MoviesMarvel film reviews with clear verdicts, category-aware criticism, pros, cons, and editorial scores.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return <TypeHub type="review" title="Movie Reviews" description="Independent criticism that prioritizes craft, context, honest limitations, and a clear bottom line." />;
}
