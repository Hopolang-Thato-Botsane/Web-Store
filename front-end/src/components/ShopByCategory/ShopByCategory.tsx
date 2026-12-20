import Link from 'next/link';
import styles from './ShopByCategory.module.css';

interface CategoryItem {
  id: string;
  name: string;
  image: string;
}

const categories: CategoryItem[] = [
  {
    id: 'cameras',
    name: 'Cameras',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'audio',
    name: 'Audio',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'lenses',
    name: 'Lenses',
    image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'lighting',
    name: 'Lighting',
    image: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80',
  },
];

export default function ShopByCategory() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Shop By Category</h2>
      <div className={styles.grid}>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/catalogue?category=${category.id}`}
            className={styles.categoryCard}
          >
            <div className={styles.imageWrapper}>
              <img
                src={category.image}
                alt={category.name}
                className={styles.image}
                loading="lazy"
              />
              <div className={styles.overlay} />
            </div>

            <h3 className={styles.titleBox}>{category.name}</h3>

            <div className={styles.actionBar}>
              Shop All
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}