import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  GitBranch,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Shield,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { SupportTriggerButton } from '@/components/support-modal';
import { appName, author } from '@/lib/shared';

const modules = [
  {
    number: '01',
    title: 'Pengenalan',
    href: '/docs/pengenalan',
    description: 'Kenali Rust, pasang toolchain, dan tulis program pertama Anda.',
    pages: 4,
  },
  {
    number: '02',
    title: 'Dasar-Dasar Rust',
    href: '/docs/dasar',
    description: 'Variabel, tipe data, kontrol alur, fungsi, tuple, dan array.',
    pages: 5,
  },
  {
    number: '03',
    title: 'Kepemilikan & Referensi',
    href: '/docs/kepemilikan',
    description: 'Pahami ownership, borrowing, lifetime, dan slice — inti Rust.',
    pages: 5,
  },
  {
    number: '04',
    title: 'Struct, Enum & Pattern',
    href: '/docs/struktur-data',
    description: 'Bentuk tipe data sendiri dan bongkar dengan pattern matching.',
    pages: 5,
  },
  {
    number: '05',
    title: 'Generics & Trait',
    href: '/docs/generics-traits',
    description: 'Tulis kode fleksibel dengan generics dan kontrak perilaku trait.',
    pages: 4,
  },
  {
    number: '06',
    title: 'Standard Library',
    href: '/docs/stdlib',
    description: 'Option, Result, String, Vec, HashMap, iterator, dan closure.',
    pages: 6,
  },
  {
    number: '07',
    title: 'Penanganan Error',
    href: '/docs/error-handling',
    description: 'Panic, Result, operator ?, dan tipe error buatan sendiri.',
    pages: 3,
  },
  {
    number: '08',
    title: 'Modul & Pengujian',
    href: '/docs/modul-testing',
    description: 'Organisasi kode dengan modul dan pengujian yang meyakinkan.',
    pages: 3,
  },
  {
    number: '09',
    title: 'Topik Lanjutan',
    href: '/docs/lanjutan',
    description: 'Smart pointer, konkurensi, async, unsafe, dan macro.',
    pages: 6,
  },
  {
    number: '10',
    title: 'Latihan & Proyek',
    href: '/docs/latihan',
    description: 'Bangun aplikasi CLI daftar tugas dari nol sampai teruji.',
    pages: 2,
  },
];

const features = [
  {
    icon: Shield,
    title: 'Aman tanpa garbage collector',
    description:
      'Borrow checker menangkap kesalahan memori saat kompilasi, bukan saat produksi. Tidak ada segfault, tidak ada data race.',
  },
  {
    icon: Zap,
    title: 'Performa tingkat sistem',
    description:
      'Tanpa runtime dan tanpa interpretasi. Abstraksi Rust gratis: kode aman yang Anda tulis berjalan secepat C dan C++.',
  },
  {
    icon: GitBranch,
    title: 'Konkurensi yang tenang',
    description:
      'Compiler memaksa Anda menangani akses data bersamaan. Kode paralel yang aman menjadi hal biasa, bukan keberuntungan.',
  },
  {
    icon: Wrench,
    title: 'Tooling kelas satu',
    description:
      'Cargo, rustfmt, clippy, dan rust-analyzer memberi pengalaman pengembangan yang rapi sejak hari pertama.',
  },
];

const steps = [
  {
    title: 'Baca konsepnya',
    description:
      'Setiap halaman memulai dari masalah nyata, lalu menjelaskan cara Rust menyelesaikannya. Tidak ada teori tanpa contoh.',
  },
  {
    title: 'Tulis dan jalankan',
    description:
      'Semua contoh kode bisa Anda salin ke Cargo atau Rust Playground. Ubah, rusak, lalu perbaiki — di situlah pemahaman tumbuh.',
  },
  {
    title: 'Kerjakan latihannya',
    description:
      'Setiap halaman ditutup dengan latihan singkat. Akhiri perjalanan dengan proyek CLI lengkap beserta kunci pembahasan.',
  },
];

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_0%,rgba(249,115,22,0.16),transparent_70%)]"
        />
        <div aria-hidden="true" className="rust-grid pointer-events-none absolute inset-0 text-fd-foreground opacity-60" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-fd-card/70 px-3 py-1 text-xs font-medium text-fd-muted-foreground backdrop-blur">
              <Sparkles className="size-3.5 text-fd-primary" />
              Panduan bahasa Indonesia · Berbasis Comprehensive Rust
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Belajar Rust dari nol,
              <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 bg-clip-text text-transparent">
                {' '}
                tanpa takut borrow checker.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-fd-muted-foreground">
              Kursus terstruktur dalam bahasa Indonesia: mulai dari <code className="rounded bg-fd-muted px-1.5 py-0.5 text-sm">hello world</code>,
              menembus kepemilikan dan trait, sampai konkurensi, async, dan proyek nyata.
              Ditulis ulang dan disesuaikan dari materi Comprehensive Rust milik Google.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl bg-fd-primary px-5 py-3 text-sm font-semibold text-fd-primary-foreground shadow-lg shadow-orange-600/20 transition hover:opacity-90"
              >
                Mulai Belajar
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/docs/pengenalan"
                className="inline-flex items-center gap-2 rounded-xl border bg-fd-card px-5 py-3 text-sm font-semibold transition hover:bg-fd-accent"
              >
                <BookOpen className="size-4" />
                Lihat Silabus
              </Link>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              {[
                ['10', 'modul terstruktur'],
                ['44', 'halaman materi'],
                ['100%', 'bahasa Indonesia'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-2xl font-bold tracking-tight text-fd-foreground">{value}</dt>
                  <dd className="text-fd-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Code card */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-orange-500/20 via-transparent to-red-600/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border bg-fd-card/90 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b px-4 py-3">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-amber-400" />
                <span className="size-3 rounded-full bg-emerald-400" />
                <span className="ml-3 flex items-center gap-1.5 text-xs text-fd-muted-foreground">
                  <Terminal className="size-3.5" />
                  src/main.rs
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
                <code>
                  <span className="text-fd-muted-foreground">{'// Kepemilikan tanpa salinan'}</span>
                  {'\n'}
                  <span className="text-purple-600 dark:text-purple-400">fn</span>{' '}
                  <span className="text-sky-600 dark:text-sky-400">main</span>() {'{'}
                  {'\n'}
                  {'    '}
                  <span className="text-purple-600 dark:text-purple-400">let</span>{' '}
                  bahasa = String::from(
                  <span className="text-emerald-600 dark:text-emerald-400">"Rust"</span>);
                  {'\n\n'}
                  {'    '}
                  sapa(&amp;bahasa);{' '}
                  <span className="text-fd-muted-foreground">{'// pinjam, bukan pindahkan'}</span>
                  {'\n\n'}
                  {'    '}
                  println!(
                  <span className="text-emerald-600 dark:text-emerald-400">
                    "Sedang belajar {'{'}bahasa{'}'}"
                  </span>
                  );
                  {'\n'}
                  {'}'}
                  {'\n\n'}
                  <span className="text-purple-600 dark:text-purple-400">fn</span>{' '}
                  <span className="text-sky-600 dark:text-sky-400">sapa</span>(nama: &amp;
                  <span className="text-amber-600 dark:text-amber-400">str</span>) {'{'}
                  {'\n'}
                  {'    '}
                  println!(
                  <span className="text-emerald-600 dark:text-emerald-400">
                    "Halo, {'{'}nama{'}'}!"
                  </span>
                  );
                  {'\n'}
                  {'}'}
                </code>
              </pre>
              <div className="border-t bg-fd-muted/50 px-5 py-3 font-mono text-xs text-fd-muted-foreground">
                <span className="mr-2 text-emerald-600 dark:text-emerald-400">$</span>
                cargo run
                <div className="mt-1 text-fd-foreground/80">
                  Halo, Rust!
                  <br />
                  Sedang belajar Rust
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Rust */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-fd-primary">Mengapa Rust</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Kecepatan C, keamanan tanpa kompromi.
          </h2>
          <p className="mt-4 text-fd-muted-foreground">
            Rust dipakai di kernel Linux, Android, Windows, Firefox, Cloudflare, dan AWS.
            Empat alasan berikut menjelaskan mengapa bahasa ini layak Anda pelajari.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border bg-fd-card p-5 transition hover:border-fd-primary/40 hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-xl bg-fd-primary/10 p-2.5 text-fd-primary">
                <feature.icon className="size-5" />
              </div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section id="kurikulum" className="scroll-mt-20 border-y bg-fd-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-fd-primary">Kurikulum</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Sepuluh modul, satu jalur yang jelas.
              </h2>
              <p className="mt-4 text-fd-muted-foreground">
                Setiap modul dibangun di atas modul sebelumnya. Ikuti berurutan untuk hasil terbaik,
                atau lompat ke topik yang Anda butuhkan.
              </p>
            </div>
            <Link
              href="/docs"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-fd-primary hover:underline"
            >
              Buka dokumentasi lengkap
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <Link
                key={module.number}
                href={module.href}
                className="group relative flex flex-col rounded-2xl border bg-fd-card p-5 transition hover:-translate-y-0.5 hover:border-fd-primary/50 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs font-semibold text-fd-primary">{module.number}</span>
                  <span className="text-xs text-fd-muted-foreground">{module.pages} halaman</span>
                </div>
                <h3 className="mt-3 font-semibold group-hover:text-fd-primary">{module.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
                  {module.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-fd-muted-foreground group-hover:text-fd-primary">
                  Pelajari modul
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How to learn */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-fd-primary">Cara belajar</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Belajar dengan menulis, bukan menghafal.
            </h2>
            <p className="mt-4 text-fd-muted-foreground">
              Rust terkenal karena compiler-nya cerewet. Di kursus ini, pesan error bukan musuh —
              ia adalah guru yang paling sabar.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['rustc 1.85+', 'Edisi 2024', 'Cargo', 'Tanpa prasyarat C++'].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-fd-card px-3 py-1 text-xs text-fd-muted-foreground"
                >
                  <Check className="size-3 text-emerald-500" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <ol className="space-y-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-2xl border bg-fd-card p-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-fd-primary/10 font-mono text-sm font-semibold text-fd-primary">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Author */}
      <section id="penyusun" className="scroll-mt-20 border-t bg-fd-muted/20">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 rounded-3xl border bg-fd-card p-8 shadow-sm sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-fd-primary">
                Tentang Penyusun
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {author.fullName}
              </h2>
              <p className="mt-1 text-sm font-medium text-fd-muted-foreground">
                {author.role} · <span className="text-fd-foreground">{author.handle}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                Lebih dari 10 tahun merancang dan membangun sistem skala produksi untuk enterprise,
                pemerintahan, dan kampus—termasuk platform cloud berskala jutaan pengguna serta 9 tahun
                mengajar rekayasa perangkat lunak di Banda Aceh. Aktif menyusun kurikulum terbuka
                berbasis modul terstruktur agar materi teknis lebih mudah dipelajari dalam bahasa Indonesia.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={author.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-fd-primary px-4 py-2.5 text-sm font-semibold text-fd-primary-foreground transition hover:opacity-90"
                >
                  <Globe className="size-4" />
                  Portofolio ({author.handle})
                  <ExternalLink className="size-3.5" />
                </a>
                <a
                  href={author.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border bg-fd-background px-4 py-2.5 text-sm font-semibold transition hover:bg-fd-accent"
                >
                  GitHub
                  <ExternalLink className="size-3.5" />
                </a>
                <a
                  href={author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border bg-fd-background px-4 py-2.5 text-sm font-semibold transition hover:bg-fd-accent"
                >
                  LinkedIn
                  <ExternalLink className="size-3.5" />
                </a>
                <a
                  href={`mailto:${author.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border bg-fd-background px-4 py-2.5 text-sm font-semibold transition hover:bg-fd-accent"
                >
                  <Mail className="size-4" />
                  Email
                </a>
                <SupportTriggerButton variant="inline" />
              </div>
            </div>

            <div className="rounded-2xl border bg-fd-muted/40 p-6">
              <div className="flex items-center gap-2 text-xs font-medium text-fd-muted-foreground">
                <MapPin className="size-3.5 text-fd-primary" />
                {author.location}
              </div>
              <blockquote className="mt-4 border-l-2 border-fd-primary pl-4 text-sm italic leading-relaxed text-fd-foreground">
                “Building course material that outlives the semester.”
              </blockquote>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t pt-5 text-sm">
                <div>
                  <dt className="text-xl font-bold tracking-tight text-fd-foreground">10+ thn</dt>
                  <dd className="text-xs text-fd-muted-foreground">Sistem produksi</dd>
                </div>
                <div>
                  <dt className="text-xl font-bold tracking-tight text-fd-foreground">9 thn</dt>
                  <dd className="text-xs text-fd-muted-foreground">Mengajar &amp; ICT</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-fd-card to-fd-muted/60 px-8 py-14 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(249,115,22,0.18),transparent_70%)]"
          />
          <div className="relative">
            <Logo className="mx-auto size-14" />
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Siap menulis Rust pertama Anda?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-fd-muted-foreground">
              Mulai dari nol, ikuti sepuluh modul, dan akhiri dengan aplikasi CLI yang benar-benar berjalan.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/docs/pengenalan"
                className="inline-flex items-center gap-2 rounded-xl bg-fd-primary px-6 py-3 text-sm font-semibold text-fd-primary-foreground shadow-lg shadow-orange-600/20 transition hover:opacity-90"
              >
                <Zap className="size-4" />
                Mulai dari Pengenalan
              </Link>
              <Link
                href="/docs/latihan"
                className="inline-flex items-center gap-2 rounded-xl border bg-fd-background px-6 py-3 text-sm font-semibold transition hover:bg-fd-accent"
              >
                <GraduationCap className="size-4" />
                Langsung ke Proyek
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-fd-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Logo className="size-6" />
              <span className="font-medium text-fd-foreground">{appName}</span>
              <span aria-hidden="true">·</span>
              <span>
                Disusun oleh{' '}
                <a
                  href={author.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-fd-foreground underline underline-offset-2 hover:text-fd-primary"
                >
                  {author.name}
                </a>{' '}
                ({author.handle})
              </span>
            </div>
            <SupportTriggerButton variant="footer" />
          </div>
          <p className="max-w-xl text-xs leading-relaxed">
            Materi disusun ulang dan diterjemahkan ke bahasa Indonesia berdasarkan{' '}
            <a
              href="https://google.github.io/comprehensive-rust/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-fd-foreground underline underline-offset-2"
            >
              Comprehensive Rust
            </a>{' '}
            milik Google (lisensi Apache-2.0). Proyek ini bukan produk resmi Google.
          </p>
        </div>
      </footer>
    </main>
  );
}
