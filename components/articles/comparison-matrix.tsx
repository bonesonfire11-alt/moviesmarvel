import { Scale } from "lucide-react";
import type { Article } from "@/data/articles";

export function ComparisonMatrix({ article }: { article: Article }) {
  if (!article.comparisonSubjects || !article.comparisonRows?.length) return null;
  const { left, right } = article.comparisonSubjects;
  return (
    <section className="mt-8 overflow-hidden rounded-xl border border-cyan-300/20 bg-cyan-300/[0.045]">
      <div className="border-b border-white/10 p-5">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-200"><Scale className="size-4" aria-hidden /> Decision matrix</p>
        <h2 className="mt-2 font-display text-2xl font-black text-white">Choose by fit, not abstract superiority</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-zinc-950/45 text-xs font-black uppercase tracking-[0.15em] text-zinc-400">
              <th className="px-5 py-4">Decision factor</th>
              <th className="px-5 py-4 text-cyan-200">{left}</th>
              <th className="px-5 py-4 text-amber-200">{right}</th>
            </tr>
          </thead>
          <tbody>
            {article.comparisonRows.map((row) => (
              <tr key={row.label} className="border-b border-white/10 align-top last:border-b-0">
                <th className="w-48 px-5 py-4 text-sm font-black text-white">{row.label}</th>
                <td className="px-5 py-4 leading-6 text-zinc-300">{row.left}</td>
                <td className="px-5 py-4 leading-6 text-zinc-300">{row.right}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
