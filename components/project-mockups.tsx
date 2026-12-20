"use client";

/* Custom CSS/SVG product mockups used in the Featured Projects showcases. */

export function AiTutorMockup() {
  return (
    <div
      role="img"
      aria-label="Mockup of the AI Tutor interface showing a lesson chat, an explained maths concept with a graph, and student progress."
      className="flex h-full w-full overflow-hidden bg-[#fbfaf4] text-navy"
    >
      {/* Sidebar */}
      <aside className="hidden w-[27%] flex-col justify-between border-r border-navy/10 bg-[#f1eee0] p-3 sm:flex">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-navy font-mono text-[8px] font-bold text-yellow">
              AI
            </span>
            <span className="text-[10px] font-semibold tracking-[-0.02em]">
              AI Tutor
            </span>
          </div>
          <p className="mt-4 font-mono text-[6.5px] tracking-[0.18em] text-navy/40 uppercase">
            My lessons
          </p>
          <div className="mt-2 space-y-1">
            {[
              { name: "Derivatives", pct: 72, active: true },
              { name: "Newton's laws", pct: 45, active: false },
              { name: "Organic chemistry", pct: 28, active: false },
              { name: "World history", pct: 12, active: false },
            ].map((lesson) => (
              <div
                key={lesson.name}
                className={`rounded-lg px-2 py-1.5 ${
                  lesson.active
                    ? "bg-navy text-cream"
                    : "text-navy/60"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate text-[8px] font-medium">
                    {lesson.name}
                  </span>
                  <span className="font-mono text-[6.5px] opacity-60">
                    {lesson.pct}%
                  </span>
                </div>
                <span className="mt-1 block h-0.5 w-full overflow-hidden rounded-full bg-current/15">
                  <span
                    className={`block h-full rounded-full ${
                      lesson.active ? "bg-yellow" : "bg-indigo/50"
                    }`}
                    style={{ width: `${lesson.pct}%` }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-navy/10 bg-white/70 p-2">
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-full bg-yellow ring-1 ring-navy/10" />
            <div>
              <p className="font-mono text-[6px] tracking-[0.14em] text-navy/40 uppercase">
                Streak
              </p>
              <p className="text-[8px] font-semibold">12 days</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Chat */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-navy/10 px-3 py-2.5">
          <div>
            <p className="text-[9px] font-semibold tracking-[-0.01em]">
              Derivatives, intuitively
            </p>
            <p className="font-mono text-[6.5px] text-navy/40">
              Lesson 04 &middot; Interactive
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[6.5px] text-navy/45 sm:inline">
              72% mastery
            </span>
            <span className="relative h-6 w-6">
              <svg viewBox="0 0 32 32" className="h-full w-full -rotate-90">
                <circle
                  cx="16"
                  cy="16"
                  r="12"
                  fill="none"
                  stroke="rgba(3,1,100,0.1)"
                  strokeWidth="3"
                />
                <circle
                  cx="16"
                  cy="16"
                  r="12"
                  fill="none"
                  stroke="#363199"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="75.4"
                  strokeDashoffset="21"
                />
              </svg>
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-hidden p-3">
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-navy px-3 py-2 text-[8.5px] leading-snug text-cream">
            Explain derivatives like I&apos;m 12.
          </div>

          <div className="flex max-w-[92%] gap-2">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow font-mono text-[7px] font-bold text-navy">
              AI
            </span>
            <div className="rounded-2xl rounded-tl-md border border-navy/10 bg-white p-2.5 shadow-[0_8px_22px_rgba(3,1,100,0.06)]">
              <p className="text-[8.5px] leading-relaxed text-navy/75">
                Think of a car&apos;s speedometer. The derivative is the speed
                at one exact moment — not the average over the whole trip.
              </p>
              <div className="mt-2 flex items-center gap-2 rounded-xl bg-[#f4f1e4] p-2">
                <span className="font-mono text-[9px] font-semibold text-indigo">
                  f&apos;(x) = 2x
                </span>
                <span className="font-mono text-[6.5px] text-navy/40">
                  slope at any point
                </span>
              </div>
              <svg
                viewBox="0 0 150 52"
                className="mt-2 h-11 w-full"
                aria-hidden
              >
                <path
                  d="M6 46 H144 M6 46 V6"
                  stroke="rgba(3,1,100,0.14)"
                  strokeWidth="1"
                />
                <path
                  d="M14 45 C42 44 60 38 82 24 C102 11 120 7 140 6"
                  fill="none"
                  stroke="#363199"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="72"
                  y1="44"
                  x2="108"
                  y2="12"
                  stroke="#2D7495"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />
                <circle cx="90" cy="28" r="3.5" fill="#E8E085" stroke="#030164" strokeWidth="1.2" />
                <rect
                  x="96"
                  y="6"
                  width="46"
                  height="12"
                  rx="6"
                  fill="#030164"
                />
                <text
                  x="119"
                  y="14.5"
                  textAnchor="middle"
                  fontSize="6"
                  fill="#E8E085"
                  className="font-mono"
                >
                  tangent
                </text>
              </svg>
              <div className="mt-2 flex flex-wrap gap-1">
                {["Show another example", "Quiz me"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-navy/15 px-2 py-0.5 text-[6.5px] text-navy/55"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-navy/10 bg-white/70 px-3 py-2">
          <div className="flex flex-1 items-center rounded-full border border-navy/10 bg-white px-3 py-1.5 text-[7.5px] text-navy/35">
            Ask a follow-up question…
          </div>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-[8px] text-yellow">
            ↑
          </span>
        </div>
      </div>
    </div>
  );
}

export function KnowledgeEngineMockup() {
  return (
    <div
      role="img"
      aria-label="Mockup of the Knowledge Engine answer interface with a natural-language search, cited answer and matching source documents."
      className="flex h-full w-full overflow-hidden bg-[#fbfaf4] text-navy"
    >
      {/* Sidebar */}
      <aside className="hidden w-[27%] flex-col justify-between bg-navy p-3 text-yellow sm:flex">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-yellow text-[8px] font-bold text-navy">
              K
            </span>
            <span className="text-[10px] font-semibold tracking-[-0.02em] text-cream">
              Knowledge Engine
            </span>
          </div>
          <p className="mt-4 font-mono text-[6.5px] tracking-[0.18em] text-yellow/40 uppercase">
            Workspace
          </p>
          <div className="mt-2 space-y-1">
            {[
              ["Product docs", "24 docs"],
              ["Billing & plans", "12 docs"],
              ["API reference", "18 docs"],
              ["Onboarding", "9 docs"],
            ].map(([name, count], i) => (
              <div
                key={name}
                className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-[8px] ${
                  i === 1
                    ? "bg-yellow/15 text-cream"
                    : "text-yellow/55"
                }`}
              >
                <span>{name}</span>
                <span className="font-mono text-[6px] opacity-60">{count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-yellow/15 bg-yellow/[0.06] p-2">
          <p className="font-mono text-[6px] tracking-[0.14em] text-yellow/45 uppercase">
            Indexed
          </p>
          <p className="mt-0.5 text-[9px] font-semibold text-cream">
            1,284 chunks
          </p>
          <p className="font-mono text-[6px] text-yellow/40">
            Last synced 2 min ago
          </p>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col p-3">
        <div className="flex items-center gap-2 rounded-xl border border-navy/12 bg-white p-1.5 pl-3 shadow-[0_8px_22px_rgba(3,1,100,0.05)]">
          <span className="text-[9px] text-indigo">⌕</span>
          <span className="min-w-0 flex-1 truncate text-[8.5px] text-navy/75">
            How does our billing retry logic work?
          </span>
          <span className="rounded-lg bg-navy px-2.5 py-1 font-mono text-[6.5px] tracking-[0.12em] text-yellow uppercase">
            Ask
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5">
          {["All sources", "Billing", "API"].map((tab, i) => (
            <span
              key={tab}
              className={`rounded-full px-2 py-0.5 font-mono text-[6.5px] tracking-[0.08em] ${
                i === 0
                  ? "bg-indigo text-cream"
                  : "border border-navy/12 text-navy/50"
              }`}
            >
              {tab}
            </span>
          ))}
          <span className="ml-auto font-mono text-[6.5px] text-navy/40">
            0.42s
          </span>
        </div>

        <div className="mt-2.5 rounded-2xl border border-navy/10 bg-white p-3 shadow-[0_10px_28px_rgba(3,1,100,0.06)]">
          <div className="flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-md bg-yellow text-[7px] font-bold text-navy">
              ✦
            </span>
            <span className="font-mono text-[6.5px] tracking-[0.16em] text-navy/40 uppercase">
              Answer
            </span>
            <span className="ml-auto rounded-full bg-ocean/10 px-2 py-0.5 font-mono text-[6px] text-ocean">
              grounded
            </span>
          </div>
          <p className="mt-2 text-[8.5px] leading-relaxed text-navy/75">
            Failed charges are retried three times at 24, 72 and 168 hours.
            After the final attempt, the subscription moves to{" "}
            <span className="rounded bg-yellow/60 px-1 text-navy">past_due</span>{" "}
            and the account owner is notified.
            <span className="ml-0.5 align-super font-mono text-[6px] text-indigo">[1][2]</span>
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {[
              ["Billing retries.md", "93% match"],
              ["subscription-states.ts", "88% match"],
            ].map(([doc, match]) => (
              <div
                key={doc}
                className="rounded-lg border border-navy/10 bg-[#f7f5ec] p-2"
              >
                <div className="flex items-center gap-1">
                  <span className="h-2.5 w-2 rounded-sm bg-ocean/60" />
                  <span className="truncate font-mono text-[6.5px] text-navy/70">
                    {doc}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[6px] text-indigo">{match}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 rounded-xl border border-dashed border-navy/15 bg-[#f4f1e4] p-2.5">
          <span className="h-5 w-5 rounded-full bg-indigo/15" />
          <div className="space-y-1">
            <span className="block h-1.5 w-28 rounded bg-navy/15" />
            <span className="block h-1.5 w-20 rounded bg-navy/10" />
          </div>
          <span className="ml-auto font-mono text-[6px] tracking-[0.12em] text-navy/35 uppercase">
            3 sources
          </span>
        </div>
      </div>
    </div>
  );
}

export function CoWatchMockup() {
  return (
    <div
      role="img"
      aria-label="Mockup of the CoWatch collaborative review room showing a shared video player, participant tiles and live timestamped comments."
      className="flex h-full w-full overflow-hidden bg-[#05062f] text-cream"
    >
      {/* Main stage */}
      <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-yellow text-[8px] font-bold text-navy">
              ◉
            </span>
            <span className="text-[9px] font-semibold tracking-[-0.02em]">
              CoWatch
            </span>
            <span className="ml-1 hidden items-center gap-1 rounded-full bg-red-400/15 px-1.5 py-0.5 font-mono text-[6px] tracking-[0.12em] text-red-300 uppercase sm:inline-flex">
              <span className="h-1 w-1 rounded-full bg-red-400" />
              Live
            </span>
          </div>
          <div className="flex -space-x-1.5">
            {["M", "L", "P", "A"].map((initial, i) => (
              <span
                key={initial}
                className="flex h-4 w-4 items-center justify-center rounded-full border border-[#05062f] text-[6px] font-semibold text-navy"
                style={{
                  backgroundColor: ["#E8E085", "#8ed0ea", "#b9b6ff", "#FAF9F2"][i],
                }}
              >
                {initial}
              </span>
            ))}
          </div>
        </div>

        {/* Shared video */}
        <div className="relative mt-2.5 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(135deg,#1a1b6e,#2D7495_58%,#363199)]">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
          <div className="relative flex h-full flex-col justify-between p-3">
            <div className="flex items-start justify-between">
              <span className="rounded-full border border-white/15 bg-black/25 px-2 py-0.5 font-mono text-[6px] tracking-[0.12em] text-white/65 uppercase backdrop-blur-sm">
                Product demo v2
              </span>
              <span className="flex items-center gap-1 rounded-full border border-yellow/30 bg-navy/60 px-2 py-0.5 font-mono text-[6px] text-yellow backdrop-blur-sm">
                Maya is presenting
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-yellow/40 bg-navy/50 text-[12px] text-yellow backdrop-blur-sm">
                ▶
              </span>
              <span className="font-mono text-[6.5px] tracking-[0.14em] text-white/55 uppercase">
                Reviewing onboarding flow
              </span>
            </div>
            <div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                <div className="relative h-full w-[54%] rounded-full bg-yellow">
                  <span className="absolute top-1/2 right-0 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-yellow shadow-[0_0_0_2px_rgba(5,6,47,0.8)]" />
                </div>
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[6px] text-white/45">
                <span>12:48 / 24:10</span>
                <div className="flex items-center gap-2">
                  <span className="text-yellow">▶</span>
                  <span>1.0x</span>
                  <span>CC</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Participant tiles */}
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            ["Maya", "#E8E085", "#030164"],
            ["Leo", "#8ed0ea", "#030164"],
            ["Priya", "#b9b6ff", "#030164"],
          ].map(([name, bg, fg], i) => (
            <div
              key={name}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] p-1.5"
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[6.5px] font-bold"
                style={{ backgroundColor: bg, color: fg }}
              >
                {name[0]}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[7px] font-medium">{name}</p>
                <p className="flex items-center gap-0.5 font-mono text-[5.5px] text-white/40">
                  <span
                    className={`h-1 w-1 rounded-full ${
                      i === 0 ? "bg-yellow" : "bg-emerald-400"
                    }`}
                  />
                  {i === 0 ? "Presenting" : "Watching"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comments */}
      <aside className="hidden w-[31%] flex-col border-l border-white/10 bg-white/[0.03] p-2.5 sm:flex">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-[6.5px] tracking-[0.16em] text-white/50 uppercase">
            Live notes
          </span>
          <span className="font-mono text-[6px] text-yellow">12</span>
        </div>
        <div className="mt-2 flex flex-1 flex-col gap-2 overflow-hidden">
          {[
            {
              name: "Leo",
              time: "12:32",
              text: "The CTA disappears on step two — can we keep it sticky?",
              color: "#8ed0ea",
            },
            {
              name: "Priya",
              time: "12:41",
              text: "Love the progress copy here. Feels calm.",
              color: "#b9b6ff",
            },
            {
              name: "Maya",
              time: "12:48",
              text: "Adding a fix for that now, one sec.",
              color: "#E8E085",
            },
          ].map((note) => (
            <div
              key={note.time}
              className="rounded-xl border border-white/10 bg-white/[0.05] p-2"
            >
              <div className="flex items-center gap-1">
                <span
                  className="h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: note.color }}
                />
                <span className="text-[7px] font-medium text-white/80">
                  {note.name}
                </span>
                <span className="ml-auto font-mono text-[5.5px] text-yellow/70">
                  {note.time}
                </span>
              </div>
              <p className="mt-1 text-[7px] leading-relaxed text-white/55">
                {note.text}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2 py-1.5 font-mono text-[6px] text-white/35">
          Add a timestamped note…
        </div>
      </aside>
    </div>
  );
}

export function AiWebMockup() {
  return (
    <div
      role="img"
      aria-label="Mockup of the AI Web studio showing a natural-language prompt panel beside a generated coffee subscription landing page preview."
      className="flex h-full w-full overflow-hidden bg-[#12114f] text-cream"
    >
      {/* Prompt panel */}
      <div className="flex w-[43%] flex-col justify-between p-2.5 sm:p-3">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-yellow text-[8px] font-bold text-navy">
              ✦
            </span>
            <span className="text-[9px] font-semibold tracking-[-0.02em]">
              AI Web
            </span>
          </div>
          <p className="mt-2.5 font-mono text-[6px] tracking-[0.16em] text-white/40 uppercase">
            Describe your site
          </p>
          <div className="mt-1.5 rounded-xl border border-white/15 bg-white/[0.06] p-2">
            <p className="text-[7.5px] leading-relaxed text-white/80">
              A landing page for a slow-drip coffee subscription. Warm,
              editorial, with a simple pricing section.
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {["Warm", "Editorial", "Minimal"].map((style, i) => (
              <span
                key={style}
                className={`rounded-full border px-1.5 py-0.5 font-mono text-[6px] ${
                  i === 0
                    ? "border-yellow/40 bg-yellow/15 text-yellow"
                    : "border-white/15 text-white/45"
                }`}
              >
                {style}
              </span>
            ))}
          </div>
          <div className="mt-2.5 space-y-1">
            {[
              ["Layout", "done"],
              ["Copy", "done"],
              ["Styles", "generating"],
            ].map(([step], i) => (
              <div
                key={step}
                className="flex items-center justify-between font-mono text-[6px] text-white/50"
              >
                <span>{step}</span>
                <span
                  className={
                    i === 2 ? "text-yellow" : "text-emerald-300/80"
                  }
                >
                  {i === 2 ? "•••" : "✓"}
                </span>
              </div>
            ))}
          </div>
        </div>
        <span className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-yellow px-3 py-1.5 text-[7.5px] font-semibold text-navy">
          Generate site
          <span aria-hidden>→</span>
        </span>
      </div>

      {/* Preview */}
      <div className="relative flex min-w-0 flex-1 items-center justify-center bg-[#1a1963] p-3">
        <div className="w-full max-w-[230px] overflow-hidden rounded-lg border border-white/10 bg-cream text-navy shadow-[0_20px_44px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between border-b border-navy/10 px-2.5 py-1.5">
            <span className="text-[7px] font-semibold tracking-[-0.02em]">
              Roast &amp; Co.
            </span>
            <div className="hidden items-center gap-1.5 font-mono text-[5px] text-navy/45 sm:flex">
              <span>Shop</span>
              <span>Story</span>
              <span className="rounded-full bg-navy px-1.5 py-0.5 text-yellow">
                Join
              </span>
            </div>
          </div>
          <div className="p-2.5 sm:p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="max-w-[120px] text-[11px] leading-[0.98] font-semibold tracking-[-0.04em]">
                  Slow mornings, better coffee.
                </p>
                <p className="mt-1 max-w-[110px] text-[6px] leading-relaxed text-navy/55">
                  Small-batch beans, roasted to order and delivered on your
                  schedule.
                </p>
                <span className="mt-2 inline-flex rounded-full bg-navy px-2 py-[3px] text-[5.5px] font-medium text-yellow">
                  Start a subscription
                </span>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#8ed0ea,#2D7495_45%,#363199_85%)] text-[14px]">
                ☕
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {[
                ["Light", "Bright & citrusy"],
                ["Medium", "Caramel & cocoa"],
                ["Dark", "Bold & smoky"],
              ].map(([title, sub], i) => (
                <div
                  key={title}
                  className={`rounded-md border p-1.5 ${
                    i === 1
                      ? "border-navy/25 bg-yellow/50"
                      : "border-navy/10 bg-white/50"
                  }`}
                >
                  <span className="block h-4 w-full rounded-sm bg-[linear-gradient(135deg,#2D7495,#363199)] opacity-80" />
                  <p className="mt-1 text-[6px] font-semibold">{title}</p>
                  <p className="font-mono text-[4.5px] text-navy/45">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <span className="absolute right-3 bottom-3 rounded-full border border-yellow/30 bg-navy/85 px-2 py-0.5 font-mono text-[5.5px] tracking-[0.1em] text-yellow/85 uppercase backdrop-blur-sm">
          generated in 8.4s
        </span>
      </div>
    </div>
  );
}
