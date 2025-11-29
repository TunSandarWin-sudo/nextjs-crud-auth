'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const hasCookie = typeof document !== "undefined" && document.cookie.includes("token=");
    setIsLoggedIn(hasCookie);
  }, []);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>Welcome to ProductHub</h1>
            <p className={styles.subtitle}>
              Manage your products with ease. Create, update, and delete products
              with a beautiful and intuitive interface.
            </p>

            <div className={styles.ctaButtons}>
              {isLoggedIn ? (
                <Link href="/products" className={styles.primaryBtn}>
                  View Your Products →
                </Link>
              ) : (
                <>
                  <Link href="/login" className={styles.primaryBtn}>
                    Sign In
                  </Link>
                  <Link href="/register" className={styles.secondaryBtn}>
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        <section className={styles.features}>
          <h2>Features</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📦</div>
              <h3>Product Management</h3>
              <p>Create, read, update, and delete products effortlessly</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🔐</div>
              <h3>Secure Authentication</h3>
              <p>Your data is protected with secure JWT authentication</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>✨</div>
              <h3>Beautiful UI</h3>
              <p>Modern and responsive design for all devices</p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⚡</div>
              <h3>Fast & Reliable</h3>
              <p>Built with Next.js and Prisma for optimal performance</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
