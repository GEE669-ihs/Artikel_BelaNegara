'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Semua Artikel', href: '/' },
  { name: 'Wawasan Kebangsaan', href: '/kategori/wawasan-kebangsaan' },
  { name: 'Generasi Muda', href: '/kategori/generasi-muda' },
  { name: 'Digital', href: '/kategori/digital' },
  { name: 'Lingkungan', href: '/kategori/lingkungan' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isArticlePage = pathname.startsWith('/artikel/');

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top Title Area (scrolls naturally with page) */}
      <header className="bg-paper">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-7 pb-5 text-center">
          <Link href="/" className="inline-block group">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-bottle-700 mb-1">
              Publikasi Mahasiswa UPN Veteran Jawa Timur
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-[2.5rem] font-bold tracking-tight text-bottle-950 group-hover:text-bottle-800 transition-colors">
              Artikel Bela Negara
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 mt-1 font-serif italic">
              Dokumentasi Kegiatan dan Pemikiran Aksi Kebangsaan Mahasiswa
            </p>
          </Link>
        </div>
      </header>

      {/* Navigation Bar: sticky only on listing/info pages, normal scroll on article pages */}
      <nav
        className={`border-y border-bottle-900/10 py-2 bg-paper ${
          isArticlePage ? '' : 'sticky top-0 z-40'
        }`}
        aria-label="Navigasi Utama"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center w-full space-x-6 text-xs sm:text-sm">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`transition-colors py-1.5 whitespace-nowrap ${
                    isActive
                      ? 'text-bottle-950 font-bold border-b-2 border-bottle-900'
                      : 'text-ink-700 hover:text-bottle-950'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center justify-between w-full">
            <span className="text-xs font-semibold text-bottle-800 uppercase tracking-wider">
              Menu Kategori
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] px-3.5 text-xs font-semibold text-bottle-900 rounded border border-bottle-900/20 hover:bg-bottle-50 active:bg-bottle-100 transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileMenuOpen ? 'Tutup' : 'Pilih Menu'}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden border-t border-bottle-900/10 mt-2 px-4 pt-2 pb-2 space-y-1 bg-paper"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 px-3 rounded text-sm transition-colors ${
                    isActive
                      ? 'text-bottle-950 font-bold bg-bottle-100/60'
                      : 'text-ink-700 hover:text-bottle-950 hover:bg-bottle-50/70'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}
