import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SCHOOL_PROFILE } from '../data/schoolContent';

interface NavbarProps {
  activeSection: string;
  onInquireClick: () => void;
}

const NAV_LINKS = [
  { href: '#programs', id: 'programs', label: 'Programs' },
  { href: '#admissions', id: 'admissions', label: 'Admissions' },
  { href: '#resources', id: 'resources', label: 'Resources' },
  { href: '#news', id: 'news', label: 'News' },
  { href: '#support', id: 'support', label: 'Support' },
] as const;

export function Navbar({ activeSection, onInquireClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleInquiryAction = () => {
    setMenuOpen(false);
    onInquireClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F1]/95 backdrop-blur-sm border-b border-[#DCD4E4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#3D2566] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88D14]"
        >
          {SCHOOL_PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88D14] ${
                  isActive
                    ? 'text-[#3D2566]'
                    : 'text-[#5B5463] hover:text-[#3D2566]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#B88D14] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleInquiryAction}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88D14]"
          >
            Inquire Now
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#3D2566] hover:bg-[#F2ECE1] transition-colors rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B88D14]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#DCD4E4] bg-[#FAF7F1] px-5 pt-4 pb-6">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#DCD4E4]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-base font-medium text-[#3D2566] hover:text-[#8F6B0B] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#faculty"
              onClick={handleLinkClick}
              className="py-3.5 text-base font-medium text-[#3D2566] hover:text-[#8F6B0B] transition-colors"
            >
              Faculty
            </a>
            <a
              href="#gallery"
              onClick={handleLinkClick}
              className="py-3.5 text-base font-medium text-[#3D2566] hover:text-[#8F6B0B] transition-colors"
            >
              Gallery & History
            </a>
          </nav>
          <div className="pt-5">
            <button
              type="button"
              onClick={handleInquiryAction}
              className="w-full py-3 px-5 text-sm font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm cursor-pointer"
            >
              Inquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
