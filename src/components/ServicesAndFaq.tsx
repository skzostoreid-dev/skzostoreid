import React, { useState } from 'react';
import { ChevronDown, Clock, Info, Shield, Swords } from 'lucide-react';
import { buildWaUrl, FAQ_ITEMS } from '../data/skzoData';
import {
  CornResourceSvg,
  GoldResourceSvg,
  StoneResourceSvg,
  WhatsAppIcon,
  WoodResourceSvg,
} from './RokIcons';

const UPCOMING_RESOURCES = [
  { name: 'Food', desc: 'Jagung', Icon: CornResourceSvg },
  { name: 'Wood', desc: 'Kayu', Icon: WoodResourceSvg },
  { name: 'Stone', desc: 'Batu', Icon: StoneResourceSvg },
  { name: 'Gold', desc: 'Emas', Icon: GoldResourceSvg },
];

export const AdditionalServices: React.FC = () => {
  const rssInfoWaMessage =
    'Halo Admin Skzo Store ID, saya mau menanyakan perkiraan kapan layanan Stok Resources (RSS) KvK dibuka.';

  const jokiWaMessage =
    'Halo Admin Skzo Store ID, saya mau tanya harga & slot Jasa Joki Event Lohar atau konsultasi jasa lainnya secara manual.';

  return (
    <section id="layanan-kvk" className="border-b border-stone-200/80 bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-orange-700">
            Layanan Tambahan
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-stone-950 text-balance sm:text-3xl">
            Jasa Joki Lohar &amp; Rencana Suplai Logistik KvK
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
            Informasi jujur mengenai layanan yang aktif saat ini serta layanan logistik KvK yang
            sedang dipersiapkan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Stok Resources (RSS) KvK Card — Coming Soon (7 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-amber-700">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  Status Layanan · Coming Soon
                </span>
                <span className="text-stone-500">Segera Hadir</span>
              </div>

              <h3 className="mt-3 font-display text-xl font-extrabold text-stone-950 sm:text-2xl">
                Suplai Logistik &amp; Stok RSS KvK
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                Layanan penyediaan stok resources (<strong className="font-semibold text-stone-900">Food, Wood, Stone, dan Gold</strong>)
                untuk persiapan maupun perang KvK saat ini berstatus <strong className="font-semibold text-orange-700">Coming Soon</strong> dan
                belum dibuka. Pengiriman RSS akan diumumkan kembali jika stok sudah siap.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {UPCOMING_RESOURCES.map(({ name, desc, Icon }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center rounded-xl border border-stone-200/80 bg-[#FFFDF9] p-3.5 text-center"
                  >
                    <Icon className="h-9 w-9" />
                    <span className="mt-2 font-display text-sm font-bold text-stone-950">
                      {name}
                    </span>
                    <span className="text-xs text-stone-500">{desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
              <span className="text-xs text-stone-500">
                Ingin dapat kabar saat stok RSS KvK dibuka?
              </span>
              <a
                href={buildWaUrl(rssInfoWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-stone-900 transition-colors hover:border-orange-400 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <WhatsAppIcon className="h-4 w-4 text-orange-600 shrink-0" />
                <span>Tanya Info Jadwal RSS</span>
              </a>
            </div>
          </div>

          {/* Jasa Joki Lohar & Lainnya Card (5 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-950 p-6 text-stone-100 shadow-xs sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <Swords className="h-6 w-6" />
              </div>

              <h3 className="mt-5 font-display text-xl font-extrabold text-white sm:text-2xl">
                Jasa Joki Lohar &amp; Lainnya
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                Dikerjakan 100% manual langsung oleh admin sendiri demi menjaga keamanan akun Anda.
              </p>

              <ul className="mt-6 space-y-3 border-t border-stone-800 pt-5 text-sm text-stone-200">
                <li className="flex items-start gap-2.5">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="font-semibold text-white">Tersedia:</strong> Jasa Joki Event
                    Lohar (pengerjaan manual)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  <span className="text-stone-400">
                    Belum tersedia saat ini: Joki Marauder, perawatan harian akun, dan jasa kumpul
                    RSS.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Butuh jasa lainnya di Rise of Kingdoms? Silakan tanyakan langsung ke admin.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={buildWaUrl(jokiWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Tanya Joki Lohar / Jasa Lain</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="border-b border-stone-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wide text-orange-700">
            Pertanyaan Umum
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-stone-950 text-balance sm:text-3xl">
            Informasi Keamanan, Lilith Pass, Unbind &amp; Rekber
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Jawaban ringkas seputar cara kerja Skzo Store ID sebelum Anda memesan akun farm atau jasa
            joki Lohar.
          </p>
        </div>

        <div className="mt-10 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-[#FFFDF9]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id} className="px-5 sm:px-7">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-content`}
                  onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
                >
                  <span className="font-display text-base font-bold text-stone-950 sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-orange-600 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-content`}
                    className="pb-5 pr-8 text-sm leading-relaxed text-stone-600 sm:text-base"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
