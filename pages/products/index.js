import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import styles from "@/styles/products.module.css";

export default function Products() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then(r => r.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setProducts(products.filter(p => p.id !== id));
    } else {
      alert("Error deleting product.");
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
      localStorage.removeItem("userEmail");
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Products</h1>
        <div className={styles.headerActions}>
          <a href="/products/new" className={styles.createBtn}>
            + New Product
          </a>
          <button onClick={handleLogout} className={styles.logoutBtnHeader}>
            Logout
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className={styles.emptyState}>
          <h2>No Products Yet</h2>
          <p>Create your first product to get started</p>
          <a href="/products/new" className={styles.createBtn}>
            Create Product
          </a>
        </div>
      ) : (
        <ul className={styles.productsList}>
          {products.map(p => (
            <li key={p.id} className={styles.productCard}>
              <div>
                <div className={styles.productTitle}>{p.title}</div>
                <div className={styles.productPrice}>${p.price.toFixed(2)}</div>
              </div>
              <div className={styles.productActions}>
                <a
                  href={`/products/${p.id}`}
                  className={styles.editBtn}
                >
                  Edit
                </a>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className={styles.deleteBtn}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
