import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-black uppercase tracking-[0.22em] text-amber-300">404</p>
      <h1 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">This reel is missing.</h1>
      <p className="mx-auto mt-4 max-w-xl text-zinc-400">The page you requested does not exist or may have been moved.</p>
      <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-amber-400 px-5 text-sm font-black text-zinc-950 hover:bg-amber-300">
        Return home
      </Link>
    </Container>
  );
}
