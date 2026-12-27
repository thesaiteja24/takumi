import BentoGrid from '@/components/bento-grid';
import MethodSection from '@/components/method-section';
import SectionFrame from '@/components/section-frame';

export default function Home() {
  return (
    <div className="relative min-h-[180vh] bg-bg-canvas text-text-primary font-sans selection:bg-[rgba(79,125,255,0.32)] selection:text-white">
      {/* Subtle Top Blue Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-x-clip">
        <div className="absolute left-1/2 h-[350px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/8 blur-[120px] dark:opacity-100 opacity-40" />
      </div>

      {/* Hero Section */}
      <SectionFrame contentClassName="flex items-center py-16 pt-28 sm:py-24 md:py-28 lg:py-32 xl:py-40">
        <div className="z-10 flex w-full flex-col items-start gap-8">

          {/* Badge */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(79,125,255,0.06)] border border-[rgba(79,125,255,0.18)] text-[var(--color-text-accent)] text-xs font-normal">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            AI-Native Platform
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-text-primary leading-[1.1] max-w-2xl">
            Master the craft <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400">
              of engineering.
            </span>
          </h1>

          {/* Subtext */}
          <div className="max-w-2xl space-y-3">
            <p className="text-lg font-light leading-relaxed tracking-[-0.01em] text-[var(--color-text-secondary)] md:text-xl">
              Learn to think, build, review, and ship production software in the{" "}
              <span className="font-medium text-[var(--color-text-accent)]">
                AI era.
              </span>
            </p>

            <p className="max-w-xl text-sm font-light leading-6 text-[var(--color-text-tertiary)] md:text-base md:leading-7">
              Structured curriculum, real systems, and engineering practice
              <span className="text-[var(--color-text-secondary)]">
                {" "}
                — from fundamentals to production.
              </span>
            </p>
          </div>

          {/* CTA */}
          <div className="mt-4">
            <a
              href="#curriculum"
              className="inline-flex items-center justify-center px-6 py-2.5 md:px-8 md:py-3.5 bg-text-primary text-bg-canvas text-sm md:text-base font-semibold rounded-full hover:bg-text-primary/95 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Start Learning for Free
            </a>
          </div>
        </div>
      </SectionFrame>

      {/* Next Section: Featured Bento Grid */}
      <SectionFrame
        id="curriculum"
        className="-mt-px"
        contentClassName="py-16 sm:py-24 md:py-28 lg:py-32 xl:py-40"
      >
        <div className="mb-12 flex w-full flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex-1">
            <span className="text-xs uppercase tracking-widest text-[var(--color-text-tertiary)] block mb-4">Curriculum</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary leading-[1.2]">
              Learn engineering as <br className="hidden sm:inline" />
              a connected discipline.
            </h2>
          </div>
        </div>
        <div className="w-full">
          <BentoGrid />
          <div className="mt-16 border-t border-neutral-200/20 dark:border-white/[0.08]">
            <a
              href="#curriculum"
              className="group flex items-center justify-between w-full text-text-secondary hover:text-text-primary transition-colors py-5"
            >
              <span className="text-sm font-medium tracking-wide">Explore the complete curriculum</span>
              <span className="transform group-hover:translate-x-1.5 transition-transform duration-300 text-lg">
                →
              </span>
            </a>
          </div>
        </div>
      </SectionFrame>

      {/* The Takumi Method Section */}
      <MethodSection />

      {/* Footer / Contact Section */}
      <SectionFrame
        id="contact"
        className="-mt-px"
        contentClassName="py-16 sm:py-24 md:py-28 lg:py-32 xl:py-40"
      >
        <div className="flex w-full flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold text-text-primary">Join the Community</h2>
          <p className="text-[var(--color-text-secondary)] max-w-md font-light">
            Stay updated with fresh courses, guides, code reviews, and alum events.
          </p>
          <a
            href="mailto:hello@takumi.com"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-text-primary/20 hover:border-text-primary hover:bg-text-primary/5 transition-all text-sm font-medium"
          >
            Get in touch
          </a>
        </div>
      </SectionFrame>
    </div>
  );
}
