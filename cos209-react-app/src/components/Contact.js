import React, { useState, useEffect } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("none");
  const [cart, setCart] = useState({});
  const [favorites, setFavorites] = useState({});

  useEffect(() => {
    // simulate fetching data
    const mock = [
      { id: 1, name: "Aurora Lamp", price: 49.99, category: "home" },
      { id: 2, name: "Nimbus Headphones", price: 129.0, category: "electronics" },
      { id: 3, name: "Terra Mug", price: 14.5, category: "home" },
      { id: 4, name: "Pulse Watch", price: 199.99, category: "electronics" },
      { id: 5, name: "Sketch Notebook", price: 9.99, category: "office" }
    ];
    const timer = setTimeout(() => setProducts(mock), 250);
    return () => clearTimeout(timer);
  }, []);

  function addToCart(p) {
    setCart(prev => ({ ...prev, [p.id]: (prev[p.id] || 0) + 1 }));
  }

  function toggleFavorite(p) {
    setFavorites(prev => {
      const next = { ...prev };
      if (next[p.id]) delete next[p.id];
      else next[p.id] = p;
      return next;
    });
  }

  function filtered() {
    let list = products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
    if (category !== "all") list = list.filter(p => p.category === category);
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }

  const categories = ["all", ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div style={{ padding: "1rem", maxWidth: 900 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>Products</h1>
        <div style={{ textAlign: "right" }}>
          <div>Cart: {Object.values(cart).reduce((s, n) => s + n, 0)}</div>
          <div>Favorites: {Object.keys(favorites).length}</div>
        </div>
      </header>

      <section style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <input
          placeholder="Search name or category"
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ flex: 1, padding: "0.4rem" }}
        />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: "0.4rem" }}>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: "0.4rem" }}>
          <option value="none">Sort</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
        </select>
      </section>

      <main style={{ marginTop: "1rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
        {filtered().map(p => (
          <article key={p.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: "0.75rem", background: "#fff" }}>
            <h3 style={{ margin: "0 0 0.5rem 0" }}>{p.name}</h3>
            <div style={{ fontSize: "0.9rem", color: "#555" }}>{p.category}</div>
            <div style={{ margin: "0.5rem 0", fontWeight: 600 }}>${p.price.toFixed(2)}</div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => addToCart(p)} style={{ flex: 1, padding: "0.4rem" }}>Add to cart</button>
              <button onClick={() => toggleFavorite(p)} style={{ padding: "0.4rem" }}>
                {favorites[p.id] ? "★" : "☆"}
              </button>
            </div>
          </article>
        ))}
        {filtered().length === 0 && <div style={{ gridColumn: "1/-1", color: "#666" }}>No products found.</div>}
      </main>
    </div>
  );
}

export default Products;