"use client"
import { useState, useEffect, useRef, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from "./Header.module.css";

const NAV_ITEMS = [
  { label: 'Cameras', mobileLabel: 'CAMERAS', category: 'cameras' },
  { label: 'Lighting', mobileLabel: 'LIGHTING', category: 'lighting' },
  { label: 'Audio', mobileLabel: 'AUDIO', category: 'audio' },
  { label: 'Lenses & Optics', mobileLabel: 'LENSES & OPTICS', category: 'lenses' },
  { label: 'Accessories', mobileLabel: 'ACCESSORIES', category: 'accessories' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!isSearchOpen) return;

    searchInputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  const submitSearch = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    setIsSearchOpen(false);
    setIsMenuOpen(false);

    if (!trimmed) {
      router.push('/catalogue');
      return;
    }

    router.push(`/catalogue?search=${encodeURIComponent(trimmed)}`);
  };

  const handleOverlaySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitSearch(searchQuery);
  };

  const handleMobileSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitSearch(searchQuery);
  };

  const mobileMenuClassName = isMenuOpen
    ? `${styles.mobileMenu} ${styles.open}`
    : styles.mobileMenu;

  const searchIconClassName = isSearchOpen
    ? `${styles.iconButton} ${styles.iconButtonActive}`
    : styles.iconButton;

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => {
            setIsSearchOpen(false);
            setIsMenuOpen((prev) => !prev);
          }}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        <Link href="/" className={styles.logo}>
          <img src="/logo.svg" alt="LUX IPSUM" className={styles.logoImg} />
        </Link>

        <div className={styles.leftNav}>
          <nav className={styles.desktopNav}>
            {NAV_ITEMS.map((item) => (
              <Link key={item.category} href={`/catalogue?category=${item.category}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              aria-label="Search"
              aria-expanded={isSearchOpen}
              onClick={() => {
                setIsMenuOpen(false);
                setIsSearchOpen((prev) => !prev);
              }}
              className={searchIconClassName}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <Link href="/cart" aria-label="Cart" className={styles.iconButton}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            </Link>

            <Link href="/profile" aria-label="Profile" className={styles.profileAvatar}>
              <img src="/avatar-placeholder.png" alt="User profile" />
            </Link>
          </div>
        </div>
      </div>

      {isSearchOpen && (
        <div
          className={styles.searchOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Search catalogue"
        >
          <button
            type="button"
            className={styles.searchCloseBtn}
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <form onSubmit={handleOverlaySubmit} className={styles.searchBox}>
            <label htmlFor="header-search-input" className={styles.searchLabel}>
              Search by brand, product type &amp; more...
            </label>
            <div className={styles.searchControls}>
              <input
                ref={searchInputRef}
                id="header-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                autoComplete="off"
              />
              <button type="submit" className={styles.searchSubmitBtn}>
                FILTER
              </button>
            </div>
          </form>
        </div>
      )}

      <div className={mobileMenuClassName}>
        <div className={styles.mobileNavLinks}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.category}
              href={`/catalogue?category=${item.category}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.mobileLabel}<span>&rarr;</span>
            </Link>
          ))}
        </div>

        <form onSubmit={handleMobileSubmit} className={styles.mobileSearchContainer}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by brand, product type & more..."
            className={styles.mobileSearchInput}
          />
          <button type="submit" className={styles.mobileSearchBtn}>SEARCH</button>
        </form>
      </div>
    </header>
  );
}