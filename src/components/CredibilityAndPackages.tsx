import React from 'react';
import { Check, Crown } from 'lucide-react';
import {
  BUILDER_PACKAGES,
  buildWaUrl,
  CREDIBILITY_POINTS,
} from '../data/skzoData';
import { WhatsAppIcon } from './RokIcons';

export const CredibilityAndPackages: React.FC = () => {
  return (
    <>
      {/* Section 1: Profil & Kredibilitas */}
      <section id="profil" className="border-b border-stone-200/80 bg-[#FAF6F0] py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-orange-700">
              Profil &amp; Standar Pengerjaan
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-stone-950 text-balance sm:text-3xl">
              Dikerjakan Langsung oleh Admin, Aman &amp; Transparan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
              Sejak November 2025, Skzo Store ID mengerjakan seluruh akun secara manual sendiri tanpa
              perantara tim massal demi menjaga keamanan akun utama dan kepercayaan pembeli.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CREDIBILITY_POINTS.map((item) => (
              <div
                key={item.index}
                className="rounded-xl border border-stone-200/90 bg-white p-6 transition-shadow duration-150 hover:shadow-sm"
              >
                <span className="font-display text-xl font-extrabold tabular-nums text-orange-600">
                  {item.index}.
                </span>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-stone-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Daftar Paket Jasa Builder Akun Farm */}
      <section id="paket-builder" className="border-b border-stone-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-orange-700">
                Jasa Builder Akun Farm · Stok Terbatas
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-stone-950 text-balance sm:text-3xl">
                Pilih Paket Farm Sesuai Target Kingdom Anda
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-stone-600">
              Stok terbatas karena dikerjakan langsung oleh admin. Spesifikasi di tiap paket dapat
              disesuaikan menurut hasil negosiasi via WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {BUILDER_PACKAGES.map((pkg) => {
              const isBestSeller = Boolean(pkg.isPopular);
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ${
                    isBestSeller
                      ? 'border-orange-400 bg-gradient-to-b from-amber-50/70 via-white to-white shadow-lg shadow-orange-500/10'
                      : 'border-stone-200 bg-white hover:border-amber-300 hover:shadow-md'
                  }`}
                >
                  {/* Highlight Banner for Best Seller */}
                  {isBestSeller ? (
                    <div className="flex items-center justify-between bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-bold text-white">
                      <span className="inline-flex items-center gap-1.5">
                        <Crown className="h-4 w-4" />
                        Best Seller · Paling Populer
                      </span>
                      <span className="tabular-nums">6–7 Hari</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between border-b border-stone-100 bg-stone-50/70 px-5 py-2.5 text-xs font-semibold text-stone-600">
                      <span>{pkg.subtitle}</span>
                      <span className="tabular-nums">{pkg.duration}</span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-stone-950">
                        {pkg.name}
                      </h3>
                      <p className="mt-1 text-sm text-stone-600">{pkg.subtitle}</p>
                    </div>

                    {/* Key Specs Grid */}
                    <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-3.5 text-xs">
                      <div>
                        <dt className="text-stone-500">Target Level</dt>
                        <dd className="mt-0.5 font-semibold tabular-nums text-stone-950">
                          {pkg.cityHall}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-stone-500">Kapasitas</dt>
                        <dd className="mt-0.5 font-semibold tabular-nums text-stone-950">
                          {pkg.cartCapacity}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-stone-500">Status VIP</dt>
                        <dd className="mt-0.5 font-semibold tabular-nums text-stone-950">
                          {pkg.vipLevel}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-stone-500">Gems / Proses</dt>
                        <dd className="mt-0.5 font-semibold tabular-nums text-stone-950">
                          {pkg.gemsEstimate}
                        </dd>
                      </div>
                    </dl>

                    {/* Detailed Features */}
                    <ul className="mt-5 flex-1 space-y-2.5 text-sm text-stone-700">
                      {pkg.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isBestSeller ? 'text-orange-600' : 'text-amber-600'
                            }`}
                          />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* WhatsApp CTA */}
                    <div className="mt-7 pt-2">
                      <a
                        href={buildWaUrl(pkg.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 ${
                          isBestSeller
                            ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20 hover:from-orange-600 hover:to-amber-600'
                            : 'bg-stone-950 text-white hover:bg-stone-800'
                        }`}
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{pkg.ctaLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-xl border border-stone-200 bg-[#FAF6F0] px-5 py-4 text-center text-xs leading-relaxed text-stone-700 sm:text-sm">
            <strong className="font-semibold text-stone-950">Info Negosiasi &amp; Pembayaran:</strong>{' '}
            Spesifikasi tiap paket dapat disesuaikan berdasarkan hasil negosiasi, dan stok terbatas
            karena pengerjaan murni oleh admin sendiri. Transaksi dapat langsung chat owner atau
            menggunakan <strong className="font-semibold text-stone-950">rekber rekomendasi owner</strong>.
          </div>
        </div>
      </section>
    </>
  );
};
