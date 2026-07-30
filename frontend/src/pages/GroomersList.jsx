import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import GroomerCard from "../components/GroomerCard";

const GroomersList = () => {
  const [params] = useSearchParams();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const speciality = params.get("speciality");
    setLoading(true);
    api
      .get("/groomers", { params: speciality ? { speciality } : {} })
      .then((res) => setProfiles(res.data))
      .finally(() => setLoading(false));
  }, [params]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Find a groomer</h1>
      <p className="mt-2 text-ink/60">Verified, background-checked groomers near you.</p>

      {loading ? (
        <p className="mt-10 text-ink/50">Loading groomers…</p>
      ) : profiles.length === 0 ? (
        <p className="mt-10 text-ink/50">No groomers found yet. Check back soon.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((p) => (
            <GroomerCard key={p._id} profile={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default GroomersList;
