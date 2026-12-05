'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Check, Coffee, Copy, Heart, X } from 'lucide-react';
import QRCode from 'qrcode';
import { cn } from '@/lib/cn';

export type SupportMethodId = 'paypal' | 'trakteer' | 'saweria';

export interface SupportMethod {
  id: SupportMethodId;
  label: string;
  url: string;
  displayUrl: string;
}

export const SUPPORT_METHODS: readonly SupportMethod[] = [
  {
    id: 'paypal',
    label: 'PayPal',
    url: 'https://paypal.me/hendartea',
    displayUrl: 'paypal.me/hendartea',
  },
  {
    id: 'trakteer',
    label: 'Trakteer',
    url: 'https://trakteer.id/mahendar_dwi_payana',
    displayUrl: 'trakteer.id/mahendar_dwi_payana',
  },
  {
    id: 'saweria',
    label: 'Saweria',
    url: 'https://saweria.co/hendartea',
    displayUrl: 'saweria.co/hendartea',
  },
] as const;

interface SupportContextValue {
  open: boolean;
  activeMethod: SupportMethodId;
  openSupport: (method?: SupportMethodId) => void;
  closeSupport: () => void;
  setActiveMethod: (method: SupportMethodId) => void;
}

const SupportContext = createContext<SupportContextValue | null>(null);

export function useSupport(): SupportContextValue {
  const ctx = useContext(SupportContext);
  if (!ctx) {
    throw new Error('useSupport must be used within a SupportProvider');
  }
  return ctx;
}

function QrCodeSvg({ url, label }: { url: string; label: string }) {
  const { size, pathData } = useMemo(() => {
    const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const margin = 2;
    const total = count + margin * 2;
    const parts: string[] = [];

    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (qr.modules.get(row, col)) {
          parts.push(`M${col + margin},${row + margin}h1v1h-1z`);
        }
      }
    }

    return { size: total, pathData: parts.join('') };
  }, [url]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Kode QR untuk membuka ${label}`}
      shapeRendering="crispEdges"
      className="size-40 sm:size-44"
    >
      <rect width={size} height={size} fill="#ffffff" />
      <path d={pathData} fill="#18181b" />
    </svg>
  );
}

export function SupportModal() {
  const { open, activeMethod, closeSupport, setActiveMethod } = useSupport();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const method = useMemo(
    () => SUPPORT_METHODS.find((m) => m.id === activeMethod) ?? SUPPORT_METHODS[0],
    [activeMethod],
  );

  useEffect(() => {
    setCopied(false);
  }, [activeMethod, open]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSupport();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeSupport]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(method.url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = method.url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  }, [method.url]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Tutup jendela dukungan"
        onClick={closeSupport}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Sheet */}
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border bg-fd-card text-fd-card-foreground shadow-2xl">
        {/* Top warm Rust accent bar */}
        <div
          aria-hidden="true"
          className="mx-auto h-1.5 w-24 rounded-b-full bg-gradient-to-r from-orange-500 via-orange-600 to-red-600"
        />

        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Tutup"
          onClick={closeSupport}
          className="absolute top-4 right-4 inline-flex size-9 items-center justify-center rounded-xl border bg-fd-background/80 text-fd-muted-foreground transition hover:bg-fd-accent hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring"
        >
          <X className="size-4" />
        </button>

        <div className="grid md:grid-cols-[1.2fr_0.8fr]">
          {/* Left column: Copy, tabs, actions */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-full border border-fd-primary/30 bg-fd-primary/10 text-fd-primary">
                <Coffee className="size-5" />
              </span>
              <span className="font-mono text-xs font-medium tracking-widest text-fd-muted-foreground uppercase">
                DUKUNGAN / 01
              </span>
            </div>

            <h2
              id="support-modal-title"
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Traktir kopi untuk Belajar Rust?
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-fd-muted-foreground">
              Belajar Rust gratis dan bebas iklan. Jika panduan ini membantu Anda belajar, dukungan
              kecil Anda sangat berarti untuk menjaga materi tetap hidup dan ter-update.
            </p>

            <p className="mt-5 font-mono text-[11px] font-medium tracking-wider text-fd-muted-foreground uppercase">
              PILIH METODE DUKUNGAN
            </p>

            {/* Method tabs */}
            <div
              role="tablist"
              aria-label="Metode dukungan"
              className="mt-2.5 flex flex-wrap gap-2"
            >
              {SUPPORT_METHODS.map((item) => {
                const selected = item.id === method.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveMethod(item.id)}
                    className={cn(
                      'rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring',
                      selected
                        ? 'bg-fd-primary text-fd-primary-foreground shadow-sm shadow-orange-600/20'
                        : 'border border-dashed border-fd-border bg-fd-background/60 text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground',
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={method.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-fd-primary px-4 py-2.5 text-sm font-semibold text-fd-primary-foreground shadow-md shadow-orange-600/20 transition hover:opacity-90 sm:flex-initial"
              >
                <Heart className="size-4" />
                <span className="underline underline-offset-4">Dukung via {method.label}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border bg-fd-background px-3.5 py-2.5 text-sm font-medium text-fd-foreground transition hover:bg-fd-accent sm:flex-initial"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-emerald-500" />
                    <span>Tautan disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4 text-fd-muted-foreground" />
                    <span>Salin tautan</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct URL */}
            <div className="mt-3">
              <a
                href={method.url}
                target="_blank"
                rel="noreferrer noopener"
                className="font-mono text-xs text-fd-muted-foreground underline underline-offset-4 transition hover:text-fd-primary"
              >
                {method.displayUrl}
              </a>
            </div>

            {/* Disclaimer */}
            <p className="mt-5 border-t border-dashed pt-4 text-xs leading-relaxed text-fd-muted-foreground">
              Dukungan diproses langsung oleh penyedia pembayaran pilihan Anda. Belajar Rust tidak
              menyimpan detail pembayaran apa pun.
            </p>
          </div>

          {/* Right column: QR code panel */}
          <div className="flex flex-col items-center justify-center border-t border-dashed bg-fd-muted/30 p-6 sm:p-8 md:border-t-0 md:border-s">
            <div className="-rotate-1 rounded-2xl border border-dashed border-neutral-300 bg-white p-3.5 shadow-lg transition-transform duration-200 hover:rotate-0">
              <QrCodeSvg url={method.url} label={method.label} />
            </div>

            <p className="mt-4 text-center text-sm font-medium italic text-fd-foreground/85">
              Pindai untuk membuka {method.label}
            </p>
            <p className="mt-1 text-center font-mono text-[10px] tracking-widest text-fd-muted-foreground uppercase">
              TERIMA KASIH ATAS DUKUNGANNYA.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SupportProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [activeMethod, setActiveMethod] = useState<SupportMethodId>('paypal');

  const openSupport = useCallback((method?: SupportMethodId) => {
    if (method) setActiveMethod(method);
    setOpen(true);
  }, []);

  const closeSupport = useCallback(() => {
    setOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      open,
      activeMethod,
      openSupport,
      closeSupport,
      setActiveMethod,
    }),
    [open, activeMethod, openSupport, closeSupport],
  );

  return (
    <SupportContext.Provider value={value}>
      {children}
      <SupportModal />
    </SupportContext.Provider>
  );
}

export function SupportTriggerButton({
  variant = 'nav',
  className,
}: {
  variant?: 'nav' | 'inline' | 'footer';
  className?: string;
}) {
  const { openSupport } = useSupport();

  if (variant === 'inline') {
    return (
      <button
        type="button"
        onClick={() => openSupport()}
        className={cn(
          'inline-flex items-center gap-2 rounded-xl border border-fd-primary/30 bg-fd-primary/10 px-4 py-2.5 text-sm font-semibold text-fd-primary transition hover:bg-fd-primary hover:text-fd-primary-foreground',
          className,
        )}
      >
        <Heart className="size-4" />
        Dukung Proyek
      </button>
    );
  }

  if (variant === 'footer') {
    return (
      <button
        type="button"
        onClick={() => openSupport()}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border bg-fd-card px-3.5 py-1.5 text-xs font-semibold text-fd-foreground transition hover:border-fd-primary/50 hover:bg-fd-accent',
          className,
        )}
      >
        <Heart className="size-3.5 text-fd-primary" />
        Dukung Belajar Rust
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openSupport()}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-fd-primary/30 bg-fd-primary/10 px-3 py-1.5 text-xs font-semibold text-fd-primary transition hover:bg-fd-primary hover:text-fd-primary-foreground',
        className,
      )}
    >
      <Heart className="size-3.5" />
      <span>Dukung</span>
    </button>
  );
}
