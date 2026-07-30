import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyPet = { name: "", species: "dog", breed: "", age: "", weightKg: "", temperament: "" };

const MyPets = () => {
  const [pets, setPets] = useState([]);
  const [form, setForm] = useState(emptyPet);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const load = () => api.get("/pets").then((res) => setPets(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/pets", form);
      setForm(emptyPet);
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't save this pet.");
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/pets/${id}`);
    load();
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-forest">My pets</h1>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream hover:bg-forest-light"
        >
          {showForm ? "Cancel" : "+ Add pet"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-xl2 border border-forest/10 bg-white p-6 sm:grid-cols-2">
          {error && <p className="sm:col-span-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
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
            <label className="text-sm font-medium text-forest">Species</label>
            <select
              value={form.species}
              onChange={(e) => setForm({ ...form, species: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            >
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
              <option value="rabbit">Rabbit</option>
              <option value="bird">Bird</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Breed</label>
            <input
              value={form.breed}
              onChange={(e) => setForm({ ...form, breed: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Age (years)</label>
            <input
              type="number"
              min="0"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Weight (kg)</label>
            <input
              type="number"
              min="0"
              value={form.weightKg}
              onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Temperament</label>
            <input
              placeholder="e.g. friendly, nervous around clippers"
              value={form.temperament}
              onChange={(e) => setForm({ ...form, temperament: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="sm:col-span-2 mt-2 rounded-full bg-biscuit px-6 py-2.5 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
          >
            Save pet
          </button>
        </form>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {pets.map((pet) => (
          <div key={pet._id} className="rounded-xl2 border border-forest/10 bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-lg text-forest">{pet.name}</p>
                <p className="text-sm text-ink/60">
                  {pet.species} · {pet.breed || "Mixed"} {pet.age ? `· ${pet.age} yrs` : ""}
                </p>
              </div>
              <button onClick={() => handleDelete(pet._id)} className="text-sm text-red-500 hover:underline">
                Remove
              </button>
            </div>
            {pet.temperament && <p className="mt-2 text-sm text-ink/70">"{pet.temperament}"</p>}
          </div>
        ))}
        {pets.length === 0 && !showForm && <p className="text-ink/50">No pets added yet.</p>}
      </div>
    </div>
  );
};

export default MyPets;
