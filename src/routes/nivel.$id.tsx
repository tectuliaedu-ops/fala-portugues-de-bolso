import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { levels } from "@/data/levels";
import { speak } from "@/lib/speech";
import { Practice } from "@/components/Practice";

export const Route = createFileRoute("/nivel/$id")({
  loader: ({ params }) => {
    const level = levels.find((l) => String(l.id) === params.id);
    if (!level) throw notFound();
    return { id: level.id };
  },
  head: ({ loaderData }) => {
    const l = levels.find((x) => x.id === loaderData?.id);
    const title = l ? `Nível ${l.id}: ${l.name} — Fala Comigo` : "Nível — Fala Comigo";
    const desc = l ? `${l.description} 50 frases com áudio e exercícios.` : "Frases de português europeu.";
    return { meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  notFoundComponent: () => <div className="p-10 text-center">Nível não encontrado. <Link to="/" className="text-primary underline">Voltar</Link></div>,
  errorComponent: () => <div className="p-10 text-center">Ocorreu um erro. <Link to="/" className="text-primary underline">Voltar</Link></div>,
  component: LevelPage,
});

function LevelPage() {
  const { id } = Route.useLoaderData();
  const level = levels.find((l) => l.id === id)!;
  const [tab, setTab] = useState<"frases" | "treino">("frases");
  const [slow, setSlow] = useState(false);
  const [showEn, setShowEn] = useState(true);
  const situations = [...new Set(level.phrases.map((p) => p.situation))];

  return (
    <main className="min-h-screen bg-background">
      <header className="azulejo border-b-4 border-primary">
        <div className="mx-auto max-w-4xl px-6 py-10">
          <Link to="/" className="text-sm font-semibold text-primary">← Todos os níveis</Link>
          <div className="mt-4 flex items-baseline gap-4">
            <span className="font-display text-6xl text-primary">{level.id}</span>
            <div className="min-w-0">
              <h1 className="font-display text-4xl text-foreground">{level.name}</h1>
              <p className="text-muted-foreground">{level.cefr} · {level.description}</p>
            </div>
          </div>
          <div className="mt-8 inline-flex rounded-full border-2 border-primary bg-card p-1" role="tablist">
            {(["frases", "treino"] as const).map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm font-semibold ${tab === t ? "bg-primary text-primary-foreground" : "text-foreground"}`}>
                {t === "frases" ? "Frases" : "Treino"}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-6 py-10">
        {tab === "treino" ? <Practice phrases={level.phrases} /> : (
          <>
            <div className="mb-6 flex flex-wrap gap-4 text-sm text-foreground">
              <label className="flex items-center gap-2"><input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} /> Áudio lento</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={showEn} onChange={(e) => setShowEn(e.target.checked)} /> Mostrar tradução</label>
            </div>
            {situations.map((s) => (
              <section key={s} className="mb-10">
                <h2 className="mb-3 font-display text-2xl text-foreground">{s}</h2>
                <ul className="divide-y divide-border overflow-hidden rounded-2xl border-2 border-border bg-card">
                  {level.phrases.filter((p) => p.situation === s).map((p) => (
                    <li key={p.pt} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-4">
                      <div className="min-w-0">
                        <p className="text-lg text-foreground">{p.pt}</p>
                        {showEn && <p className="text-sm text-muted-foreground">{p.en}</p>}
                      </div>
                      <button aria-label={`Ouvir: ${p.pt}`} onClick={() => speak(p.pt, slow ? 0.6 : 0.9)} className="shrink-0 rounded-full bg-accent px-3 py-2 text-accent-foreground transition hover:bg-primary hover:text-primary-foreground">🔊</button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}
      </div>
    </main>
  );
}
