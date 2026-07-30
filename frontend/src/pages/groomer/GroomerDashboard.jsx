import { useEffect, useState } from "react";
import api from "../../api/axios";
import PawStepper from "../../components/PawStepper";

const NEXT_STATUS = {
  pending: "confirmed",
  confirmed: "in-progress",
  "in-progress": "completed",
};

const NEXT_LABEL = {
  pending: "Confirm booking",
  confirmed: "Start grooming",
  "in-progress": "Mark completed",
};

const GroomerDashboard = () => {
  const [bookings, setBookings] = useState([]);

  const load = () => api.get("/bookings/groomer").then((res) => setBookings(res.data));

  useEffect(() => {
    load();
  }, []);

  const advance = async (booking) => {
    const next = NEXT_STATUS[booking.status];
    if (!next) return;
    await api.put(`/bookings/${booking._id}/status`, { status: next });
    load();
  };

  const active = bookings.filter((b) => !["completed", "cancelled"].includes(b.status));
  const past = bookings.filter((b) => ["completed", "cancelled"].includes(b.status));

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Your bookings</h1>

      <h2 className="mt-8 font-display text-lg text-forest">Active</h2>
      <div className="mt-4 space-y-4">
        {active.length === 0 && <p className="text-ink/50">No active bookings.</p>}
        {active.map((b) => (
          <div key={b._id} className="rounded-xl2 border border-forest/10 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-medium text-forest">
                  {b.pet?.name} ({b.pet?.species}) · {b.service?.name}
                </p>
                <p className="text-sm text-ink/60">
                  {new Date(b.date).toLocaleDateString()} · {b.timeSlot} · Owner: {b.owner?.name} ({b.owner?.phone})
                </p>
                {b.pet?.temperament && <p className="text-sm text-ink/50">Temperament: {b.pet.temperament}</p>}
              </div>
              <PawStepper status={b.status} />
            </div>
            {NEXT_STATUS[b.status] && (
              <button
                onClick={() => advance(b)}
                className="mt-4 rounded-full bg-forest px-4 py-1.5 text-sm font-semibold text-cream hover:bg-forest-light"
              >
                {NEXT_LABEL[b.status]}
              </button>
            )}
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-display text-lg text-forest">Past</h2>
      <div className="mt-4 space-y-3">
        {past.map((b) => (
          <div key={b._id} className="rounded-xl2 border border-forest/10 bg-white/60 p-4 text-sm text-ink/60">
            {b.pet?.name} · {b.service?.name} · {new Date(b.date).toLocaleDateString()} ·{" "}
            <span className="capitalize">{b.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroomerDashboard;
