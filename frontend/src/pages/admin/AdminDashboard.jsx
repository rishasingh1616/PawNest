import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data));
  }, []);

  if (!stats) return <p className="mx-auto max-w-5xl px-6 py-16 text-ink/50">Loading…</p>;

  const cards = [
    { label: "Pet owners", value: stats.totalOwners },
    { label: "Groomers", value: stats.totalGroomers },
    { label: "Vendors", value: stats.totalVendors },
    { label: "Total bookings", value: stats.totalBookings },
    { label: "Total orders", value: stats.totalOrders },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Admin overview</h1>

      {stats.pendingVerifications > 0 && (
        <Link
          to="/admin/users"
          className="mt-4 block rounded-lg bg-biscuit/20 px-4 py-3 text-sm font-medium text-biscuit-dark hover:bg-biscuit/30"
        >
          {stats.pendingVerifications} groomer/vendor account(s) waiting on verification →
        </Link>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl2 border border-forest/10 bg-white p-5">
            <p className="font-display text-2xl text-forest">{c.value}</p>
            <p className="text-sm text-ink/60">{c.label}</p>
          </div>
        ))}
      </div>

      <Link
        to="/admin/users"
        className="mt-8 inline-block rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-cream hover:bg-forest-light"
      >
        Manage users
      </Link>
    </div>
  );
};

export default AdminDashboard;
