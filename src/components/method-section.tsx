"use client";

import React, { useState, useEffect, useRef } from "react";
import SectionFrame, {
  SECTION_FRAME_CONTENT_PADDING_CLASS,
  SECTION_FRAME_MARGIN_CLASS,
} from "@/components/section-frame";

const METHOD_STEPS = [
  {
    label: "01 / MODEL",
    title: "Mental Model",
  },
  {
    label: "02 / BUILD",
    title: "Constraints",
  },
  {
    label: "03 / REVIEW",
    title: "Tradeoffs",
  },
  {
    label: "04 / SHIP",
    title: "Feedback Loop",
  },
];

// Stage data
const STAGES = [
  {
    id: "model",
    num: "01 / MODEL",
    title: "Build the mental model.",
    description:
      "Before touching the framework, understand the system underneath it. Where does state live? What crosses the boundary? What fails first?",
    visual: (
      <div className="w-full max-w-[560px] select-none rounded-xl border border-neutral-200/50 dark:border-white/[0.08] bg-bg-subtle p-4 font-mono text-[11px] text-text-secondary sm:p-6 sm:text-xs">
        <div className="flex items-center gap-1.5 mb-5 border-b border-neutral-200/20 dark:border-white/[0.04] pb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60" />
          <span className="text-[9px] text-text-tertiary font-light">system-topology</span>
        </div>
        <div className="flex flex-col gap-1.5 text-text-primary">
          <div className="flex items-center gap-2">
            <span className="text-blue-500 dark:text-blue-400 font-semibold">REQUEST</span>
          </div>
          <div className="text-text-tertiary/60 pl-4">│</div>
          <div className="text-text-tertiary/60 pl-4">▼</div>
          <div className="flex items-center gap-2">
            <span className="text-purple-600 dark:text-purple-400 font-medium">ROUTER</span>
          </div>
          <div className="text-text-tertiary/60 pl-4">│</div>
          <div className="flex items-center pl-4 gap-2">
            <span className="text-text-tertiary/60">├──</span>
            <span className="text-text-tertiary font-mono text-[9px]">VALIDATION</span>
          </div>
          <div className="text-text-tertiary/60 pl-4">▼</div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">SERVICE</span>
          </div>
          <div className="text-text-tertiary/60 pl-4">│</div>
          <div className="flex items-center pl-4 gap-2">
            <span className="text-text-tertiary/60">├──</span>
            <span className="text-text-tertiary font-mono text-[9px]">CACHE</span>
          </div>
          <div className="text-text-tertiary/60 pl-4">▼</div>
          <div className="flex items-center gap-2">
            <span className="text-amber-600 dark:text-amber-400 font-semibold">DATABASE</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "build",
    num: "02 / BUILD",
    title: "Work under constraints.",
    description:
      "Latency. Concurrency. Partial failure. Legacy decisions. Real systems don't live in sandbox environments.",
    visual: (
      <div className="w-full max-w-[560px] select-none rounded-xl border border-neutral-200/50 dark:border-white/[0.08] bg-bg-subtle p-4 font-mono text-[11px] leading-relaxed text-text-secondary sm:p-5 sm:text-xs">
        <div className="flex items-center gap-1.5 mb-4 border-b border-neutral-200/20 dark:border-white/[0.04] pb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500/60" />
          <span className="text-[9px] text-text-tertiary font-light">concurrency-throttle.ts</span>
        </div>
        <div className="flex flex-col gap-0.5 break-words">
          <div className="text-text-tertiary">{"// naive call"}</div>
          <div className="break-all text-red-500/80 bg-red-950/20 px-1 border-l border-red-500/40">- await processOrder(id);</div>
          <div className="text-text-tertiary mt-2">{"// rate limit with leaky bucket"}</div>
          <div className="break-all text-emerald-500/80 bg-emerald-950/20 px-1 border-l border-emerald-500/40">+ await rateLimiter.consume(clientIp);</div>
          <div className="break-all text-emerald-500/80 bg-emerald-950/20 px-1 border-l border-emerald-500/40">+ await orderQueue.push(() =&gt; processOrder(id));</div>
        </div>
      </div>
    ),
  },
  {
    id: "review",
    num: "03 / REVIEW",
    title: "The first solution is not the lesson.",
    description:
      "Compare tradeoffs. Trace failure modes. Review what changes under scale. Write code that behaves predictably under load.",
    visual: (
      <div className="w-full max-w-[560px] select-none rounded-xl border border-neutral-200/50 dark:border-white/[0.08] bg-bg-subtle p-4 font-mono text-[11px] leading-relaxed text-text-secondary sm:p-5 sm:text-xs">
        <div className="flex items-center gap-1.5 mb-4 border-b border-neutral-200/20 dark:border-white/[0.04] pb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500/60" />
          <span className="text-[9px] text-text-tertiary font-light">db-pagination.ts</span>
        </div>
        <div className="flex flex-col gap-0.5 break-words">
          <div className="break-all text-red-500/80 bg-red-950/20 px-1 border-l border-red-500/40">- await db.user.findMany()</div>
          <div className="break-all text-emerald-500/80 bg-emerald-950/20 px-1 border-l border-emerald-500/40">+ await db.user.findMany(&#123;</div>
          <div className="break-all text-emerald-500/80 bg-emerald-950/20 px-1 border-l border-emerald-500/40">+   where,</div>
          <div className="break-all text-emerald-500/80 bg-emerald-950/20 px-1 border-l border-emerald-500/40">+   cursor,</div>
          <div className="break-all text-emerald-500/80 bg-emerald-950/20 px-1 border-l border-emerald-500/40">+   take: limit + 1</div>
          <div className="break-all text-emerald-500/80 bg-emerald-950/20 px-1 border-l border-emerald-500/40">+ &#125;)</div>
        </div>
      </div>
    ),
  },
  {
    id: "ship",
    num: "04 / SHIP",
    title: "Close the loop.",
    description:
      "Instrument it. Test failure paths. Document decisions. Ship to production with metrics that prove correctness.",
    visual: (
      <div className="w-full max-w-[560px] select-none rounded-xl border border-neutral-200/50 dark:border-white/[0.08] bg-bg-subtle p-4 font-mono text-[11px] text-text-secondary sm:p-5 sm:text-xs">
        <div className="flex items-center gap-1.5 mb-4 border-b border-neutral-200/20 dark:border-white/[0.04] pb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 animate-pulse" />
          <span className="text-[9px] text-text-tertiary font-light">production-telemetry</span>
        </div>
        <div className="flex flex-col gap-3 font-mono text-xs text-text-primary">
          <div className="flex justify-between items-center">
            <span className="text-text-tertiary">p95 latency</span>
            <span className="text-emerald-500 font-semibold">118 ms</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-tertiary">error rate</span>
            <span className="text-emerald-400 font-semibold">0.04%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-tertiary">cache hit</span>
            <span className="text-emerald-400 font-semibold">91.2%</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function MethodSection() {
  const [activeStage, setActiveStage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let frameId: number | null = null;

    const updateStage = () => {
      frameId = null;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = container.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) return;

      const travelled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = travelled / scrollableDistance;
      const nextStage = Math.min(
        STAGES.length - 1,
        Math.floor(progress * STAGES.length),
      );

      setActiveStage((currentStage) =>
        currentStage === nextStage ? currentStage : nextStage,
      );
    };

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateStage);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateStage();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <>
      {/* 1. Desktop Layout (lg and above): Pinned Storytelling Scroll Narrative */}
      {/* Desktop: pinned scroll narrative */}
      <section
        ref={containerRef}
        className="relative hidden border-y border-black/12 dark:border-white/[0.09] lg:block -mt-px"
      >
        {/* 
    500vh total:
    - 100vh occupied by sticky viewport
    - 400vh effective scroll progression
    - approximately 100vh per stage
  */}
        <div className={`${SECTION_FRAME_MARGIN_CLASS} h-full border-x border-black/12 dark:border-white/[0.09]`}>
          <div className="relative h-[500vh]">
            {/* One pinned composition */}
            <div className="sticky -top-48 h-[calc(100svh+8rem)] overflow-hidden">
              <div
                className={[
                  SECTION_FRAME_CONTENT_PADDING_CLASS,
                  "grid h-full w-full grid-rows-[auto_minmax(0,1fr)] py-10",
                ].join(" ")}
              >

                {/* =====================================================
                FIXED HERO STATEMENT
                Never moves while internal stage progress changes
                ====================================================== */}
                <div className="pt-4">
                  <span className="mb-5 block text-xs uppercase tracking-[0.16em] text-[var(--color-text-tertiary)]">
                    The Takumi Method
                  </span>

                  <h2 className="max-w-[860px] text-5xl font-bold leading-[0.98] tracking-[-0.045em] text-text-primary lg:text-[4.125rem] xl:text-[4.5rem]">
                    Courses should change
                    <br />
                    how you think.
                    <br />

                    <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                      Not just what you can repeat.
                    </span>
                  </h2>
                </div>

                {/* =====================================================
                FIXED LOWER COMPOSITION
                ====================================================== */}
                <div className="grid h-full min-h-0 grid-cols-[0.72fr_1.28fr] items-start gap-16 pt-12 xl:gap-24 xl:pt-14">

                  {/* -----------------------------------------------
              FIXED LEFT COLUMN
          ------------------------------------------------ */}
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-tertiary)]">
                      How Learning Works
                    </span>

                    <h3 className="mt-4 max-w-sm text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-text-primary xl:text-4xl">
                      Understand
                      <br />
                      before you abstract.
                    </h3>

                    {/* Stage navigation */}
                    <div className="mt-8 flex flex-col border-l border-neutral-200/20 dark:border-white/[0.08]">
                      {METHOD_STEPS.map((step, index) => {
                        const isActive = activeStage === index;

                        return (
                          <div
                            key={step.label}
                            className={[
                              "relative py-2 pl-5",
                              "transition-opacity duration-300",
                              isActive
                                ? "opacity-100"
                                : "opacity-30",
                            ].join(" ")}
                          >
                            {/* Active rail indicator */}
                            <span
                              className={[
                                "absolute -left-px top-2 h-[calc(100%-1rem)] w-px",
                                "bg-[var(--color-text-accent)]",
                                "transition-opacity duration-300",
                                isActive
                                  ? "opacity-100"
                                  : "opacity-0",
                              ].join(" ")}
                            />

                            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-text-tertiary">
                              {step.label}
                            </span>

                            <span className="mt-0.5 block text-sm font-semibold text-text-primary">
                              {step.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* -----------------------------------------------
              DYNAMIC RIGHT STAGE
              Only this region changes
          ------------------------------------------------ */}
                  <div className="relative h-full min-h-0">
                    {STAGES.map((stage, index) => {
                      const isActive = activeStage === index;

                      return (
                        <article
                          key={stage.id}
                          aria-hidden={!isActive}
                          className={[
                            "absolute inset-x-0 top-0",
                            "transition-[opacity,transform]",
                            "duration-500",
                            "ease-out",
                            isActive
                              ? "translate-y-0 opacity-100"
                              : "pointer-events-none translate-y-3 opacity-0",
                          ].join(" ")}
                        >
                          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-text-tertiary">
                            {stage.num}
                          </span>

                          <h4 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-text-primary xl:text-4xl">
                            {stage.title}
                          </h4>

                          <p className="mt-4 max-w-2xl text-base font-light leading-7 text-text-secondary xl:text-lg xl:leading-8">
                            {stage.description}
                          </p>

                          <div className="mt-7">
                            {stage.visual}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mobile Layout (below lg): Normal stacked document flow */}
      <SectionFrame
        id="method-mobile"
        className="relative block lg:hidden -mt-px"
        contentClassName="py-16 sm:py-24"
      >
        <div className="flex w-full flex-col gap-16">
          {/* Intro Header */}
          <div>
            <span className="text-xs uppercase tracking-widest text-[var(--color-text-tertiary)] block mb-4">
              The Takumi Method
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-text-primary leading-tight">
              Courses should change <br />
              how you think. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 font-bold">
                Not just what you can repeat.
              </span>
            </h2>
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-2 border-b border-neutral-200/30 dark:border-white/[0.06] pb-8">
            <span className="text-xs uppercase tracking-widest text-[var(--color-text-tertiary)] font-semibold">
              How Learning Works
            </span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary leading-tight">
              Understand before you abstract.
            </h3>
          </div>

          {/* Stacked Stages */}
          <div className="flex flex-col gap-20">
            {STAGES.map((stage) => (
              <div key={stage.id} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="text-[10px] font-mono tracking-wider text-text-tertiary uppercase">
                    {stage.num}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                    {stage.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-light">
                    {stage.description}
                  </p>
                </div>
                <div>
                  {stage.visual}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
