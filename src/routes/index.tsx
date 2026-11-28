import { createFileRoute, Link } from "@tanstack/react-router";
import { levels } from "@/data/levels";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fala Comigo — Conversação em Português Europeu" },
      { name: "description", content: "5 níveis e 250 frases reais de português europeu com áudio e exercícios." },
      { property: "og:title", content: "Fala Comigo — Conversação em Português Europeu" },
      { property: "og:description", content: "5 níveis e 250 frases reais de português europeu com áudio e exercícios." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <header className="azulejo border-b-4 border-primary">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Português de Portugal</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-foreground sm:text-7xl">Fala Comigo.</h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">Cinco níveis, 250 frases de situações reais. Ouça, repita e treine até soar natural.</p>
        </div>
      </header>
      <section className="mx-auto grid max-w-5xl gap-5 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {levels.map((l) => (
          <Link key={l.id} to="/nivel/$id" params={{ id: String(l.id) }} className="group rounded-2xl border-2 border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-[var(--shadow-tile)]">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-5xl text-primary">{l.id}</span>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">{l.cefr}</span>
            </div>
            <h2 className="mt-4 font-display text-2xl text-foreground">{l.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{l.description}</p>
            <p className="mt-4 text-sm font-semibold text-primary">{l.phrases.length} frases →</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
