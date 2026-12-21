import type { Metadata } from "next";
import { TitleFilterGrid } from "@/components/title-filter-grid";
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
        <TitleFilterGrid kind="series" items={items} />
      </Container>
    </>
  );
}
