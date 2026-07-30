import { useEffect, useState } from "react";
import api from "../../api/axios";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const MyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get("/groomers/me/profile").then((res) => setProfile(res.data));
  }, []);

  if (!profile) return <p className="mx-auto max-w-3xl px-6 py-16 text-ink/50">Loading…</p>;

  const toggleSlot = (day, slot) => {
    const availability = [...profile.availability];
    const idx = availability.findIndex((a) => a.day === day);
    if (idx === -1) {
      availability.push({ day, slots: [slot] });
    } else {
      const slots = availability[idx].slots.includes(slot)
        ? availability[idx].slots.filter((s) => s !== slot)
        : [...availability[idx].slots, slot];
      availability[idx] = { day, slots };
    }
    setProfile({ ...profile, availability });
  };

  const hasSlot = (day, slot) => {
    const entry = profile.availability.find((a) => a.day === day);
    return entry ? entry.slots.includes(slot) : false;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put("/groomers/me/profile", {
      bio: profile.bio,
      experienceYears: profile.experienceYears,
      specialities: profile.specialities,
      serviceAreas: profile.serviceAreas,
      availability: profile.availability,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const SLOT_OPTIONS = ["09:00-11:00", "11:00-13:00", "14:00-16:00", "16:00-18:00"];

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Your profile</h1>
      {saved && <p className="mt-4 rounded-lg bg-forest/10 px-3 py-2 text-sm text-forest">Saved!</p>}

      <form onSubmit={handleSave} className="mt-6 flex flex-col gap-5">
        <div>
          <label className="text-sm font-medium text-forest">Bio</label>
          <textarea
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            rows={3}
            className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-forest">Years of experience</label>
            <input
              type="number"
              min="0"
              value={profile.experienceYears}
              onChange={(e) => setProfile({ ...profile, experienceYears: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Service area pincodes (comma-separated)</label>
            <input
              value={profile.serviceAreas.join(", ")}
              onChange={(e) =>
                setProfile({ ...profile, serviceAreas: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })
              }
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-forest">Specialities (comma-separated)</label>
          <input
            value={profile.specialities.join(", ")}
            onChange={(e) =>
              setProfile({ ...profile, specialities: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })
            }
            className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-forest">Weekly availability</label>
          <div className="mt-2 overflow-x-auto rounded-xl2 border border-forest/10">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="p-2 text-left text-forest/60">Day</th>
                  {SLOT_OPTIONS.map((s) => (
                    <th key={s} className="p-2 text-forest/60">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DAYS.map((day) => (
                  <tr key={day} className="border-t border-forest/10">
                    <td className="p-2 font-medium text-forest">{day}</td>
                    {SLOT_OPTIONS.map((slot) => (
                      <td key={slot} className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => toggleSlot(day, slot)}
                          className={`h-5 w-5 rounded ${
                            hasSlot(day, slot) ? "bg-forest" : "bg-forest/10"
                          }`}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 rounded-full bg-biscuit px-6 py-2.5 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
        >
          Save profile
        </button>
      </form>
    </div>
  );
};

export default MyProfile;
