"use client";

import { useState } from "react";

interface PlaceholderImageProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
}

export default function PlaceholderImage({
  src,
  alt,
  label,
  className = "",
}: PlaceholderImageProps) {
  const [errored, setErrored] = useState(false);
  const filename = src.split("/").pop();

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-blue/30 bg-blue-light p-8 text-center ${className}`}
      >
        <svg
          className="h-10 w-10 text-blue-dark/50"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <p className="text-sm font-medium text-ink-soft">{label}</p>
        <p className="text-xs text-ink-soft/60">{filename}</p>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setErrored(true)}
      className={`object-contain ${className}`}
    />
  );
}
