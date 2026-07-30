import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyProduct = {
  name: "",
  category: "treats",
  description: "",
  petTypes: ["dog"],
  price: "",
  stock: "",
  image: null,
};

const CATEGORIES = [
  "treats",
  "toys",
  "grooming-products",
  "accessories",
  "food",
];

const MyProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const res = await api.get("/products/mine/list");
    setProducts(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const togglePetType = (type) => {
    setForm((prev) => ({
      ...prev,
      petTypes: prev.petTypes.includes(type)
        ? prev.petTypes.filter((t) => t !== type)
        : [...prev.petTypes, type],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", form.name);
    data.append("category", form.category);
    data.append("description", form.description);
    data.append("price", form.price);
    data.append("stock", form.stock);
    data.append("petTypes", JSON.stringify(form.petTypes));

    if (form.image) {
      data.append("image", form.image);
    }

    await api.post("/products", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    setForm(emptyProduct);
    setShowForm(false);

    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/products/${id}`);
    load();
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-forest">
          My Products
        </h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-full bg-forest px-5 py-2 text-white"
        >
          {showForm ? "Cancel" : "+ Add Product"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 rounded-xl2 border p-6 sm:grid-cols-2"
        >
          <div>
            <label>Name</label>

            <input
              required
              className="mt-1 w-full rounded border p-2"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label>Category</label>

            <select
              className="mt-1 w-full rounded border p-2"
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value,
                })
              }
            >
              {CATEGORIES.map((category) => (
                <option key={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label>Description</label>

            <textarea
              rows={3}
              className="mt-1 w-full rounded border p-2"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label>Price</label>

            <input
              type="number"
              className="mt-1 w-full rounded border p-2"
              value={form.price}
              onChange={(e) =>
                setForm({
                  ...form,
                  price: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label>Stock</label>

            <input
              type="number"
              className="mt-1 w-full rounded border p-2"
              value={form.stock}
              onChange={(e) =>
                setForm({
                  ...form,
                  stock: e.target.value,
                })
              }
            />
          </div>

          <div className="sm:col-span-2">
            <label>Pet Types</label>

            <div className="mt-2 flex gap-2 flex-wrap">
              {["dog", "cat", "rabbit", "bird", "other"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => togglePetType(type)}
                  className={`rounded-full border px-3 py-1 ${
                    form.petTypes.includes(type)
                      ? "bg-forest text-white"
                      : ""
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2">
            <label>Product Image</label>

            <input
              type="file"
              accept="image/*"
              className="mt-2"
              onChange={(e) =>
                setForm({
                  ...form,
                  image: e.target.files[0],
                })
              }
            />
          </div>

          <button
            className="sm:col-span-2 rounded-full bg-biscuit py-3 font-semibold"
          >
            Save Product
          </button>
        </form>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product._id}
            className="rounded-xl2 border bg-white p-4 shadow-sm"
          >
            {product.images?.length > 0 && (
              <img
                src={product.images[0]}
                alt={product.name}
                className="mb-3 h-48 w-full rounded-lg object-cover"
              />
            )}

            <h3 className="font-display text-lg">
              {product.name}
            </h3>

            <p className="text-sm text-gray-500">
              {product.category}
            </p>

            <p className="mt-2 font-semibold">
              ₹{product.price}
            </p>

            <p className="text-sm">
              Stock: {product.stock}
            </p>

            <button
              onClick={() => handleDelete(product._id)}
              className="mt-3 text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyProducts;