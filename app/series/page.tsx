import type { Metadata } from "next";
import { SeriesCard } from "@/components/cards/series-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { getSeries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Web Series & TV Shows",
  description: "A curated MoviesMarvel guide to acclaimed and popular web series, streaming shows, limited series, and television classics.",
  alternates: { canonical: "/series" },
};

export default function SeriesPage() {
  const items = getSeries();
  return (
    <>
      <PageHeader
        title="Web Series & TV Shows"
        description="A selective guide to series worth prioritizing — from all-time television classics to streaming-era phenomena. Entries are curated locally with original editorial context."
        crumbs={[{ label: "Home", href: "/" }, { label: "Series" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => <SeriesCard key={item.slug} item={item} />)}
        </div>
      </Container>
    </>
  );
}
