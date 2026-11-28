"use client";

import { useEffect, useRef, useState } from "react";

// A row of arched frames, like the niches of a palace wall. Swipe (or use the arrows)
// to walk along it; touch a photograph to see the whole of it.
// A null entry is an empty frame, shown only while no photographs have been added.
export default function Gallery({ photos }: { photos: (string | null)[] }) {
  const track = useRef<HTMLUListElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<string | null>(null);

  // Whichever frame sits in the middle of the row is the current one.
  useEffect(() => {
    const el = track.current!;
    const frames = Array.from(el.children);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(frames.indexOf(entry.target));
      },
      { root: el, rootMargin: "0px -49% 0px -49%" },
    );
    frames.forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, [photos.length]);

  const go = (i: number) =>
    track.current?.children[Math.max(0, Math.min(photos.length - 1, i))]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });

  const show = (src: string) => {
    setOpen(src);
    viewer.current?.showModal();
  };

  return (
    <div className="gallery-row">
      <ul className="gallery-track" ref={track}>
        {photos.map((src, i) => (
          <li className={`frame${i === current ? " is-current" : ""}`} key={src ?? i}>
            {src ? (
              <button type="button" className="frame-photo" onClick={() => show(src)} aria-label={`Open photograph ${i + 1}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Engagement photograph ${i + 1}`} loading="lazy" decoding="async" />
              </button>
            ) : (
              <span className="frame-photo frame-empty">Your photograph</span>
            )}
          </li>
        ))}
      </ul>

      {photos.length > 1 && (
        <div className="gallery-nav">
          <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous photograph">
            <svg viewBox="0 0 12 20" aria-hidden="true" focusable="false">
              <path d="M10 2 L2 10 L10 18" />
            </svg>
          </button>
          <p aria-live="polite">
            {current + 1} <span>of</span> {photos.length}
          </p>
          <button type="button" onClick={() => go(current + 1)} disabled={current === photos.length - 1} aria-label="Next photograph">
            <svg viewBox="0 0 12 20" aria-hidden="true" focusable="false">
              <path d="M2 2 L10 10 L2 18" />
            </svg>
          </button>
        </div>
      )}

      <dialog className="gallery-viewer" ref={viewer} onClick={() => viewer.current?.close()} onClose={() => setOpen(null)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {open && <img src={open} alt="" />}
        <button type="button" aria-label="Close">
          Close
        </button>
      </dialog>
    </div>
  );
}
