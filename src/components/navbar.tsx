'use client'

import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null
    if (savedTheme) {
      setTheme(savedTheme)
      if (savedTheme === 'light') {
        document.documentElement.classList.add('light')
      } else {
        document.documentElement.classList.remove('light')
      }
    } else {
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
      if (prefersLight) {
        setTheme('light')
        document.documentElement.classList.add('light')
      }
    }
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    localStorage.setItem('theme', nextTheme)
    if (nextTheme === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
  }

  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-50 floating-navbar border ${scrolled
          ? 'w-[calc(100%-2.5rem)] max-w-[var(--navbar-max-width)] top-5 rounded-full border-neutral-200/10 dark:border-white/15 bg-bg-floating/80 px-4 py-2.5 shadow-xl backdrop-blur-lg md:top-8 md:px-6'
          : 'w-[calc(100%-2.5rem)] max-w-[960px] top-4 rounded-full border-neutral-200/10 dark:border-white/9 bg-bg-base/30 px-4 py-3 backdrop-blur-md md:top-6 md:px-8'
        }`}
    >
      <div className="w-full max-w-[1024px] mx-auto flex items-center justify-between">
        {/* Left Side: Avatar + Name */}
        <div className="flex items-center gap-2 md:gap-3 select-none shrink-0">
          <div className="relative flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-blue-500 border border-white/10 shadow-sm">
            <span className="text-white font-bold text-xs md:text-sm">T</span>
          </div>
          <span className="text-text-primary font-semibold text-sm md:text-base tracking-wide">
            Takumi
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3.5 md:gap-4.5">
          {/* Theme Toggle (Half-split circle) */}
          <button
            onClick={toggleTheme}
            className="text-text-primary hover:text-blue-500 transition-colors focus:outline-none cursor-pointer p-1"
            aria-label="Toggle theme"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 md:w-[22px] md:h-[22px]"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20V4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
                fill="currentColor"
              />
            </svg>
          </button>

          {/* Hamburger Menu (Custom line lengths matching the screenshot) */}
          <button
            className="text-text-primary hover:text-blue-500 transition-colors focus:outline-none cursor-pointer flex flex-col gap-1 items-end p-1"
            aria-label="Open menu"
          >
            <span className="h-[2px] w-5 md:w-6 bg-current rounded-full" />
            <span className="h-[2px] w-3.5 md:w-4.5 bg-current rounded-full" />
            <span className="h-[2px] w-2 md:w-3 bg-current rounded-full" />
          </button>
        </div>
      </div>
    </header>
  )
}

