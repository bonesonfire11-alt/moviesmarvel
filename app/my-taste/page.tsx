import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { TasteProfile } from "@/components/personal/taste-profile";
import { getMovies, getSeries } from "@/lib/content";

export const metadata: Metadata = {
  title: "My Taste — Your Personal Ratings Profile",
  description:
    "A private taste profile built entirely from the ratings you've given on MoviesMarvel: your genres, your harshest and most generous calls, and where you diverge from every other reader. No account needed.",
  alternates: { canonical: "/my-taste" },
  robots: { index: false },
};

export default function MyTastePage() {
  return (
    <>
      <PageHeader
        eyebrow="Personal"
        title="My taste"
        description="Everything on this page is computed from your own ratings on this device — no account, no email, no tracking beyond the stars you've already given. Rate more titles and the profile sharpens."
      />
      <Section>
        <Container>
          <TasteProfile movies={getMovies()} series={getSeries()} />
        </Container>
      </Section>
    </>
  );
}
