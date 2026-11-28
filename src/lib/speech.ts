export function speak(text: string, rate = 0.9) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "pt-PT";
  const voices = synth.getVoices();
  const v = voices.find((x) => x.lang === "pt-PT" || x.lang === "pt_PT") ?? voices.find((x) => x.lang.startsWith("pt"));
  if (v) u.voice = v;
  u.rate = rate;
  synth.speak(u);
  return true;
}
