import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const roleHome = {
  owner: "/owner/dashboard",
  groomer: "/groomer/dashboard",
  vendor: "/vendor/dashboard",
  admin: "/admin/dashboard",
};

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      navigate(roleHome[user.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't log you in. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-6 py-20">
      <h1 className="font-display text-3xl text-forest">Welcome back</h1>
      <p className="mt-2 text-sm text-ink/60">Log in to manage bookings, pets and orders.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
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
          <label className="text-sm font-medium text-forest">Password</label>
          <input
            type="password"
            required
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
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/60">
        New to Snoutique?{" "}
        <Link to="/register" className="font-medium text-forest underline">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default Login;
