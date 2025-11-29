import { useState } from "react";
import Router from "next/router";
import styles from "@/styles/products.module.css";

export default function NewProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price: parseFloat(price) }),
    });

    if (res.ok) {
      Router.push("/products");
    } else {
      alert("Error creating product");
      setLoading(false);
    }
  }

  return (
    <div className={styles.formContainer}>
      <a href="/products" className={styles.backLink}>← Back to Products</a>
      <h1 className={styles.formTitle}>Create New Product</h1>
      
      <form onSubmit={submit}>
        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Product Name</label>
          <input
            className={styles.formInput}
            placeholder="Enter product name"
            value={title}
            onChange={e => setTitle(e.target.value)}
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
            onChange={e => setPrice(e.target.value)}
            required
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Creating..." : "Create Product"}
          </button>
          <a href="/products" className={styles.cancelBtn}>
            Cancel
          </a>
        </div>
      </form>
    </div>
  );
}
