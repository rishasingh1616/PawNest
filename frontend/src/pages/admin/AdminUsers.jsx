import { useEffect, useState } from "react";
import api from "../../api/axios";

const ROLE_FILTERS = [
  { key: "", label: "All" },
  { key: "owner", label: "Owners" },
  { key: "groomer", label: "Groomers" },
  { key: "vendor", label: "Vendors" },
];

const AdminUsers = () => {
  const [role, setRole] = useState("");
  const [users, setUsers] = useState([]);

  const load = () => api.get("/admin/users", { params: role ? { role } : {} }).then((res) => setUsers(res.data));

  useEffect(() => {
    load();
  }, [role]);

  const verify = async (id) => {
    await api.put(`/admin/users/${id}/verify`);
    load();
  };

  const toggleActive = async (user) => {
    await api.put(`/admin/users/${user._id}/deactivate`, { isActive: !user.isActive });
    load();
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Manage users</h1>

      <div className="mt-5 flex gap-2">
        {ROLE_FILTERS.map((r) => (
          <button
            key={r.key}
            onClick={() => setRole(r.key)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              role === r.key ? "border-forest bg-forest text-cream" : "border-forest/15 text-forest hover:bg-forest/5"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {users.map((u) => (
          <div key={u._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl2 border border-forest/10 bg-white p-4">
            <div>
              <p className="font-medium text-forest">
                {u.name} <span className="text-xs font-normal capitalize text-ink/50">· {u.role}</span>
              </p>
              <p className="text-sm text-ink/60">{u.email}</p>
            </div>
            <div className="flex items-center gap-3">
              {["groomer", "vendor"].includes(u.role) && !u.isVerified && (
                <button onClick={() => verify(u._id)} className="rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-cream">
                  Verify
                </button>
              )}
              {["groomer", "vendor"].includes(u.role) && u.isVerified && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">Verified</span>
              )}
              <button
                onClick={() => toggleActive(u)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  u.isActive ? "bg-red-50 text-red-600" : "bg-forest/10 text-forest"
                }`}
              >
                {u.isActive ? "Deactivate" : "Reactivate"}
              </button>
            </div>
          </div>
        ))}
        {users.length === 0 && <p className="text-ink/50">No users in this category.</p>}
      </div>
    </div>
  );
};

export default AdminUsers;
