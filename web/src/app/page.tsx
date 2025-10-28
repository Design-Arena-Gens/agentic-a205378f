import Link from "next/link";
import { GreetingGenerator } from "../components/greeting-generator";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-zinc-950 via-slate-900 to-slate-800 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-lime-300/20 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-[28rem] -translate-x-1/2 rounded-full bg-amber-200/10 blur-3xl" />
      </div>

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 pb-24 pt-24 sm:px-10 lg:px-12">
        <header className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 text-center sm:text-left">
            <span className="self-center rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-zinc-300 sm:self-start">
              Say hi
            </span>
            <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
              Hi! Let&apos;s make every greeting feel personal.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
              A tiny, joyful tool that helps you move beyond a plain “hi” by
              matching it with the tone you need and a thoughtful detail. Tweak
              the vibe, add a note, copy the greeting, and ship a message that
              actually sounds like you.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg">
                👋
              </span>
              <span>
                Built with Next.js, Tailwind CSS, and a splash of playful UI
                polish.
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-zinc-200">
              <Link
                href="#try-it"
                className="rounded-full bg-white px-5 py-2 font-semibold text-zinc-900 shadow-lg transition hover:bg-lime-200 hover:text-zinc-900"
              >
                Try it below
              </Link>
              <Link
                href="https://nextjs.org"
                target="_blank"
                className="rounded-full border border-white/30 px-5 py-2 transition hover:border-white hover:bg-white/10"
              >
                Next.js Docs
              </Link>
            </div>
          </div>
        </header>

        <div id="try-it">
          <GreetingGenerator />
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
          <span>Made for saying a better hi.</span>
          <div className="flex gap-4">
            <Link
              href="https://vercel.com"
              target="_blank"
              className="transition hover:text-white"
            >
              Deploy to Vercel
            </Link>
            <Link
              href="https://tailwindcss.com"
              target="_blank"
              className="transition hover:text-white"
            >
              Powered by Tailwind
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
