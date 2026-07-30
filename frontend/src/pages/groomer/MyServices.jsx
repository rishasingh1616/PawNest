import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyService = {
  name: "",
  category: "bath-brush",
  description: "",
  petTypes: ["dog"],
  price: "",
  durationMinutes: 60,
};

const CATEGORIES = ["bath-brush", "haircut", "nail-trim", "de-shedding", "spa", "full-package", "other"];

const MyServices = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyService);
  const [showForm, setShowForm] = useState(false);

  const load = () => api.get("/services/mine").then((res) => setServices(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/services", form);
    setForm(emptyService);
    setShowForm(false);
    load();
  };

  const togglePetType = (type) => {
    setForm((f) => ({
      ...f,
      petTypes: f.petTypes.includes(type) ? f.petTypes.filter((t) => t !== type) : [...f.petTypes, type],
    }));
  };

  const handleDelete = async (id) => {
    await api.delete(`/services/${id}`);
    load();
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-forest">My services</h1>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream hover:bg-forest-light"
        >
          {showForm ? "Cancel" : "+ Add service"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-xl2 border border-forest/10 bg-white p-6 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-forest">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-forest">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
              rows={2}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Price (₹)</label>
            <input
              type="number"
              required
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Duration (minutes)</label>
            <input
              type="number"
              min="15"
              value={form.durationMinutes}
              onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-forest">Pet types</label>
            <div className="mt-1 flex gap-2">
              {["dog", "cat", "rabbit", "bird", "other"].map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => togglePetType(t)}
                  className={`rounded-full border px-3 py-1 text-sm ${
                    form.petTypes.includes(t) ? "border-forest bg-forest text-cream" : "border-forest/20 text-forest"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="sm:col-span-2 mt-2 rounded-full bg-biscuit px-6 py-2.5 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
          >
            Save service
          </button>
        </form>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <div key={s._id} className="rounded-xl2 border border-forest/10 bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-lg text-forest">{s.name}</p>
                <p className="text-sm text-ink/60">
                  {s.category} · ₹{s.price} · {s.durationMinutes} min
                </p>
              </div>
              <button onClick={() => handleDelete(s._id)} className="text-sm text-red-500 hover:underline">
                Remove
              </button>
            </div>
          </div>
        ))}
        {services.length === 0 && !showForm && <p className="text-ink/50">No services listed yet.</p>}
      </div>
    </div>
  );
};

export default MyServices;
