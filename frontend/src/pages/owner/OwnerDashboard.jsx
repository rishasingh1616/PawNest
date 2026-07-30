import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import PawStepper from "../../components/PawStepper";

const OwnerDashboard = () => {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/pets").then((res) => setPets(res.data));
    api.get("/bookings/mine").then((res) => setBookings(res.data));
  }, []);

  const upcoming = bookings.filter((b) => !["completed", "cancelled"].includes(b.status)).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Hi {user?.name?.split(" ")[0]} 👋</h1>
      <p className="mt-2 text-ink/60">Here's what's happening with your pets.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link to="/owner/pets" className="rounded-xl2 border border-forest/10 bg-white p-5 hover:shadow-md">
          <p className="font-display text-2xl text-forest">{pets.length}</p>
          <p className="text-sm text-ink/60">Pets registered</p>
        </Link>
        <Link to="/owner/bookings" className="rounded-xl2 border border-forest/10 bg-white p-5 hover:shadow-md">
          <p className="font-display text-2xl text-forest">{bookings.length}</p>
          <p className="text-sm text-ink/60">Total bookings</p>
        </Link>
        <Link to="/groomers" className="rounded-xl2 bg-biscuit/20 p-5 hover:shadow-md">
          <p className="font-display text-lg text-forest">Book a session</p>
          <p className="text-sm text-ink/60">Find a groomer near you →</p>
        </Link>
      </div>

      <h2 className="mt-10 font-display text-xl text-forest">Upcoming sessions</h2>
      {upcoming.length === 0 ? (
        <p className="mt-3 text-ink/50">Nothing booked yet.</p>
      ) : (
        <div className="mt-4 space-y-4">
          {upcoming.map((b) => (
            <div key={b._id} className="rounded-xl2 border border-forest/10 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-forest">
                    {b.pet?.name} · {b.service?.name}
                  </p>
                  <p className="text-sm text-ink/60">
                    {new Date(b.date).toLocaleDateString()} · {b.timeSlot} with {b.groomer?.name}
                  </p>
                </div>
                <PawStepper status={b.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
