import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/portfolioData';
import { BlockBuilder, WordBuilder } from './CreationEffects';

type GalleryFilter = 'Featured' | 'All' | 'Hackathon' | 'Sports';
const GALLERY_TABS: GalleryFilter[] = ['Featured', 'All', 'Hackathon', 'Sports'];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('Featured');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const visiblePhotos = GALLERY_PHOTOS.filter((photo) => {
    if (filter === 'Featured') return photo.featured;
    if (filter === 'All') return true;
    return photo.category === filter;
  });

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, visiblePhotos.length]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  return (
    <section id="gallery" className="border-b border-white/10 bg-[#060606] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500] sm:text-[11px]">
              VISUAL ARCHIVE
            </p>
            <WordBuilder
              as="h2"
              mode="char"
              wordDelayMs={34}
              agentId="portrait"
              className="mt-2 font-display text-[clamp(2.85rem,9vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.015em] text-white"
              lines={[{ text: 'TRACK, STAGE & MOMENTS' }]}
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap items-center gap-1 border border-white/15 bg-[#0E0E0E] p-1"
          >
            {GALLERY_TABS.map((tab) => {
              const isActive = filter === tab;
              const label =
                tab === 'Featured'
                  ? 'Featured (4)'
                  : tab === 'All'
                    ? `All (${GALLERY_PHOTOS.length})`
                    : `${tab} (${GALLERY_PHOTOS.filter((p) => p.category === tab).length})`;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(tab);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[38px] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] sm:text-[11px] ${
                    isActive
                      ? 'bg-[#FF5500] text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {visiblePhotos.map((photo, idx) => {
            const isFailed = failedIds[photo.id];
            const gridSpanClass =
              filter === 'Featured'
                ? photo.aspectClass
                : 'md:col-span-6 lg:col-span-4 aspect-[4/5] md:aspect-auto md:h-[400px]';

            return (
              <BlockBuilder
                key={photo.id}
                delayMs={(idx % 3) * 60}
                agentId={idx % 2 === 0 ? 'portrait' : 'speed'}
                className={gridSpanClass}
              >
                <div className="group relative h-full w-full overflow-hidden border border-white/12 bg-[#0E0E0E]">
                  {!isFailed ? (
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                        photo.objectPositionClass ?? 'object-center'
                      } ${photo.isGrayscale ? 'grayscale contrast-125' : ''}`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0E0E0E] p-6 text-center">
                      <p className="font-display text-2xl uppercase text-white">
                        {photo.title}
                      </p>
                      <p className="mt-2 text-xs text-zinc-400">{photo.location}</p>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Open ${photo.title} in fullscreen gallery`}
                    className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5500]"
                  />

                  <div className="pointer-events-none absolute top-4 right-4 z-20">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-black/70 text-white backdrop-blur-sm transition-colors group-hover:border-[#FF5500] group-hover:text-[#FF5500]">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 p-5 sm:p-6">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FF5500] sm:text-[11px]">
                      {photo.year} · {photo.location}
                    </p>
                    <h3 className="mt-1 font-display text-2xl uppercase tracking-tight text-white sm:text-3xl">
                      {photo.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-200 sm:text-sm">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </BlockBuilder>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF5500]">
                {activeIndex + 1} / {visiblePhotos.length} · {activePhoto.year} ·{' '}
                {activePhoto.location}
              </p>
              <h3 className="font-display text-2xl uppercase text-white sm:text-3xl">
                {activePhoto.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery lightbox"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                )
              }
              aria-label="Previous photo"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-black/75 text-white transition-colors hover:border-[#FF5500] hover:text-[#FF5500] sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              referrerPolicy="no-referrer"
              className={`max-h-[72vh] max-w-full border border-white/15 object-contain ${
                activePhoto.isGrayscale ? 'grayscale contrast-125' : ''
              }`}
            />

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % visiblePhotos.length)}
              aria-label="Next photo"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-black/75 text-white transition-colors hover:border-[#FF5500] hover:text-[#FF5500] sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p
            className="mx-auto max-w-2xl text-center text-sm text-zinc-300"
            onClick={(e) => e.stopPropagation()}
          >
            {activePhoto.caption}
          </p>
        </div>
      )}
    </section>
  );
}
