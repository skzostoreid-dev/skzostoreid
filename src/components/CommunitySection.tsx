import React from 'react';
import { ArrowUpRight, Users } from 'lucide-react';
import { FACEBOOK_GROUP_URL, WHATSAPP_GROUP_URL } from '../data/skzoData';
import { FacebookIcon, WhatsAppIcon } from './RokIcons';

export const CommunitySection: React.FC = () => {
  return (
    <section
      id="komunitas"
      className="relative overflow-hidden border-t border-orange-400/40 bg-gradient-to-br from-orange-600 via-amber-500 to-orange-500 py-16 text-white sm:py-20"
    >
      {/* Subtle warm radial glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.22),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(124,45,18,0.22),transparent_52%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-amber-50">
            <Users className="h-4 w-4" />
            <span>Komunitas Player Rise of Kingdoms Indonesia</span>
          </div>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-white text-balance sm:text-3xl lg:text-4xl">
            Gabung Komunitas Resmi Skzo Store ID
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-amber-50/95 sm:text-base">
            Wadah marketplace, diskusi seputar Rise of Kingdoms, serta tempat mencari teman bermain
            bersama player Indonesia lainnya.
          </p>
        </div>

        {/* 2 Interactive Community Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Kartu 1: Komunitas WhatsApp Skzo Store ID */}
          <article className="social-card-hover flex flex-col justify-between rounded-2xl border border-amber-200/90 bg-white p-6 text-stone-950 shadow-lg shadow-orange-950/15 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-13 w-13 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-sm">
                  <WhatsAppIcon className="h-7 w-7" />
                </span>
                <span className="text-xs font-bold text-orange-700">Marketplace &amp; Mabar</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-extrabold text-stone-950 sm:text-2xl">
                Grup WhatsApp Skzo Store ID
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-base">
                Grup marketplace Rise of Kingdoms, diskusi strategi dan perkembangan akun, serta
                tempat mencari teman bermain dan rekan satu Kingdom.
              </p>
            </div>

            <div className="mt-7">
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:from-orange-600 hover:to-amber-600 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Gabung Grup WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </article>

          {/* Kartu 2: Komunitas Facebook Skzo Store ID */}
          <article className="social-card-hover flex flex-col justify-between rounded-2xl border border-amber-200/90 bg-white p-6 text-stone-950 shadow-lg shadow-orange-950/15 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-13 w-13 items-center justify-center rounded-xl bg-stone-950 text-amber-400 shadow-sm">
                  <FacebookIcon className="h-7 w-7" />
                </span>
                <span className="text-xs font-bold text-stone-600">Marketplace &amp; Diskusi</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-extrabold text-stone-950 sm:text-2xl">
                Grup Facebook Skzo Store ID
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-base">
                Forum marketplace jual beli kebutuhan RoK, ruang diskusi seputar Rise of Kingdoms,
                sekaligus tempat mencari teman bermain dan membangun aliansi bersama.
              </p>
            </div>

            <div className="mt-7">
              <a
                href={FACEBOOK_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-stone-950 px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 sm:w-auto"
              >
                <FacebookIcon className="h-4 w-4 shrink-0" />
                <span>Gabung Grup Facebook</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
