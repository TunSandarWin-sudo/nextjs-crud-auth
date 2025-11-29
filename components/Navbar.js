'use client';

import Link from "next/link";
import { useCallback } from "react";
import { usePathname } from "next/navigation";
import styles from "@/styles/navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  const handleLogout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });

      localStorage.removeItem("userEmail");
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  }, []);

  // Get values from browser only (client-side)
  const hasCookie = typeof document !== "undefined" && document.cookie.includes("token=");
  const userEmail = typeof localStorage !== "undefined" ? localStorage.getItem("userEmail") : null;
  const userName = userEmail ? userEmail.split("@")[0] : "";

  // Don't show navbar on login/register pages
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.navBrand}>
          <Link href="/" className={styles.logo}>
            📦 ProductHub
          </Link>
        </div>

        <div className={styles.navLinks}>
          <Link href="/products" className={styles.navLink}>
            Products
          </Link>
        </div>

        <div className={styles.navRight}>
          {hasCookie ? (
            <>
              <span className={styles.userName}>👤 {userName}</span>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.navLink}>
                Login
              </Link>
              <Link href="/register" className={styles.registerBtn}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
