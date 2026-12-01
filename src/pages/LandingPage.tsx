import {
  ArrowRight,
  ShoppingCart,
  Package,
  LogIn,
  LayoutDashboard,
  Menu,
  X,
  Store,
} from "lucide-react";
import { Link } from "react-router";
import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { useAuthStore } from "../store/auth.store";

// Garis gerigi ala kertas struk yang disobek
const torn = (teeth = 24) => {
  const pts = [];
  for (let i = 0; i <= teeth; i++) {
    const x = (i / teeth) * 100;
    const y = i % 2 === 0 ? 0 : 6;
    pts.push(`${x}% ${y}px`);
  }
  return `polygon(${pts.join(",")}, 100% 100%, 0% 100%)`;
};

const receiptItems = [
  { qty: "1", name: "Point of Sale", note: "Transaksi cepat, satu halaman" },
  { qty: "1", name: "Manajemen Stok", note: "Pantau & peringatan stok tipis" },
  { qty: "1", name: "Laporan Bisnis", note: "Ringkasan penjualan harian" },
];

const modules = [
  {
    icon: ShoppingCart,
    title: "Point of Sale",
    description:
      "Input pesanan, hitung total, dan selesaikan pembayaran tanpa berpindah layar.",
  },
  {
    icon: Package,
    title: "Manajemen Stok",
    description:
      "Setiap transaksi otomatis memotong stok, jadi jumlah barang selalu akurat.",
  },
  {
    icon: Store,
    title: "Laporan Bisnis",
    description:
      "Lihat produk terlaris dan omzet harian tanpa harus rekap manual.",
  },
];

const LandingPage = () => {
  const { user } = useAuthStore();
  const [mobileMenu, setMobileMenu] = useState(false);
  const dashboardLink = "/login";
  const tornTop = useMemo(() => torn(28), []);

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans text-[#1C1917] selection:bg-orange-200 selection:text-orange-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono-r { font-family: 'IBM Plex Mono', monospace; }
        .barcode {
          background-image: repeating-linear-gradient(
            90deg,
            currentColor 0px, currentColor 2px,
            transparent 2px, transparent 3px,
            currentColor 3px, currentColor 4px,
            transparent 4px, transparent 7px
          );
        }
      `}</style>

      {/* Navbar */}
      <header className="sticky inset-x-0 top-0 z-50 border-b border-stone-200 bg-[#FFFBF5]/95 backdrop-blur">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/Colorful P Logo Icon Set4 noBg.png"
              className="h-9 w-9"
              alt="Peace POS"
            />
            <span className="font-display text-lg font-bold tracking-tight">
              Peace <span className="text-orange-600">POS</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#home"
              className="font-mono-r text-[13px] text-stone-600 transition hover:text-orange-600"
            >
              home
            </a>
            <a
              href="#features"
              className="font-mono-r text-[13px] text-stone-600 transition hover:text-orange-600"
            >
              fitur
            </a>
            <a
              href="#about"
              className="font-mono-r text-[13px] text-stone-600 transition hover:text-orange-600"
            >
              tentang
            </a>
          </div>

          <div className="hidden md:block">
            <Link
              to={dashboardLink}
              className="inline-flex items-center gap-2 bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              {user ? "Dashboard" : "Masuk"}
              {user ? <LayoutDashboard size={16} /> : <LogIn size={16} />}
            </Link>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-9 w-9 items-center justify-center border border-stone-300 text-stone-700 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>

        {mobileMenu && (
          <div className="border-t border-stone-200 bg-[#FFFBF5] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4 font-mono-r text-sm">
              <a onClick={() => setMobileMenu(false)} href="#home">
                home
              </a>
              <a onClick={() => setMobileMenu(false)} href="#features">
                fitur
              </a>
              <a onClick={() => setMobileMenu(false)} href="#about">
                tentang
              </a>
              <Link
                to={dashboardLink}
                className="flex items-center justify-center gap-2 bg-orange-600 px-5 py-3 font-sans font-semibold text-white"
              >
                {user ? "Dashboard" : "Masuk"}
                {user ? <LayoutDashboard size={16} /> : <LogIn size={16} />}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24"
        >
          <div className="mx-auto grid max-w-7xl items-start gap-16 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pb-28">
            {/* Copy */}
            <div className="lg:pt-10">
              <h1 className="font-display max-w-xl text-[42px] font-bold leading-[1.1] tracking-tight sm:text-[52px] lg:text-[58px]">
                Satu sistem buat transaksi, stok, dan laporan tokomu.
              </h1>

              <p className="mt-6 max-w-md text-[16px] leading-8 text-stone-600">
                Peace POS menggantikan kasir manual, catatan stok di buku, dan
                rekap penjualan yang dihitung ulang tiap malam.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={dashboardLink}
                  className="group inline-flex items-center justify-center gap-2.5 bg-orange-600 px-7 py-4 font-semibold text-white transition hover:bg-orange-700"
                >
                  Mulai pakai
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 border border-stone-300 px-7 py-4 font-semibold text-stone-700 transition hover:border-orange-400 hover:text-orange-700"
                >
                  Lihat fitur
                </a>
              </div>

              <p className="font-mono-r mt-10 text-[12px] text-stone-400">
                dipakai untuk toko, warung, dan usaha ritel kecil
              </p>
            </div>

            {/* Receipt visual */}
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="mx-auto w-full max-w-[360px] -rotate-2 lg:ml-auto lg:mr-6"
            >
              <div
                className="bg-white px-7 pb-8 pt-9 shadow-[0_18px_45px_-20px_rgba(28,25,23,0.35)]"
                style={{ clipPath: tornTop }}
              >
                <div className="text-center">
                  <p className="font-display text-base font-bold">Peace POS</p>
                  <p className="font-mono-r mt-1 text-[11px] text-stone-400">
                    Jl. Operasional No. 1, Kudus
                  </p>
                </div>

                <div className="my-5 border-t border-dashed border-stone-300" />

                <div className="font-mono-r space-y-3 text-[13px]">
                  {receiptItems.map((item) => (
                    <div key={item.name}>
                      <div className="flex items-baseline justify-between">
                        <span>
                          {item.qty}× {item.name}
                        </span>
                        <span className="text-orange-600">termasuk</span>
                      </div>
                      <p className="text-[11px] text-stone-400">{item.note}</p>
                    </div>
                  ))}
                </div>

                <div className="my-5 border-t border-dashed border-stone-300" />

                <div className="font-mono-r flex items-center justify-between text-[13px] font-semibold">
                  <span>total</span>
                  <span>1 sistem</span>
                </div>

                <div className="mt-6 h-8 w-full text-stone-800 barcode" />
                <p className="font-mono-r mt-2 text-center text-[10px] text-stone-400">
                  no. 0001 — {new Date().getFullYear()}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features as receipt line items */}
        <section
          id="features"
          className="border-t border-stone-200 px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display max-w-lg text-3xl font-bold tracking-tight sm:text-4xl">
              Yang ada di dalam Peace POS
            </h2>

            <div className="mt-12 divide-y divide-dashed divide-stone-300 border-y border-dashed border-stone-300">
              {modules.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-5 py-7 sm:items-center"
                  >
                    <span className="font-mono-r mt-1 w-10 shrink-0 text-[13px] text-orange-600 sm:mt-0">
                      ×1
                    </span>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-orange-100 text-orange-600">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-1 max-w-md text-sm leading-6 text-stone-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About / stamp */}
        <section
          id="about"
          className="border-t border-stone-200 bg-[#FFF4E8] px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Tidak perlu lagi buka tiga aplikasi untuk satu transaksi.
              </h2>
              <p className="mt-6 max-w-md leading-8 text-stone-600">
                Kasir, stok, dan laporan berjalan dari satu tempat yang sama —
                jadi angka yang kamu lihat di laporan selalu cocok dengan apa
                yang terjadi di kasir.
              </p>
              <Link
                to={dashboardLink}
                className="mt-9 inline-flex items-center gap-2.5 bg-orange-600 px-7 py-4 font-semibold text-white transition hover:bg-orange-700"
              >
                Mulai sekarang
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative flex h-56 w-56 rotate-[-6deg] items-center justify-center rounded-full border-[3px] border-orange-600 sm:h-64 sm:w-64">
                <div className="flex h-[88%] w-[88%] items-center justify-center rounded-full border-2 border-dashed border-orange-500">
                  <div className="font-display text-center">
                    <p className="text-sm font-bold uppercase tracking-wide text-orange-700">
                      Satu Sistem
                    </p>
                    <p className="mt-1 text-[11px] text-orange-600 font-mono-r">
                      kasir · stok · laporan
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-stone-800 bg-[#1C1917] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Siap rapikan transaksi tokomu?
            </h2>
            <p className="mt-5 leading-8 text-stone-400">
              Daftar dan mulai catat penjualan, stok, dan laporan dari satu
              dashboard.
            </p>
            <Link
              to={dashboardLink}
              className="mt-9 inline-flex items-center gap-2.5 bg-orange-600 px-7 py-4 font-semibold text-white transition hover:bg-orange-700"
            >
              {user ? "Masuk ke Dashboard" : "Masuk ke Peace POS"}
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mx-auto mt-16 h-6 max-w-3xl text-stone-700 barcode" />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/Colorful P Logo Icon Set4 noBg.png"
              className="h-7 w-7"
              alt="Peace POS"
            />
            <span className="font-display font-bold">
              Peace <span className="text-orange-600">POS</span>
            </span>
          </Link>
          <p className="font-mono-r text-xs text-stone-400">© 2026 Peace POS</p>
          <p className="font-mono-r text-xs text-stone-500">
            kasir yang bikin tenang
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
