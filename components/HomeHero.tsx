"use client";

import Link from "next/link";
import styles from "./HomeHero.module.css";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomeHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (brand) params.set("brand", brand);
    if (model) params.set("model", model);
    if (year) params.set("year", year);
    router.push("/?" + params.toString());
  }

  return (
    <section className={styles.heroWrap}>
      <div className={styles.heroInner}>
        <div className={styles.left}>
          <p className={styles.kicker}>RCM · Sri Lanka</p>
          <h1 className={styles.title}>
            Find the exact <em>part</em> for your car
          </h1>
          <p className={styles.subtitle}>
            Search by brand, model, and year. Genuine and aftermarket parts
            delivered across Sri Lanka.
          </p>

          <form onSubmit={onSearch} className={styles.searchCard}>
            <input
              className={styles.partInput}
              placeholder="Part name or OEM code (e.g., 17801-0M020)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className={styles.row}>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              >
                <option value="">Brand</option>
                <option>Toyota</option>
                <option>Honda</option>
                <option>Suzuki</option>
                <option>Nissan</option>
              </select>
              <input
                placeholder="Model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              />
              <input
                placeholder="Year"
                inputMode="numeric"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
              <button className={styles.searchBtn} type="submit">
                Search
              </button>
            </div>
            <div className={styles.pills}>
              <span>Cash on Delivery</span>
              <span>Islandwide Shipping</span>
              <span>30‑Day Returns</span>
              <span>OEM & Aftermarket</span>
            </div>
          </form>

          <div className={styles.ctaRow}>
            <Link href="/pricing" className={styles.ghostBtn}>
              Pricing
            </Link>
            <Link href="/seller" className={styles.ghostBtn}>
              Seller Portal
            </Link>
            <Link href="/auth/signin" className={styles.primaryBtn}>
              Sign In
            </Link>
            <Link href="/post-ad" className={styles.primaryBtn}>
              Post Ad
            </Link>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.banner}>Hero Visual / Banner</div>
        </div>
      </div>
    </section>
  );
}
