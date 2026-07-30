import { useEffect, useState } from "react";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const CATEGORIES = [
  { key: "", label: "All" },
  { key: "treats", label: "Treats" },
  { key: "toys", label: "Toys" },
  { key: "grooming-products", label: "Grooming products" },
  { key: "accessories", label: "Accessories" },
  { key: "food", label: "Food" },
];

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState("");
  const cart = useCart();

  useEffect(() => {
    setLoading(true);
    api
      .get("/products", { params: category ? { category } : {} })
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, [category]);

  const handleAdd = (product) => {
    cart.addItem(product);
    setAdded(product.name);
    setTimeout(() => setAdded(""), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Treats &amp; shop</h1>
      <p className="mt-2 text-ink/60">Reward the good behaviour — jerky, chews, toys and more.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            onClick={() => setCategory(c.key)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              category === c.key ? "border-forest bg-forest text-cream" : "border-forest/15 text-forest hover:bg-forest/5"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {added && (
        <p className="mt-4 inline-block rounded-full bg-forest/10 px-4 py-1.5 text-sm text-forest">
          Added {added} to cart
        </p>
      )}

      {loading ? (
        <p className="mt-10 text-ink/50">Loading products…</p>
      ) : products.length === 0 ? (
        <p className="mt-10 text-ink/50">No products in this category yet.</p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} onAdd={handleAdd} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
