import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  buildWaUrl,
  FACEBOOK_OWNER_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOGO_PATH,
  TIKTOK_HANDLE,
  TIKTOK_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/skzoData';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './RokIcons';

export const ContactSection: React.FC = () => {
  const [copiedToast, setCopiedToast] = useState(false);

  useEffect(() => {
    if (!copiedToast) return;
    const timer = window.setTimeout(() => setCopiedToast(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copiedToast]);

  const handleCopyWhatsApp = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(WHATSAPP_NUMBER);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = WHATSAPP_NUMBER;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedToast(true);
    } catch {
      setCopiedToast(true);
    }
  };

  const waOrderHref = buildWaUrl(
    'Halo Admin Skzo Store ID, saya ingin order / konsultasi seputar jasa akun farm & joki Lohar.'
  );

  return (
    <>
      {/* Section 5: Hubungi & Ikuti Skzo Store ID */}
      <section
        id="kontak"
        className="border-b border-stone-200/80 bg-gradient-to-b from-[#FAF6F0] to-[#FFFDF9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wide text-orange-700">
              Kanal Resmi &amp; Media Sosial
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-stone-950 text-balance sm:text-3xl">
              Hubungi &amp; Ikuti Skzo Store ID
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Pastikan Anda hanya bertransaksi melalui kontak dan akun resmi di bawah ini untuk
              menghindari penipuan.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* 1. WhatsApp Business Card */}
            <div className="social-card-hover flex flex-col justify-between rounded-2xl border border-amber-300/90 bg-white p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-sm">
                    <WhatsAppIcon className="h-6 w-6" />
                  </span>
                  <span className="text-xs font-semibold text-orange-700">Prioritas Utama</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-stone-950">
                  WhatsApp Business
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  Fast Response Order &amp; Konsultasi harga serta cek slot Kingdom.
                </p>
                <p className="mt-3 font-mono text-xs font-semibold tabular-nums text-stone-900">
                  {WHATSAPP_DISPLAY}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <a
                  href={waOrderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-xs font-bold text-white transition-all hover:from-orange-600 hover:to-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Chat WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyWhatsApp}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-stone-800 transition-colors hover:border-amber-300 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  {copiedToast ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-orange-600" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-stone-500" />
                      <span>Salin Nomor WA</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 2. TikTok Card */}
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card-hover group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 hover:border-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-stone-950 text-white transition-colors group-hover:bg-orange-600">
                    <TikTokIcon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-stone-950">TikTok</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  Konten update proses pengerjaan akun farm manual &amp; testimoni pembeli.
                </p>
              </div>

              <div className="mt-6 border-t border-stone-100 pt-4 text-xs font-bold text-stone-900 group-hover:text-orange-700">
                {TIKTOK_HANDLE}
              </div>
            </a>

            {/* 3. Instagram Card */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card-hover group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 hover:border-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 text-white">
                    <InstagramIcon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-stone-950">
                  Instagram
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  Katalog akun farm siap pakai dan arsip bukti transaksi sukses.
                </p>
              </div>

              <div className="mt-6 border-t border-stone-100 pt-4 text-xs font-bold text-stone-900 group-hover:text-orange-700">
                {INSTAGRAM_HANDLE}
              </div>
            </a>

            {/* 4. Facebook Owner Card */}
            <a
              href={FACEBOOK_OWNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card-hover group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 hover:border-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-stone-950 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    <FacebookIcon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-stone-950">
                  Facebook Owner
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  Profil resmi owner &amp; interaksi langsung di komunitas RoK Indonesia.
                </p>
              </div>

              <div className="mt-6 border-t border-stone-100 pt-4 text-xs font-bold text-stone-900 group-hover:text-orange-700">
                Profil Owner Skzo Store ID
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Toast Notification for Copy WhatsApp Number */}
      {copiedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-amber-300 bg-stone-950 px-4 py-2.5 text-xs font-semibold text-white shadow-xl"
        >
          <Check className="h-4 w-4 text-amber-400" />
          <span>Nomor berhasil disalin!</span>
        </div>
      )}
    </>
  );
};

export const FooterAndFloating: React.FC = () => {
  const waOrderHref = buildWaUrl(
    'Halo Admin Skzo Store ID, saya ingin order / konsultasi seputar jasa akun farm & joki Lohar.'
  );

  return (
    <>
      {/* Quiet Footer */}
      <footer className="bg-stone-950 py-10 text-stone-300">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={LOGO_PATH}
              alt="Skzo Store ID"
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-lg border border-amber-400/40 object-cover object-top"
            />
            <div>
              <p className="font-display text-base font-extrabold text-white">Skzo Store ID</p>
              <p className="text-xs font-medium text-amber-400">KEPERCAYAAN PRIORITAS UTAMA</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-400">
            <a href="#paket-builder" className="transition-colors hover:text-white">
              Paket Builder
            </a>
            <a href="#layanan-kvk" className="transition-colors hover:text-white">
              Layanan
            </a>
            <a href="#testimoni" className="transition-colors hover:text-white">
              Testimoni
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
            <a href="#kontak" className="transition-colors hover:text-white">
              Kontak
            </a>
            <a href="#komunitas" className="transition-colors hover:text-white">
              Komunitas
            </a>
          </div>

          <p className="text-xs text-stone-500">
            © 2025–2026 Skzo Store ID · Rise of Kingdoms Indonesia
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button (compact bottom-right) */}
      <a
        href={waOrderHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Admin Skzo Store ID via WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 text-sm font-bold text-white shadow-lg shadow-orange-600/30 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:bottom-5 sm:right-5"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">Chat WhatsApp</span>
      </a>
    </>
  );
};
