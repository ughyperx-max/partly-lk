"use client";

export type Ad = {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  description?: string | null;
  priceLKR: number;
  location?: string | null;
  imageUrls?: string | null; // JSON string of urls
  createdAt: string;
};

import styles from "./AdCard.module.css";

export default function AdCard({ ad }: { ad: Ad }) {
  const images: string[] = ad.imageUrls ? (JSON.parse(ad.imageUrls) as string[]) : [];
  const img =
    images[0] ||
    "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=60";

  return (
    <article className={styles.card}>
      <img className={styles.img} src={img} alt={ad.title} />
      <div className={styles.body}>
        <div className={styles.title}>{ad.title}</div>
        <div className={styles.meta}>
          {ad.make} {ad.model} • {ad.year} • {ad.location || "Sri Lanka"}
        </div>
        <div className={styles.price}>LKR {ad.priceLKR.toLocaleString()}</div>
      </div>
    </article>
  );
}
