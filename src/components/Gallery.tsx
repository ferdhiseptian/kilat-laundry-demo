"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const { eyebrow, title, subtitle, items } = siteConfig.gallery;
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleGrid = items.slice(0, 2);
  const activeItem = items[activeIndex] ?? items[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  };

  const showPrev = () =>
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  const showNext = () =>
    setActiveIndex((prev) => (prev + 1) % items.length);

  return (
    <section
      id="galeri"
      className="border-b border-[#E2E8EE] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
          <button
            type="button"
            onClick={() => openLightbox(0)}
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#F7F9FB] px-4 py-2 text-sm font-medium text-[#111827] transition-colors hover:bg-brand-50 hover:text-brand-800"
          >
            Lihat semua ({items.length} foto)
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleGrid.map((item, idx) => (
            <figure key={item.id}>
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`Perbesar foto ${item.title}`}
                className="group block w-full overflow-hidden rounded-2xl border border-[#E2E8EE] bg-[#EAF0F2] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </button>
              <figcaption className="mt-3 flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-[#111827]">
                  {item.title}
                </span>
                <span className="text-sm text-[#4B5563]">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="gallery-dialog-title"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") showPrev();
          if (e.key === "ArrowRight") showNext();
        }}
        className="lightbox-dialog m-auto w-[min(92vw,56rem)] overflow-hidden rounded-2xl border border-[#DCE5EC] bg-white p-0 text-[#111827] shadow-2xl"
      >
        {activeItem ? (
          <div>
            <div className="relative aspect-[4/3] w-full bg-[#0B3331]">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(min-width: 1024px) 56rem, 92vw"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Tutup tampilan foto"
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B3331]/80 text-white transition-colors hover:bg-[#0B3331]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
              <div>
                <h1
                  id="gallery-dialog-title"
                  className="font-display text-lg font-semibold text-[#111827]"
                >
                  {activeItem.title}
                </h1>
                <p className="mt-0.5 text-sm text-[#4B5563]">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-1 text-xs font-medium tabular-nums text-[#6B7280]">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Foto sebelumnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#F7F9FB] text-[#111827] hover:bg-brand-50"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto berikutnya"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#F7F9FB] text-[#111827] hover:bg-brand-50"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
