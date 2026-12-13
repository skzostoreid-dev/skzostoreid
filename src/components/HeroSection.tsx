import React, { useState } from 'react';
import { ArrowDownRight, ShieldCheck } from 'lucide-react';
import { buildWaUrl, LOGO_PATH } from '../data/skzoData';
import {
  CornResourceSvg,
  GoldResourceSvg,
  StoneResourceSvg,
  WhatsAppIcon,
  WoodResourceSvg,
} from './RokIcons';

const HERO_RESOURCES = [
  {
    name: 'Food (Jagung)',
    detail: 'Suplai pasukan & penyembuhan perang KvK',
    Icon: CornResourceSvg,
    accentClass: 'bg-lime-50/70 border-lime-200/70',
  },
  {
    name: 'Wood (Kayu)',
    detail: 'Kebutuhan upgrade bangunan & pelatihan unit',
    Icon: WoodResourceSvg,
    accentClass: 'bg-amber-50/80 border-amber-200/80',
  },
  {
    name: 'Stone (Batu)',
    detail: 'Material utama City Hall & tembok pertahanan',
    Icon: StoneResourceSvg,
    accentClass: 'bg-stone-100/80 border-stone-200/90',
  },
  {
    name: 'Gold (Emas)',
    detail: 'Bahan krusial riset teknologi & pasukan T4/T5',
    Icon: GoldResourceSvg,
    accentClass: 'bg-yellow-50/80 border-yellow-200/80',
  },
];

export const HeroSection: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const heroWaHref = buildWaUrl(
    'Halo Admin Skzo Store ID, saya ingin tanya harga, cek stok/slot terbatas, atau negosiasi Jasa Builder Akun Farm / Joki Lohar.'
  );

  return (
    <section id="top" className="warm-hero-glow border-b border-stone-200/80">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-stone-600 sm:text-sm">
              <span className="font-semibold text-orange-700">Rise of Kingdoms Indonesia</span>
              <span aria-hidden="true">·</span>
              <span>Aktif Sejak November 2025</span>
              <span aria-hidden="true">·</span>
              <span>Dikerjakan Langsung oleh Admin</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-stone-950 text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Skzo Store ID
              <span className="mt-1.5 block bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-600 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl lg:text-[2.15rem]">
                KEPERCAYAAN PRIORITAS UTAMA
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-700 sm:text-lg">
              Spesialis Jasa Builder Akun Farm Rise of Kingdoms yang dikerjakan 100% manual oleh
              admin sendiri tanpa bot atau script ilegal. Menggunakan email Outlook baru yang bersih
              via Lilith Pass (bisa unbind ke email Google), stok terbatas, dan menerima rekber
              rekomendasi owner.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={heroWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-600 hover:to-amber-600 hover:shadow-lg hover:shadow-orange-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Tanya Harga &amp; Slot</span>
              </a>

              <a
                href="#paket-builder"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:text-base"
              >
                <span>Lihat Paket Builder</span>
                <ArrowDownRight className="h-4 w-4 text-orange-600" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-stone-600 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                Stok Terbatas · 100% Manual
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-stone-300">
                |
              </span>
              <span>Outlook + Lilith Pass (Bisa Unbind Google)</span>
              <span aria-hidden="true" className="hidden sm:inline text-stone-300">
                |
              </span>
              <span>Bisa Rekber Owner</span>
            </div>
          </div>

          {/* Right Mascot Showcase Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-orange-400/25 via-amber-300/20 to-yellow-200/10 blur-xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-amber-200/90 bg-white p-3 shadow-lg shadow-orange-950/5">
                <div className="aspect-square overflow-hidden rounded-xl bg-gradient-to-b from-orange-50 to-white">
                  {!imgFailed ? (
                    <img
                      src={LOGO_PATH}
                      alt="Maskot Resmi Skzo Store ID bermahkota emas di depan kastil dengan ikon resources Rise of Kingdoms"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-amber-50 to-white p-6 text-center">
                      <span className="font-display text-3xl font-extrabold text-stone-950">
                        Skzo Store ID
                      </span>
                      <span className="mt-2 text-xs font-semibold tracking-wide text-orange-700">
                        KEPERCAYAAN PRIORITAS UTAMA
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between px-1.5 pb-1 text-xs text-stone-600">
                  <span className="font-semibold text-stone-900">Builder &amp; Supplier RSS</span>
                  <span>Komunitas RoK Indonesia</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Rise of Kingdoms Resource Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_RESOURCES.map(({ name, detail, Icon, accentClass }) => (
            <div
              key={name}
              className={`flex items-center gap-3.5 rounded-xl border p-4 transition-transform duration-150 hover:-translate-y-0.5 ${accentClass}`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white shadow-xs">
                <Icon className="h-10 w-10" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-stone-950">{name}</p>
                <p className="mt-0.5 text-xs leading-snug text-stone-600">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
