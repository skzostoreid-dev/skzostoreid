import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildWaUrl, NAVBAR_LOGO_PATH } from '../data/skzoData';
import { WhatsAppIcon } from './RokIcons';

const NAV_LINKS = [
  { href: '#paket-builder', label: 'Paket Builder' },
  { href: '#layanan-kvk', label: 'Layanan' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#kontak', label: 'Kontak' },
  { href: '#komunitas', label: 'Komunitas' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalWaHref = buildWaUrl(
    'Halo Admin Skzo Store ID, saya ingin konsultasi mengenai layanan Rise of Kingdoms.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FFFDF9]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-amber-300/80 bg-orange-50">
            <img
              src={NAVBAR_LOGO_PATH}
              alt="Logo Maskot Skzo Store ID"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-stone-950">
            Skzo Store ID
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-stone-950 hover:underline hover:decoration-orange-500 hover:decoration-2 hover:underline-offset-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={generalWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-orange-600 hover:to-amber-600 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Chat Admin</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-800 transition-colors hover:bg-stone-100 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-[#FFFDF9] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-amber-50 hover:text-stone-950"
              >
                {link.label}
              </a>
            ))}
            <a
              href={generalWaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Chat Admin via WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
