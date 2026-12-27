'use client'

import React, { useRef } from 'react'

interface BentoCardProps {
  number: string
  title: string
  description: string
  tags: string[]
  footerLeft: React.ReactNode
  footerRight: React.ReactNode
  glowColor: string
  glowBorderColor: string
  className?: string
  statusBadge?: string
  isFeatured?: boolean
}

export function BentoCard({
  number,
  title,
  description,
  tags,
  footerLeft,
  footerRight,
  glowColor,
  glowBorderColor,
  className = '',
  statusBadge,
  isFeatured = false
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    cardRef.current.style.setProperty('--mouse-x', `${x}px`)
    cardRef.current.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        // @ts-expect-error custom CSS properties are set inline for the glow effect
        '--glow-color': glowColor,
        '--glow-border-color': glowBorderColor,
      }}
      className={`glow-card mr-auto flex w-full max-w-[250px] min-[375px]:max-w-[300px] min-[425px]:max-w-[380px] min-[480px]:max-w-none cursor-pointer flex-col justify-between rounded-2xl border border-neutral-200/50 dark:border-white/[0.12] bg-bg-subtle p-4 transition-all duration-300 hover:border-white/20 group md:p-6 ${className}`}
    >
      {/* 1. Top Metadata Row */}
      <div className="z-10 flex items-center justify-between w-full border-b border-neutral-200/20 dark:border-white/[0.08] pb-2.5 mb-2.5 md:pb-3 md:mb-4 shrink-0">
        <span className="text-[10px] font-mono tracking-wider text-text-tertiary uppercase">{number}</span>
        {statusBadge && (
          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider bg-blue-500/10 border border-blue-500/20 text-blue-400 uppercase">
            {statusBadge}
          </span>
        )}
      </div>

      {/* 2. Primary Content Body */}
      <div className="z-10 flex-grow flex flex-col justify-start">
        {isFeatured ? (
          <div className="flex flex-col md:flex-row gap-6 w-full items-stretch">
            {/* Left side copy */}
            <div className="flex flex-col justify-start gap-2.5 md:gap-4 flex-1 min-w-0">
              <h3 className="text-lg md:text-2xl font-bold text-text-primary tracking-tight leading-tight">
                {title}
              </h3>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed font-light">
                {description}
              </p>

              {/* Tags pill list */}
              <div className="flex flex-wrap gap-1.5 mt-1 md:mt-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center h-[22px] px-2 rounded-full bg-bg-elevated/40 border border-neutral-200/20 dark:border-white/[0.05] text-[9px] md:h-[26px] md:px-2.5 md:text-[10px] text-text-secondary font-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right side technical visual */}
            <div className="flex items-center justify-end md:w-[250px] shrink-0 min-w-0">
              <div className="hidden md:flex flex-col bg-bg-base/60 rounded-lg border border-neutral-200/30 dark:border-white/[0.06] p-4 font-mono text-[10px] text-text-secondary select-none w-full max-w-[260px]">
                <div className="flex items-center gap-1.5 mb-3 border-b border-neutral-200/20 dark:border-white/[0.04] pb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
                  <span className="text-[9px] text-text-tertiary ml-1.5 font-light">git-history</span>
                </div>
                <div className="flex flex-col gap-0.5 font-mono text-[9px] leading-tight text-neutral-400">
                  <div className="flex items-center">
                    <span className="text-blue-400 font-semibold">main</span>
                  </div>
                  <div className="text-neutral-600">  │</div>
                  <div className="flex items-center">
                    <span className="text-neutral-600">  ├── </span>
                    <span className="text-purple-400 font-medium ml-1">feat/auth</span>
                  </div>
                  <div className="flex items-center text-neutral-500">
                    <span className="text-neutral-600">  │     ├── </span>
                    <span className="truncate ml-1">add session flow</span>
                  </div>
                  <div className="flex items-center text-neutral-500">
                    <span className="text-neutral-600">  │     └── </span>
                    <span className="truncate ml-1">handle token refresh</span>
                  </div>
                  <div className="text-neutral-600">  │</div>
                  <div className="flex items-center">
                    <span className="text-neutral-600">  └── </span>
                    <span className="text-amber-400 font-medium ml-1">hotfix/payment-retry</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2 md:gap-3">
            <h3 className="text-base md:text-xl font-bold text-text-primary tracking-tight leading-tight">
              {title}
            </h3>
            <p className="text-[11px] md:text-xs text-text-secondary leading-relaxed font-light">
              {description}
            </p>

            {/* Tags pill list */}
            <div className="flex flex-wrap gap-1.5 mt-1 md:mt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center h-[22px] px-2 rounded-full bg-bg-elevated/40 border border-neutral-200/20 dark:border-white/[0.05] text-[9px] md:h-[26px] md:px-2.5 md:text-[10px] text-text-secondary font-light"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. Bottom Action Row */}
      <div className="z-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pt-2.5 mt-3 md:pt-3 md:mt-4 border-t border-neutral-200/20 dark:border-white/[0.08] w-full shrink-0">
        {footerLeft}
        {footerRight}
      </div>
    </div>
  )
}

export default function BentoGrid() {
  return (
    <div className="flex w-full flex-col gap-8">
      {/* Card 1: Github - Featured Card taking 12 cols */}
      <div className="min-w-0 z-10">
        <BentoCard
          number="01 / Foundations"
          title="Git & GitHub Workflows"
          description="Build confidence with professional Git workflows, pull-request collaboration, branching strategies, recovery, and GitHub Actions."
          tags={['Commits', 'Pull requests', 'Branching', 'Recovery', 'GitHub Actions']}
          glowColor="rgba(147, 51, 234, 0.12)" // Purple
          glowBorderColor="rgba(147, 51, 234, 0.24)"
          statusBadge="Free"
          isFeatured={true}
          className="w-full"
          footerLeft={
            <span className="text-[10px] md:text-xs text-neutral-500 font-light">
              6 modules · 12 lessons
            </span>
          }
          footerRight={
            <span className="text-xs text-neutral-300 font-semibold group-hover:text-white transition-colors flex items-center gap-1">
              Start free course <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </span>
          }
        />
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Card 2: Node.js Services */}
        <div className="min-w-0 z-20 md:flex-1">
          <BentoCard
            number="02 / Systems"
            title="Node.js Services"
            description="Build production Node.js services around concurrency, middleware, streams, workers, caching, and resilient service boundaries."
            tags={['Concurrency', 'Middleware', 'Streams', 'Workers', 'Caching']}
            glowColor="rgba(34, 197, 94, 0.12)" // Green
            glowBorderColor="rgba(34, 197, 94, 0.24)"
            statusBadge="Coming Soon"
            className="h-full"
            footerLeft={
              <span className="text-[10px] md:text-xs text-neutral-500 font-light">
                8 lessons · 2 exercises
              </span>
            }
            footerRight={
              <span className="text-xs text-neutral-400 font-medium group-hover:text-white transition-colors flex items-center gap-1">
                Get launch updates <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </span>
            }
          />
        </div>

        {/* Card 3: React Systems */}
        <div className="min-w-0 z-30 md:flex-1">
          <BentoCard
            number="03 / Interfaces"
            title="React Systems"
            description="Master server components, custom hooks, performant state sync, interaction design, and fluid motion in production React interfaces."
            tags={['RSC', 'Hooks', 'Suspense', 'State Sync', 'Motion']}
            glowColor="rgba(234, 179, 8, 0.12)" // Yellow
            glowBorderColor="rgba(234, 179, 8, 0.24)"
            statusBadge="Coming Soon"
            className="h-full"
            footerLeft={
              <span className="text-[10px] md:text-xs text-neutral-500 font-light">
                15 lessons · 3 exercises
              </span>
            }
            footerRight={
              <span className="text-xs text-neutral-400 font-medium group-hover:text-white transition-colors flex items-center gap-1">
                Get launch updates <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </span>
            }
          />
        </div>
      </div>
    </div>
  )
}
