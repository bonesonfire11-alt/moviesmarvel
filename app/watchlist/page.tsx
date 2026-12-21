import type { Metadata } from "next";
import { WatchlistClient } from "@/components/watchlist/watchlist-client";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Your Watchlist",
  description: "A privacy-friendly local MoviesMarvel watchlist stored in your browser without accounts or fake social data.",
  alternates: { canonical: "/watchlist" },
  robots: { index: false, follow: true },
};

export default function WatchlistPage() {
  return (
    <>
      <PageHeader
        eyebrow="Local watchlist"
        title="Your saved movies and series"
        description="A privacy-friendly watchlist stored locally in this browser. No account is required, no reader counts are invented, and nothing is presented as synced across devices."
        crumbs={[{ label: "Home", href: "/" }, { label: "Watchlist" }]}
      />
      <Container className="py-10 sm:py-14">
        <WatchlistClient />
      </Container>
    </>
  );
}
