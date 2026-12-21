import type { Metadata } from "next";
import { ChooseClient } from "@/components/choose-client";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Choose For Me",
  description: "Answer four practical questions and receive three curated movie or series recommendations based on MoviesMarvel editorial metadata.",
  alternates: { canonical: "/choose" },
};

export default function ChoosePage() {
  return (
    <>
      <PageHeader
        eyebrow="Choose for me"
        title="A practical decision tree, not fake personalization"
        description="Answer four questions about format, time, energy, and commitment. The results are deterministic editorial matches built from our curated recommendation metadata — no account, tracking profile, or pretend AI."
        crumbs={[{ label: "Home", href: "/" }, { label: "Choose for me" }]}
      />
      <Container className="py-10 sm:py-14">
        <ChooseClient />
      </Container>
    </>
  );
}
