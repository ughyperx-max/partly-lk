// components/CategoryGrid.tsx
import styles from "./CategoryGrid.module.css";
import Link from "next/link";

const CATEGORIES = [
  { slug: "engine-filters", title: "Engine & Filters", sub: "Oil, air, fuel, cabin" },
  { slug: "brakes", title: "Brakes", sub: "Pads, rotors, sensors" },
  { slug: "suspension", title: "Suspension", sub: "Shocks, arms, bushings" },
  { slug: "electrical", title: "Electrical", sub: "Batteries, bulbs, sensors" },
  { slug: "body-lighting", title: "Body & Lighting", sub: "Bumpers, lamps, mirrors" },
  { slug: "fluids", title: "Fluids", sub: "Oil, coolant, additives" },
];

export default function CategoryGrid() {
  return (
    <div className={styles.grid}>
      {CATEGORIES.map((c) => (
        <Link key={c.slug} href={`/?cat=${c.slug}`} className={styles.card}>
          <div className={styles.icon} />
          <div className={styles.title}>{c.title}</div>
          <div className={styles.sub}>{c.sub}</div>
        </Link>
      ))}
    </div>
  );
}
