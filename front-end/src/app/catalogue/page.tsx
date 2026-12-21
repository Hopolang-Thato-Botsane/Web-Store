'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from '@/components/ProductCard/ProductCard';
import productsData from '@/data/products.json';
import styles from './Catalogue.module.css';

type RawProductItem = {
  Id: string | number;
  Category?: string;
  Name?: string;
  Brand?: string;
  Description?: string;
  Price?: string;
  RatingScore?: number;
  GalleryImages?: string[];
};

type ProductCardProps = React.ComponentProps<typeof ProductCard>;
type Product = ProductCardProps['product'];

const rawProducts = productsData as RawProductItem[];

const normalizedProducts: Product[] = rawProducts.map(
  (item) =>
    ({
      ...item,
      Id: String(item.Id),
      Category: item.Category ?? 'ACCESSORIES',
      Name: item.Name ?? '',
      Brand: item.Brand ?? '',
      Price: item.Price ?? '',
      RatingScore: item.RatingScore ?? 0,
      GalleryImages: item.GalleryImages ?? [],
    }) as Product
);

function CatalogueContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const categoryParam = searchParams.get('category');
  const rawSearchParam = searchParams.get('search') || '';
  const searchParam = rawSearchParam.trim();

  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [priceSort, setPriceSort] = useState<'LOWEST' | 'HIGHEST' | null>(null);
  const [priceRange, setPriceRange] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [filterModalCategory, setFilterModalCategory] = useState<string | null>(null);

  const navCategories = [
    'ALL',
    'CAMERAS',
    'LIGHTING',
    'AUDIO',
    'LENSES & OPTICS',
    'ACCESSORIES',
  ];

  const priceRanges = [
    'BELOW R 1000',
    'R 1000 - R 5000',
    'R 5000 - R 10 000',
    'ABOVE R 10 000',
  ];
  const brands = ['NIKON', 'SONY', 'CANON', 'FUJIFILM', 'PANASONIC', 'SIGMA'];
  const modalCategories = [
    'CAMERA',
    'LIGHTING',
    'LENSES & OPTICS',
    'AUDIO',
    'ACCESSORIES',
  ];

  useEffect(() => {
    if (categoryParam) {
      const formatted = categoryParam.toUpperCase();
      if (formatted === 'LENSES') {
        setSelectedCategory('LENSES & OPTICS');
      } else {
        setSelectedCategory(formatted);
      }
      setFilterModalCategory(null);
    } else if (!searchParam) {
      setSelectedCategory('ALL');
    }
  }, [categoryParam, searchParam]);

  useEffect(() => {
    if (searchParam) {
      setSelectedCategory('ALL');
      setFilterModalCategory(null);
      setSelectedBrand(null);
      setPriceRange(null);
    }
  }, [searchParam]);

  const parsePrice = (priceStr?: string): number => {
    if (!priceStr) return 0;
    return parseInt(priceStr.replace(/[^\d]/g, ''), 10) || 0;
  };

  const searchTerms = searchParam
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const resetAllFilters = () => {
    setSelectedCategory('ALL');
    setFilterModalCategory(null);
    setSelectedBrand(null);
    setPriceRange(null);
    setPriceSort(null);
    router.push('/catalogue');
  };

  const descriptionById = new Map(
    rawProducts.map((item) => [String(item.Id), item.Description ?? ''])
  );

  const filteredProducts = normalizedProducts
    .filter((item) => {
      const activeCat =
        filterModalCategory || (selectedCategory === 'ALL' ? null : selectedCategory);

      let matchesCategory = true;
      if (activeCat) {
        const itemCat = item.Category?.toUpperCase() || '';
        const targetCat = activeCat.toUpperCase();

        if (targetCat.includes('LENS')) {
          matchesCategory = itemCat.includes('LENS') || itemCat.includes('OPTIC');
        } else {
          const cleanTarget = targetCat.replace('&', '').trim();
          const cleanItemCat = itemCat.replace('&', '').trim();
          matchesCategory =
            cleanItemCat.includes(cleanTarget) || cleanTarget.includes(cleanItemCat);
        }
      }

      const matchesBrand =
        !selectedBrand || item.Brand?.toUpperCase() === selectedBrand;

      const numericPrice = parsePrice(item.Price);
      let matchesRange = true;
      if (priceRange === 'BELOW R 1000') matchesRange = numericPrice < 1000;
      if (priceRange === 'R 1000 - R 5000') {
        matchesRange = numericPrice >= 1000 && numericPrice <= 5000;
      }
      if (priceRange === 'R 5000 - R 10 000') {
        matchesRange = numericPrice > 5000 && numericPrice <= 10000;
      }
      if (priceRange === 'ABOVE R 10 000') matchesRange = numericPrice > 10000;

      const description = descriptionById.get(String(item.Id)) ?? '';

      const matchesSearch =
        searchTerms.length === 0 ||
        searchTerms.every((term) => {
          const singular =
            term.endsWith('s') && term.length > 3 ? term.slice(0, -1) : term;
          return [item.Name, item.Brand, item.Category, description]
            .filter(Boolean)
            .some((field) => {
              const text = String(field).toLowerCase();
              return text.includes(term) || text.includes(singular);
            });
        });

      return matchesCategory && matchesBrand && matchesRange && matchesSearch;
    })
    .sort((a, b) => {
      if (!priceSort) return 0;
      const priceA = parsePrice(a.Price);
      const priceB = parsePrice(b.Price);
      return priceSort === 'LOWEST' ? priceA - priceB : priceB - priceA;
    });

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.title}>STORE</h1>
        <button
          type="button"
          className={styles.goldenPillBtn}
          onClick={() => setIsFilterModalOpen(true)}
        >
          Filters <span className={styles.filterIcon}>⚙</span>
        </button>
      </div>

      <div className={styles.categoryNav}>
        {navCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`${styles.catTab} ${
              selectedCategory === cat ? styles.activeCatTab : ''
            }`}
            onClick={() => {
              setSelectedCategory(cat);
              setFilterModalCategory(null);
              if (searchParam) {
                router.push('/catalogue');
              }
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {searchParam && (
        <div className={styles.searchStatusBar}>
          <span>
            Showing results for <strong>&ldquo;{searchParam}&rdquo;</strong> (
            {filteredProducts.length})
          </span>
          <button
            type="button"
            className={styles.clearSearchBtn}
            onClick={() => router.push('/catalogue')}
          >
            Clear &times;
          </button>
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No gear matched your current search or filters.</p>
          <button
            type="button"
            className={styles.clearSearchBtn}
            onClick={resetAllFilters}
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.Id} product={product} />
          ))}
        </div>
      )}

      {isFilterModalOpen && (
        <div className={styles.fullScreenModalOverlay}>
          <div className={styles.fullScreenModalContent}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Filter By</h2>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setIsFilterModalOpen(false)}
                aria-label="Close filters"
              >
                ✕
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.filterGroup}>
                <label className={styles.groupLabel}>By Price:</label>
                <div className={styles.chipRow}>
                  {(['LOWEST', 'HIGHEST'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`${styles.chip} ${
                        priceSort === type ? styles.chipActiveDark : ''
                      }`}
                      onClick={() =>
                        setPriceSort(priceSort === type ? null : type)
                      }
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.groupLabel}>By Range:</label>
                <div className={styles.chipRow}>
                  {priceRanges.map((range) => (
                    <button
                      key={range}
                      type="button"
                      className={`${styles.chip} ${
                        priceRange === range ? styles.chipActiveGoldText : ''
                      }`}
                      onClick={() =>
                        setPriceRange(priceRange === range ? null : range)
                      }
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.groupLabel}>By Brand:</label>
                <div className={styles.chipGridSix}>
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      className={`${styles.chip} ${
                        selectedBrand === brand ? styles.chipActiveDark : ''
                      }`}
                      onClick={() =>
                        setSelectedBrand(selectedBrand === brand ? null : brand)
                      }
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.groupLabel}>By Category:</label>
                <div className={styles.chipGridFive}>
                  {modalCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`${styles.chip} ${
                        filterModalCategory === cat ? styles.chipActiveGoldText : ''
                      }`}
                      onClick={() =>
                        setFilterModalCategory(
                          filterModalCategory === cat ? null : cat
                        )
                      }
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              className={styles.applyFilterBtn}
              onClick={() => setIsFilterModalOpen(false)}
            >
              FILTER
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div style={{ padding: '60px', textAlign: 'center', color: '#111' }}>
          Loading Catalogue...
        </div>
      }
    >
      <CatalogueContent />
    </Suspense>
  );
}