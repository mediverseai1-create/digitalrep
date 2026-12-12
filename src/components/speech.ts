export type Turn = { role: "user" | "agent"; text: string };

export function speak(text: string, lang = "en-US") {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  speechSynthesis.speak(u);
}

type Recognition = { lang: string; onresult: (e: { results: { [i: number]: { [i: number]: { transcript: string } } } }) => void; onerror: () => void; start: () => void };

export function listen(lang: string, onText: (t: string) => void, onError: () => void) {
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  const R = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!R) return onError();
  const r = new R();
  r.lang = lang;
  r.onresult = (e) => onText(e.results[0][0].transcript);
  r.onerror = onError;
  r.start();
}
