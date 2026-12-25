import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Maximize2,
  X,
} from 'lucide-react';
import { SUPPORT_MISSION } from '../data/schoolContent';
import { SafeImage } from './SafeImage';

export function SupportMissionSection() {
  const [copied, setCopied] = useState(false);
  const [qrExpanded, setQrExpanded] = useState(false);

  useEffect(() => {
    if (!qrExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrExpanded]);

  const handleCopyGcash = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_MISSION.gcashNumberRaw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="support"
      className="py-20 lg:py-28 bg-[#3D2566] text-[#FAF7F1] border-b border-[#2D1A4D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Mission narrative & impact */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#F3D97E] mb-3">
              06. Community Stewardship
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F1] tracking-tight text-balance">
              {SUPPORT_MISSION.heading}
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#FAF7F1]/85 max-w-[60ch]">
              {SUPPORT_MISSION.lead}
            </p>
            <p className="mt-3 text-sm font-medium text-[#F3D97E]">
              {SUPPORT_MISSION.appreciation}
            </p>

            <div className="mt-10 pt-8 border-t border-[#FAF7F1]/15">
              <h3 className="font-display text-xl font-semibold text-[#FAF7F1]">
                {SUPPORT_MISSION.whyTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7F1]/80 max-w-[62ch]">
                {SUPPORT_MISSION.whyIntro}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#FAF7F1]/90">
                {SUPPORT_MISSION.impactPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F3D97E] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-relaxed text-[#FAF7F1]/80 max-w-[62ch]">
                {SUPPORT_MISSION.closingNote}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6 text-sm">
                <a
                  href={`mailto:${SUPPORT_MISSION.acknowledgmentEmail}?subject=${encodeURIComponent(
                    'LCS Website Mission Support Acknowledgment'
                  )}`}
                  className="inline-flex items-center gap-2 text-[#F3D97E] border-b border-[#F3D97E]/60 pb-0.5 hover:text-[#FFD700] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {SUPPORT_MISSION.acknowledgmentEmail}
                </a>

                <a
                  href={SUPPORT_MISSION.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#FAF7F1]/75 hover:text-[#FAF7F1] transition-colors"
                >
                  Maintainer Portfolio ({SUPPORT_MISSION.accountName})
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Real GCash QR card & one-click copy */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF7F1] text-[#1F1B24] border border-[#DCD4E4] p-6 sm:p-8">
              <div className="flex items-baseline justify-between pb-4 border-b border-[#DCD4E4]">
                <h3 className="font-display text-xl font-semibold text-[#3D2566]">
                  Donate via GCash
                </h3>
                <span className="text-xs font-medium text-[#8F6B0B]">
                  Scan or Transfer
                </span>
              </div>

              <div className="mt-5 flex justify-center bg-white border border-[#DCD4E4] p-3">
                <button
                  type="button"
                  onClick={() => setQrExpanded(true)}
                  aria-label="Enlarge GCash QR Code"
                  className="block w-full max-w-[240px] aspect-[3/5] sm:aspect-[2/3] cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#B88D14]"
                >
                  <SafeImage
                    src={SUPPORT_MISSION.qrImage}
                    alt="Lahug Christian School official GCash QR Code"
                    className="w-full h-full object-contain"
                    fallbackTitle="GCash QR Code"
                  />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setQrExpanded(true)}
                  className="inline-flex items-center gap-1.5 text-[#5B3C91] hover:text-[#8F6B0B] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Enlarge QR
                </button>
                <a
                  href={SUPPORT_MISSION.qrImage}
                  download="lahug-christian-school-gcash-qr.png"
                  className="inline-flex items-center gap-1.5 text-[#5B3C91] hover:text-[#8F6B0B] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download QR
                </a>
              </div>

              <dl className="mt-6 pt-5 border-t border-[#DCD4E4] space-y-4 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <dt className="text-xs text-[#5B5463]">GCash Number</dt>
                    <dd className="font-display text-xl font-semibold text-[#3D2566] tabular-nums">
                      {SUPPORT_MISSION.gcashNumber}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyGcash}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy Number
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <dt className="text-xs text-[#5B5463]">Account Name</dt>
                  <dd className="font-medium text-[#1F1B24] mt-0.5">
                    {SUPPORT_MISSION.accountName}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded QR modal */}
      {qrExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="GCash QR Code enlarged view"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#2A1847]/90 backdrop-blur-xs"
          onClick={() => setQrExpanded(false)}
        >
          <div
            className="w-full max-w-md bg-[#FAF7F1] border border-[#DCD4E4] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#DCD4E4]">
              <div>
                <p className="font-display text-lg font-semibold text-[#3D2566]">
                  GCash QR Code
                </p>
                <p className="text-xs text-[#5B5463] tabular-nums">
                  {SUPPORT_MISSION.gcashNumber} · {SUPPORT_MISSION.accountName}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close enlarged QR code"
                onClick={() => setQrExpanded(false)}
                className="p-1.5 text-[#5B5463] hover:text-[#3D2566] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 bg-white border border-[#DCD4E4] p-3 flex justify-center">
              <SafeImage
                src={SUPPORT_MISSION.qrImage}
                alt="Lahug Christian School official GCash QR Code enlarged"
                className="w-full max-h-[68vh] object-contain"
                fallbackTitle="GCash QR Code"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <a
                href={SUPPORT_MISSION.qrImage}
                download="lahug-christian-school-gcash-qr.png"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Save Image
              </a>
              <button
                type="button"
                onClick={() => setQrExpanded(false)}
                className="px-4 py-2 text-xs font-medium border border-[#DCD4E4] text-[#3D2566] hover:bg-[#F2ECE1] transition-colors rounded-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
