import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  HISTORY_MILESTONES,
  type GalleryCategory,
} from '../data/schoolContent';
import { SafeImage } from './SafeImage';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Campus',
  'Learning',
  'Community',
];

export function HistoryGallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleGallery =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleGallery.length) % visibleGallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleGallery.length]);

  const activePhoto =
    lightboxIndex !== null ? visibleGallery[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-[#FAF7F1] border-b border-[#DCD4E4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Part A: Est. 1980 School History Timeline */}
        <div className="pb-16 lg:pb-20 border-b border-[#DCD4E4]">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-medium tracking-wider text-[#8F6B0B] mb-3">
              07. School Heritage & Campus Life
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2566] tracking-tight text-balance">
              Grounded in faith and stewardship since 1980.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HISTORY_MILESTONES.map((milestone, idx) => (
              <div key={milestone.year} className="pt-5 border-t border-[#5B3C91]/25">
                <p className="text-xs font-medium tracking-wider text-[#8F6B0B] tabular-nums">
                  0{idx + 1}. {milestone.year}
                </p>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-[#3D2566]">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3E3947]">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: Campus Gallery */}
        <div className="pt-16 lg:pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3D2566]">
                Campus Gallery
              </h3>
              <p className="mt-2 text-sm text-[#5B5463]">
                Select any photograph to view full size with keyboard or arrow navigation.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter campus gallery"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F2ECE1] border border-[#DCD4E4] rounded-sm self-start sm:self-end"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => {
                      setCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap rounded-sm cursor-pointer ${
                      active
                        ? 'bg-[#5B3C91] text-[#FAF7F1]'
                        : 'text-[#5B5463] hover:text-[#3D2566]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleGallery.map((item, idx) => (
              <figure key={item.id} className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full aspect-[4/3] overflow-hidden border border-[#DCD4E4] bg-[#F2ECE1] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                      item.id === 'gal-seal'
                        ? 'object-contain p-5 bg-white'
                        : 'object-cover'
                    }`}
                    fallbackTitle={item.title}
                  />
                </button>
                <figcaption className="mt-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-base font-semibold text-[#3D2566]">
                      {item.title}
                    </span>
                    <span className="text-xs text-[#8F6B0B] shrink-0">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B5463]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#2A1847]/90 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#FAF7F1] border border-[#DCD4E4] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#3D2566]">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                className={`w-full h-full ${
                  activePhoto.id === 'gal-seal'
                    ? 'object-contain p-8 bg-white'
                    : 'object-cover'
                }`}
                fallbackTitle={activePhoto.title}
              />

              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#2A1847]/80 text-[#FAF7F1] hover:bg-[#3D2566] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {visibleGallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleGallery.length) %
                          visibleGallery.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#2A1847]/80 text-[#FAF7F1] hover:bg-[#3D2566] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleGallery.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#2A1847]/80 text-[#FAF7F1] hover:bg-[#3D2566] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#DCD4E4]">
              <div>
                <p className="font-display text-lg font-semibold text-[#3D2566]">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-[#5B5463] mt-0.5">{activePhoto.caption}</p>
              </div>
              <p className="text-xs text-[#5B5463] tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleGallery.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
