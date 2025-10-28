"use client";

import { useMemo, useState } from "react";

type ToneOption = {
  id: string;
  label: string;
  emoji: string;
  description: string;
};

const TONE_OPTIONS: ToneOption[] = [
  {
    id: "friendly",
    label: "Friendly",
    emoji: "😊",
    description: "Warm greeting with a casual vibe.",
  },
  {
    id: "enthusiastic",
    label: "Enthusiastic",
    emoji: "🎉",
    description: "High-energy greeting with excitement.",
  },
  {
    id: "professional",
    label: "Professional",
    emoji: "🤝",
    description: "Polished greeting for work settings.",
  },
];

const baseSuggestions = [
  "Mention how you know them",
  "Add a compliment",
  "Invite them to catch up",
  "Reference a recent win",
];

function buildGreeting({
  name,
  tone,
  note,
}: {
  name: string;
  tone: ToneOption;
  note: string;
}) {
  const friendlyName = name.trim() ? name.trim() : "friend";

  const baseLine = (() => {
    switch (tone.id) {
      case "enthusiastic":
        return `Hi ${friendlyName}! I couldn't wait to say hello.`;
      case "professional":
        return `Good day, ${friendlyName}. I hope you're thriving.`;
      default:
        return `Hey ${friendlyName}! It's great to connect.`;
    }
  })();

  const toneAddOn = (() => {
    switch (tone.id) {
      case "enthusiastic":
        return "I've got some positive energy to share your way.";
      case "professional":
        return "I'm reaching out with a quick note.";
      default:
        return "Just wanted to drop in with a quick message.";
    }
  })();

  const customNote = note.trim()
    ? note.trim().replace(/\.*$/, (dots) => (dots ? dots : "."))
    : "";

  const closing = (() => {
    switch (tone.id) {
      case "enthusiastic":
        return "Let's catch up soon!";
      case "professional":
        return "Looking forward to your thoughts.";
      default:
        return "Hope to chat soon!";
    }
  })();

  return [baseLine, toneAddOn, customNote, closing]
    .filter(Boolean)
    .join(" ");
}

export function GreetingGenerator() {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [toneId, setToneId] = useState<ToneOption["id"]>(TONE_OPTIONS[0].id);
  const [copied, setCopied] = useState(false);

  const selectedTone = useMemo(
    () => TONE_OPTIONS.find((tone) => tone.id === toneId) ?? TONE_OPTIONS[0],
    [toneId],
  );

  const greeting = useMemo(
    () => buildGreeting({ name, tone: selectedTone, note }),
    [name, note, selectedTone],
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(greeting);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="flex w-full flex-col gap-10 rounded-3xl border border-white/10 bg-zinc-900/50 p-8 shadow-[0_30px_120px_-40px_rgba(15,23,42,0.65)] backdrop-blur">
      <div className="flex flex-col gap-2">
        <span className="text-sm uppercase tracking-[0.4em] text-lime-200/90">
          Interactive
        </span>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Craft a custom “hi” in seconds
        </h2>
        <p className="max-w-2xl text-base text-zinc-300">
          Use the tone selector and optional note to instantly produce a
          thoughtful greeting you can paste into an email, DM, or message card.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
        <form className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-black/30 p-6">
          <label className="flex flex-col gap-2 text-sm text-white">
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Taylor"
              className="rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-base text-white outline-none transition focus:border-lime-300"
            />
          </label>

          <fieldset className="flex flex-col gap-3">
            <legend className="text-sm text-white">Tone</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {TONE_OPTIONS.map((tone) => {
                const isSelected = tone.id === toneId;
                return (
                  <button
                    key={tone.id}
                    type="button"
                    onClick={() => setToneId(tone.id)}
                    className={`rounded-2xl border px-3 py-4 text-left transition ${
                      isSelected
                        ? "border-lime-300 bg-lime-300/10 text-lime-100"
                        : "border-white/10 bg-white/5 text-white/80 hover:border-white/30 hover:text-white"
                    }`}
                    aria-pressed={isSelected}
                  >
                    <span className="text-xl">{tone.emoji}</span>
                    <div className="mt-2 text-sm font-medium">{tone.label}</div>
                    <p className="mt-1 text-xs text-white/70">
                      {tone.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="flex flex-col gap-2 text-sm text-white">
            Personal note <span className="text-xs text-white/50">Optional</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Loved your talk at the meetup last night."
              rows={4}
              className="resize-none rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-base text-white outline-none transition focus:border-lime-300"
            />
          </label>
        </form>

        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/10 p-6 text-zinc-900 shadow-inner">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.4em] text-zinc-500">
              <span className="h-px flex-1 bg-zinc-300/50" />
              Preview
              <span className="h-px flex-1 bg-zinc-300/50" />
            </div>
            <div className="rounded-2xl bg-white p-6 text-lg leading-relaxed text-zinc-800 shadow-md">
              {greeting}
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl bg-zinc-900/80 p-5 text-sm text-white">
            <span className="text-xs uppercase tracking-[0.3em] text-lime-200/80">
              Quick tips
            </span>
            <ul className="grid gap-2">
              {baseSuggestions.map((suggestion) => (
                <li
                  key={suggestion}
                  className="flex items-start gap-2 text-sm text-white/80"
                >
                  <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-lime-300" />
                  {suggestion}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-lime-300 px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-lime-200 focus:outline-none focus:ring-2 focus:ring-lime-300/60"
            >
              {copied ? "Copied!" : "Copy greeting"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
