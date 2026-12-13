import React, { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/skzoData';
import { InstagramIcon } from './RokIcons';

const ELFSIGHT_SCRIPT_SRC = 'https://elfsightcdn.com/platform.js';
const ELFSIGHT_APP_CLASS = 'elfsight-app-e03b9491-b072-42cd-8e3a-9325e7ce0635';

export const TestimonialsFeed: React.FC = () => {
  useEffect(() => {
    const existingScript = document.querySelector(`script[src="${ELFSIGHT_SCRIPT_SRC}"]`);
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = ELFSIGHT_SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <section
      id="testimoni"
      className="border-b border-stone-200/80 bg-[#FFFDF9] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wide text-orange-700">
            Rekam Jejak &amp; Transparansi
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-stone-950 text-balance sm:text-3xl">
            Bukti Transaksi &amp; Testimoni Real-Time
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Update transaksi terbaru langsung dari Instagram resmi Skzo Store ID
          </p>
        </div>

        {/* Wadah Embed Instagram (Elfsight Live Feed) */}
        <div className="mt-10 rounded-2xl border border-amber-300/80 bg-white p-4 shadow-sm shadow-orange-500/5 sm:p-6 lg:p-8">
          {/* Elfsight Instagram Feed | Untitled Instagram Feed */}
          <div className={ELFSIGHT_APP_CLASS} data-elfsight-app-lazy />
        </div>

        {/* Bottom Instagram CTA */}
        <div className="mt-8 flex justify-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          >
            <InstagramIcon className="h-5 w-5 shrink-0" />
            <span>Lihat Semua Testimoni di {INSTAGRAM_HANDLE}</span>
            <ExternalLink className="h-4 w-4 shrink-0 opacity-90" />
          </a>
        </div>
      </div>
    </section>
  );
};
