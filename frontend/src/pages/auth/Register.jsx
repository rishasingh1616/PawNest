import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ROLES = [
  { key: "owner", label: "Pet owner", copy: "Book groomers & shop treats" },
  { key: "groomer", label: "Groomer", copy: "Offer grooming services" },
  { key: "vendor", label: "Vendor", copy: "Sell treats & pet products" },
];

const roleHome = {
  owner: "/owner/dashboard",
  groomer: "/groomer/dashboard",
  vendor: "/vendor/dashboard",
  admin: "/admin/dashboard",
};

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("owner");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await register({ ...form, role });
      navigate(roleHome[user.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-6 py-20">
      <h1 className="font-display text-3xl text-forest">Join Snoutique</h1>
      <p className="mt-2 text-sm text-ink/60">Choose how you'll use the app.</p>

      <div className="mt-6 grid grid-cols-3 gap-2">
        {ROLES.map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => setRole(r.key)}
            className={`rounded-xl2 border px-3 py-3 text-left transition-colors ${
              role === r.key ? "border-forest bg-forest text-cream" : "border-forest/15 text-forest hover:bg-forest/5"
            }`}
          >
            <p className="text-sm font-semibold">{r.label}</p>
            <p className={`mt-0.5 text-[11px] ${role === r.key ? "text-cream/70" : "text-ink/50"}`}>{r.copy}</p>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
        <div>
          <label className="text-sm font-medium text-forest">Full name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 focus:border-forest"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-forest">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 focus:border-forest"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-forest">Phone</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 focus:border-forest"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-forest">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 focus:border-forest"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-full bg-forest px-4 py-2.5 font-semibold text-cream hover:bg-forest-light disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      {(role === "groomer" || role === "vendor") && (
        <p className="mt-4 rounded-lg bg-biscuit/15 px-3 py-2 text-xs text-biscuit-dark">
          {role === "groomer" ? "Groomer" : "Vendor"} accounts need admin verification before appearing publicly.
        </p>
      )}

      <p className="mt-6 text-sm text-ink/60">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-forest underline">
          Log in
        </Link>
      </p>
    </div>
  );
};

export default Register;
