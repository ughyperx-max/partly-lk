"use client";

import Link from "next/link";
import styles from "./Nav.module.css";
import { signOut, useSession } from "next-auth/react";

export default function Nav() {
  const { data: session } = useSession();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          RCM Car Parts
        </Link>
        <div className={styles.actions}>
          <Link href="/pricing" className={styles.ghostBtn}>Pricing</Link>
          <Link href="/post-ad" className={styles.primaryBtn}>Post Ad</Link>
          {session?.user ? (
            <>
              <Link href="/seller" className={styles.ghostBtn}>Seller Portal</Link>
              <button className={styles.ghostBtn} onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>
            </>
          ) : (
            <Link href="/auth/signin" className={styles.ghostBtn}>Sign in</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
