import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Printer, X } from 'lucide-react';
import { NEWS_ITEMS, type NewsCategory, type NewsItem } from '../data/schoolContent';
import { SafeImage } from './SafeImage';

const BOOKMARKS_KEY = 'lcs_saved_news_v1';

const CATEGORIES: NewsCategory[] = [
  'All',
  'Event',
  'Academic',
  'Community',
  'Announcement',
];

export function NewsSection() {
  const [category, setCategory] = useState<NewsCategory>('All');
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(BOOKMARKS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered =
    category === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === category);

  const leadItem = filtered[0] ?? null;
  const secondaryItems = filtered.slice(1, 3);
  const archiveItems = filtered.slice(3);

  return (
    <section
      id="news"
      className="py-20 lg:py-28 bg-[#FAF7F1] border-b border-[#DCD4E4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCD4E4]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#8F6B0B] mb-3">
              05. News & Updates
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2566] tracking-tight text-balance">
              School notices and 2026 campus milestones.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter announcements by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2ECE1] border border-[#DCD4E4] rounded-sm self-start lg:self-end"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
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

        {/* 3-tier editorial front-page salience */}
        {leadItem && (
          <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Tier 1: Lead Featured Story */}
            <article className="lg:col-span-7 flex flex-col">
              {leadItem.image && (
                <button
                  type="button"
                  onClick={() => setActiveArticle(leadItem)}
                  className="block w-full aspect-[16/10] overflow-hidden border border-[#DCD4E4] bg-[#3D2566] text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                >
                  <SafeImage
                    src={leadItem.image}
                    alt={leadItem.imageAlt ?? leadItem.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackTitle={leadItem.title}
                  />
                </button>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5B5463] tabular-nums">
                <span className="font-medium text-[#8F6B0B]">{leadItem.category}</span>
                <span aria-hidden="true">·</span>
                <span>{leadItem.date}</span>
                <span aria-hidden="true">·</span>
                <span>{leadItem.readTime}</span>
              </div>

              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#3D2566] leading-snug text-balance">
                <button
                  type="button"
                  onClick={() => setActiveArticle(leadItem)}
                  className="text-left hover:text-[#8F6B0B] transition-colors cursor-pointer"
                >
                  {leadItem.title}
                </button>
              </h3>

              <p className="mt-3 text-[15px] sm:text-base leading-[1.7] text-[#3E3947] max-w-[65ch]">
                {leadItem.summary}
              </p>

              <div className="mt-5 flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setActiveArticle(leadItem)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B3C91] border-b border-[#B88D14] pb-0.5 hover:text-[#8F6B0B] transition-colors cursor-pointer"
                >
                  Read Full Notice
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleSave(leadItem.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5463] hover:text-[#3D2566] transition-colors cursor-pointer"
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    fill={savedIds.includes(leadItem.id) ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  {savedIds.includes(leadItem.id) ? 'Saved' : 'Save Notice'}
                </button>
              </div>
            </article>

            {/* Tier 2 & Tier 3: Secondary Features + Archive Rows */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pl-8 lg:border-l lg:border-[#DCD4E4]">
              {secondaryItems.length > 0 && (
                <div className="divide-y divide-[#DCD4E4]">
                  {secondaryItems.map((item) => (
                    <article key={item.id} className="py-6 first:pt-0">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5B5463] tabular-nums">
                        <span className="font-medium text-[#8F6B0B]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.date}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#3D2566] leading-snug">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(item)}
                          className="text-left hover:text-[#8F6B0B] transition-colors cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3E3947]">
                        {item.summary}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(item)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#5B3C91] hover:text-[#8F6B0B] transition-colors cursor-pointer"
                      >
                        Read details
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </article>
                  ))}
                </div>
              )}

              {archiveItems.length > 0 && (
                <div className="pt-6 border-t border-[#DCD4E4]">
                  <p className="text-xs font-semibold tracking-wide text-[#3D2566] mb-4">
                    More Announcements
                  </p>
                  <ul className="divide-y divide-[#DCD4E4]">
                    {archiveItems.map((item) => (
                      <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(item)}
                          className="w-full text-left group cursor-pointer"
                        >
                          <span className="block text-sm font-medium text-[#3D2566] group-hover:text-[#8F6B0B] transition-colors">
                            {item.title}
                          </span>
                          <span className="mt-1 block text-xs text-[#5B5463] tabular-nums">
                            {item.category}
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            {item.date}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Article reading modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2A1847]/75 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FAF7F1] border border-[#DCD4E4] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DCD4E4]">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5B5463] tabular-nums">
                <span className="font-medium text-[#8F6B0B]">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <button
                type="button"
                aria-label="Close announcement reader"
                onClick={() => setActiveArticle(null)}
                className="p-1.5 text-[#5B5463] hover:text-[#3D2566] hover:bg-[#F2ECE1] rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3
              id="news-modal-title"
              className="mt-6 font-display text-2xl sm:text-3xl font-semibold text-[#3D2566] leading-snug text-balance"
            >
              {activeArticle.title}
            </h3>

            {activeArticle.image && (
              <div className="mt-6 aspect-[16/9] w-full overflow-hidden border border-[#DCD4E4] bg-[#3D2566]">
                <SafeImage
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt ?? activeArticle.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeArticle.title}
                />
              </div>
            )}

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#3E3947] max-w-prose">
              {activeArticle.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCD4E4] flex flex-wrap items-center justify-between gap-4 no-print">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => toggleSave(activeArticle.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B3C91] hover:text-[#8F6B0B] cursor-pointer"
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={savedIds.includes(activeArticle.id) ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  {savedIds.includes(activeArticle.id)
                    ? 'Saved in Browser'
                    : 'Save for Later'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5463] hover:text-[#3D2566] cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  Print Notice
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 text-xs font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm cursor-pointer"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
