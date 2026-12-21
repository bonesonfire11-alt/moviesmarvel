import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export function StaticPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} description={description} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <Container className="max-w-4xl py-10 sm:py-14">{children}</Container>
    </>
  );
}

export function StaticSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-10 first:mt-0 scroll-mt-24">
      <h2 className="font-display text-2xl font-black text-white">{title}</h2>
      <div className="mt-4 space-y-4 text-[1rem] leading-8 text-zinc-300 [&_li]:leading-8 [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-6">{children}</div>
    </section>
  );
}
