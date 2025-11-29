import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import styles from "@/styles/products.module.css";

export default function EditProduct() {
  const router = useRouter();
  const { id } = router.query;

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Load existing product
  useEffect(() => {
    if (!id) return;

    async function fetchProduct() {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();

      setTitle(data.title);
      setPrice(data.price);
      setInitialLoading(false);
    }

    fetchProduct();
  }, [id]);

  // Update product
  async function updateProduct(e) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        price: Number(price),
      }),
    });

    if (res.status === 401) {
      alert("You must log in.");
      return router.push("/login");
    }

    if (res.status === 403) {
      alert("This product does not belong to you.");
      setLoading(false);
      return;
    }

    if (res.ok) {
      router.push("/products");
    } else {
      alert("Error updating product.");
      setLoading(false);
    }
  }

  // Delete product
  async function deleteProduct() {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    if (res.status === 401) {
      alert("You must log in.");
      return router.push("/login");
    }

    if (res.status === 403) {
      alert("This product does not belong to you.");
      return;
    }

    if (res.ok) {
      router.push("/products");
    } else {
      alert("Error deleting product.");
    }
  }

  if (initialLoading) {
    return <div className={styles.formContainer}><p>Loading...</p></div>;
  }

  return (
    <div className={styles.formContainer}>
      <a href="/products" className={styles.backLink}>← Back to Products</a>
      <h1 className={styles.formTitle}>Edit Product</h1>

      <form onSubmit={updateProduct}>
        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Product Name</label>
          <input
            className={styles.formInput}
            placeholder="Enter product name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Price</label>
          <input
            className={styles.formInput}
            type="number"
            step="0.01"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
          <a href="/products" className={styles.cancelBtn}>
            Cancel
          </a>
        </div>
      </form>

      <button
        type="button"
        onClick={deleteProduct}
        className={styles.deleteBtn_form}
        style={{ width: "100%", marginTop: "20px" }}
      >
        🗑️ Delete Product
      </button>
    </div>
  );
}
