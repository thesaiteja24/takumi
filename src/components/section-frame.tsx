"use client";

import React from "react";

export const SECTION_FRAME_MARGIN_CLASS =
  "mx-auto w-[calc(100%-2.5rem)] max-w-[960px]";

export const SECTION_FRAME_CONTENT_PADDING_CLASS =
  "px-[calc(1.25rem+16px)] sm:px-[calc(3rem+12px)] md:px-[calc(3.5rem+8px)] lg:px-[calc(4rem+4px)] xl:px-[calc(5rem+2px)]";

interface SectionFrameProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  frameClassName?: string;
  contentClassName?: string;
  disableContentPadding?: boolean;
}

export default function SectionFrame({
  children,
  className = "",
  frameClassName = "",
  contentClassName = "",
  disableContentPadding = false,
  ...rest
}: SectionFrameProps) {
  return (
    <section
      className={[
        "w-full border-y border-black/12 dark:border-white/[0.09]",
        className,
      ].join(" ")}
      {...rest}
    >
      <div
        className={[
          SECTION_FRAME_MARGIN_CLASS,
          "border-x border-black/12 dark:border-white/[0.09]",
          frameClassName,
        ].join(" ")}
      >
        <div
          className={[
            disableContentPadding ? "" : SECTION_FRAME_CONTENT_PADDING_CLASS,
            contentClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
