import { useState } from "react";
import type { Phrase } from "@/data/levels";
import { speak } from "@/lib/speech";

type Mode = "ouvir" | "completar" | "traduzir";
type Q = { phrase: Phrase; options: string[]; blank?: { shown: string; answer: string } };

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");

function makeQuestions(phrases: Phrase[], mode: Mode): Q[] {
  return shuffle(phrases).slice(0, 10).map((phrase) => {
    const others = shuffle(phrases.filter((p) => p !== phrase)).slice(0, 3).map((p) => p.pt);
    const q: Q = { phrase, options: shuffle([phrase.pt, ...others]) };
    if (mode === "completar") {
      const words = phrase.pt.split(" ");
      const candidates = words.map((w, i) => [w, i] as const).filter(([w]) => norm(w).length >= 3);
      const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? [words[0] ?? "", 0];
      const answer = pick[0].replace(/[.,!?…]/g, "");
      const shown = words.map((w, i) => (i === pick[1] ? w.replace(answer, "_____") : w)).join(" ");
      q.blank = { shown, answer };
    }
    return q;
  });
}

const modes: { id: Mode; label: string; hint: string }[] = [
  { id: "ouvir", label: "Ouvir e escolher", hint: "Ouça a frase e escolha a correta." },
  { id: "completar", label: "Completar", hint: "Escreva a palavra que falta." },
  { id: "traduzir", label: "Traduzir", hint: "Escolha a frase em português que corresponde." },
];

export function Practice({ phrases }: { phrases: Phrase[] }) {
  const [mode, setMode] = useState<Mode>("ouvir");
  const [qs, setQs] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<string | null>(null);
  const [typed, setTyped] = useState("");

  const start = (m: Mode) => {
    setMode(m); const list = makeQuestions(phrases, m); setQs(list); setI(0); setScore(0); setAnswered(null); setTyped("");
    if (m === "ouvir" && list[0]) speak(list[0].phrase.pt);
  };
  const next = () => {
    if (!qs) return;
    const n = i + 1; setI(n); setAnswered(null); setTyped("");
    const q = qs[n]; if (mode === "ouvir" && q) speak(q.phrase.pt);
  };
  const answer = (val: string, correct: boolean) => { if (answered) return; setAnswered(val); if (correct) setScore((s) => s + 1); };

  if (!qs) {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        {modes.map((m) => (
          <button key={m.id} onClick={() => start(m.id)} className="rounded-2xl border-2 border-border bg-card p-6 text-left transition hover:border-primary hover:shadow-[var(--shadow-tile)]">
            <div className="font-display text-xl text-foreground">{m.label}</div>
            <p className="mt-2 text-sm text-muted-foreground">{m.hint}</p>
            <p className="mt-4 text-sm font-semibold text-primary">10 perguntas →</p>
          </button>
        ))}
      </div>
    );
  }

  const q = qs[i];
  if (!q) {
    return (
      <div className="rounded-2xl border-2 border-border bg-card p-10 text-center">
        <p className="font-display text-5xl text-primary">{score}/10</p>
        <p className="mt-3 text-muted-foreground">{score >= 8 ? "Excelente! Está a ir muito bem." : score >= 5 ? "Bom trabalho, continue a praticar." : "Não desista — repita o exercício."}</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => start(mode)} className="rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground">Repetir</button>
          <button onClick={() => setQs(null)} className="rounded-full border-2 border-border px-5 py-2 font-semibold text-foreground">Outro exercício</button>
        </div>
      </div>
    );
  }

  const correctTyped = q.blank && norm(typed) === norm(q.blank.answer);
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between text-sm text-muted-foreground">
        <span>{modes.find((m) => m.id === mode)?.label} · {i + 1}/10</span>
        <span>Pontos: {score}</span>
      </div>
      {mode === "ouvir" && (
        <button onClick={() => speak(q.phrase.pt)} className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">🔊 Ouvir outra vez</button>
      )}
      {mode === "traduzir" && <p className="mb-6 font-display text-2xl text-foreground">“{q.phrase.en}”</p>}
      {mode === "completar" && q.blank ? (
        <form onSubmit={(e) => { e.preventDefault(); answer(typed, !!correctTyped); }}>
          <p className="mb-2 font-display text-2xl text-foreground">{q.blank.shown}</p>
          <p className="mb-4 text-sm text-muted-foreground">{q.phrase.en}</p>
          <div className="flex gap-2">
            <input aria-label="Palavra em falta" value={typed} onChange={(e) => setTyped(e.target.value)} disabled={!!answered} className="min-w-0 flex-1 rounded-xl border-2 border-input bg-background px-4 py-2 text-foreground" />
            <button type="submit" disabled={!!answered || !typed} className="shrink-0 rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-50">Verificar</button>
          </div>
          {answered && <p className={`mt-3 font-semibold ${correctTyped ? "text-success" : "text-destructive"}`}>{correctTyped ? "Correto!" : `Resposta: ${q.blank.answer}`}</p>}
        </form>
      ) : (
        <div className="grid gap-3">
          {q.options.map((o) => {
            const isRight = o === q.phrase.pt;
            const state = !answered ? "border-border hover:border-primary" : isRight ? "border-success bg-success/10" : o === answered ? "border-destructive bg-destructive/10" : "border-border opacity-60";
            return <button key={o} onClick={() => answer(o, isRight)} className={`rounded-xl border-2 px-4 py-3 text-left text-foreground transition ${state}`}>{o}</button>;
          })}
        </div>
      )}
      {answered && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button onClick={() => speak(q.phrase.pt)} className="text-sm font-semibold text-primary">🔊 {q.phrase.pt}</button>
          <button onClick={next} className="rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground">{i === 9 ? "Ver resultado" : "Seguinte"}</button>
        </div>
      )}
    </div>
  );
}
