import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { author } from "@/lib/author";

/**
 * Newsletter signup — the theme's typewriter input. The placeholder cycles
 * through real pitches (typed, held, erased) so the field explains itself
 * without a marketing paragraph. There is no newsletter backend: submitting
 * composes an email to the author, which is an honest, working behaviour for
 * a static GitHub Pages site (and stated as such under the field).
 *
 * The typewriter is presentation-only: reduced-motion visitors get a static
 * placeholder. The value the user types is never overwritten — typing pauses
 * while the field has content.
 */
const PITCHES_EN = [
  "New video drops — before the algorithm buries them",
  "Monthly field notes from Kurigram",
  "GreenLoop updates as they land",
  "What the extension toolbelt learned this month",
];
const PITCHES_BN = [
  "নতুন ভিডিও এলেই খবর — নিউজফিডে হারিয়ে যাওয়ার আগেই",
  "কুড়িগ্রাম থেকে মাসিক মাঠ-নোট",
  "গ্রিনলুপের হালনাগাদ সরাসরি",
  "এ মাসের এক্সটেনশন টুলবেল্ট শিখেছে যা",
];

const HOLD_MS = 1600;
const ERASE_MS = 22;

export function NewsletterSignup() {
  const { t, lang } = useI18n();
  const pitches = lang === "bn" ? PITCHES_BN : PITCHES_EN;
  const [text, setText] = useState("");
  const [pitch, setPitch] = useState(pitches[0]);
  const [hasValue, setHasValue] = useState(false);
  const timers = useRef<number[]>([]);

  // Typewriter loop: type → hold → erase → next pitch. Paused while the
  // visitor has typed something (never fight the user for the input).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || hasValue) return;

    let i = pitches.indexOf(pitch);
    if (i < 0) i = 0;
    let pos = pitch.length; // start fully typed; hold, erase, next
    let mode: "hold" | "erase" | "type" = "hold";
    let deadline = Date.now() + HOLD_MS;

    const tick = () => {
      if (mode === "hold") {
        if (Date.now() < deadline) return;
        mode = "erase";
      }
      if (mode === "erase") {
        pos -= 1;
        setPitch(pitches[i].slice(0, Math.max(0, pos)));
        if (pos <= 0) {
          mode = "type";
          i = (i + 1) % pitches.length;
        }
        return;
      }
      // type
      pos += 1;
      setPitch(pitches[i].slice(0, pos));
      if (pos >= pitches[i].length) {
        mode = "hold";
        deadline = Date.now() + HOLD_MS;
      }
    };

    const id = window.setInterval(tick, ERASE_MS);
    // A single interval drives erase and type; the hold phase just waits.
    timers.current.push(id);
    return () => {
      window.clearInterval(id);
      timers.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasValue, lang]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Field letter signup");
    const body = encodeURIComponent(
      text ? `Add me to the field letter. (${text})` : "Add me to the field letter.",
    );
    window.location.href = `mailto:${author.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setHasValue(e.target.value.length > 0);
          }}
          placeholder={pitch}
          aria-label={t("Email for the field letter", "ফিল্ড লেটারের জন্য ইমেইল")}
          className="h-12 flex-1 rounded-full border border-cream-300 bg-cream-100 px-5 text-sm text-forest-900 outline-none transition-colors placeholder:text-moss-400 focus:border-neon-400"
        />
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-signal-500 px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          {t("Join the field letter", "ফিল্ড লেটারে যোগ দিন")} <ArrowRight size={15} />
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-moss-400">
        {t(
          "No backend, no tracking: submitting opens an email to",
          "কোনো ব্যাকএন্ড বা ট্র্যাকিং নেই: জমা দিলে ইমেইল খুলবে —",
        )}{" "}
        <span className="font-mono">{author.email}</span>
      </p>
    </form>
  );
}
