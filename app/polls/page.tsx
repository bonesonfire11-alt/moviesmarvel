import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { PollsArchive } from "@/components/engage/polls-archive";

export const metadata: Metadata = {
  title: "Reader Polls — Every Question We've Asked",
  description:
    "The complete MoviesMarvel poll archive: every question we've put to readers, live results for open polls, and final verdicts for closed ones. Vote on what matters, defend it in the comments.",
  alternates: { canonical: "/polls" },
};

export const dynamic = "force-dynamic";

export default function PollsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reader verdicts"
        title="Polls"
        description="Every question we've asked the readership — active polls you can still vote on, and closed ones with their final verdicts. The crowd is often wrong. Prove it otherwise."
      />
      <Section>
        <Container>
          <PollsArchive />
        </Container>
      </Section>
    </>
  );
}
