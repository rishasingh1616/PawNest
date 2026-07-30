import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import StarRating from "../components/StarRating";

const GroomerProfilePage = () => {
  const { userId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [pets, setPets] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  const [form, setForm] = useState({
    petId: "",
    date: "",
    timeSlot: "",
    notes: "",
    paymentMethod: "pay-after-service",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadGroomer = async () => {
      try {
        const [groomerResponse, reviewsResponse] = await Promise.all([
          api.get(`/groomers/${userId}`),
          api.get(`/reviews/groomer/${userId}`),
        ]);

        setData(groomerResponse.data);
        setReviews(reviewsResponse.data);
      } catch (err) {
        setStatus({
          type: "error",
          message:
            err.response?.data?.message ||
            "Could not load the groomer profile.",
        });
      }
    };

    loadGroomer();
  }, [userId]);

  useEffect(() => {
    const loadPets = async () => {
      if (user?.role !== "owner") {
        setPets([]);
        return;
      }

      try {
        const response = await api.get("/pets");
        setPets(response.data);
      } catch (err) {
        setStatus({
          type: "error",
          message:
            err.response?.data?.message ||
            "Could not load your pets.",
        });
      }
    };

    loadPets();
  }, [user]);

  const getAvailableSlots = () => {
    if (!data || !form.date) return [];

    const selectedDate = new Date(`${form.date}T00:00:00`);

    const dayName = selectedDate.toLocaleDateString("en-US", {
      weekday: "short",
    });

    const dayEntry = data.profile.availability?.find(
      (availability) => availability.day === dayName
    );

    return dayEntry?.slots || [];
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);

    setStatus({
      type: "",
      message: "",
    });
  };

  const handleBook = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "owner") {
      setStatus({
        type: "error",
        message: "Only pet-owner accounts can create bookings.",
      });
      return;
    }

    if (!selectedService) {
      setStatus({
        type: "error",
        message: "Please select a grooming service.",
      });
      return;
    }

    setSubmitting(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await api.post("/bookings", {
        petId: form.petId,
        groomerId: userId,
        serviceId: selectedService._id,
        date: form.date,
        timeSlot: form.timeSlot,
        address: user.address,
        notes: form.notes,
        paymentMethod: form.paymentMethod,
      });

      const createdBooking = response.data;

      if (form.paymentMethod === "online") {
        navigate(`/payment/${createdBooking._id}`);
        return;
      }

      setStatus({
        type: "success",
        message:
          "Booking created successfully! You can track it from My Bookings.",
      });

      setSelectedService(null);

      setForm({
        petId: "",
        date: "",
        timeSlot: "",
        notes: "",
        paymentMethod: "pay-after-service",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Couldn't complete the booking.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!data) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16">
        {status.message ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {status.message}
          </p>
        ) : (
          <p className="text-ink/50">Loading groomer…</p>
        )}
      </div>
    );
  }

  const { profile, services } = data;
  const availableSlots = getAvailableSlots();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blush font-display text-2xl text-forest">
          {profile.user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h1 className="font-display text-2xl text-forest">
            {profile.user.name}
          </h1>

          <StarRating
            value={profile.rating}
            count={profile.ratingCount}
          />
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-ink/70">
        {profile.bio || "No bio has been added yet."}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {profile.specialities?.map((speciality) => (
          <span
            key={speciality}
            className="rounded-full bg-forest/5 px-2.5 py-1 text-xs text-forest"
          >
            {speciality}
          </span>
        ))}
      </div>

      <h2 className="mt-10 font-display text-xl text-forest">
        Services
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {services.length === 0 && (
          <p className="text-sm text-ink/50">
            This groomer has not added any active services yet.
          </p>
        )}

        {services.map((service) => (
          <button
            key={service._id}
            type="button"
            onClick={() => handleServiceSelect(service)}
            className={`rounded-xl2 border p-4 text-left transition-colors ${
              selectedService?._id === service._id
                ? "border-forest bg-forest/5"
                : "border-forest/10 bg-white hover:bg-forest/5"
            }`}
          >
            <p className="font-display text-lg text-forest">
              {service.name}
            </p>

            <p className="mt-1 text-sm text-ink/60">
              {service.description}
            </p>

            <p className="mt-2 text-sm font-semibold text-forest">
              ₹{service.price} · {service.durationMinutes} min
            </p>
          </button>
        ))}
      </div>

      {selectedService && (
        <form
          onSubmit={handleBook}
          className="mt-8 rounded-xl2 border border-forest/10 bg-white p-6"
        >
          <h3 className="font-display text-lg text-forest">
            Book {selectedService.name}
          </h3>

          <p className="mt-1 text-sm text-ink/60">
            Service price: ₹{selectedService.price}
          </p>

          {!user && (
            <p className="mt-3 text-sm text-ink/60">
              Log in as a pet owner to book this session.
            </p>
          )}

          {user && user.role !== "owner" && (
            <p className="mt-3 rounded-lg bg-biscuit/15 px-3 py-2 text-sm text-biscuit-dark">
              Only pet-owner accounts can book grooming sessions.
            </p>
          )}

          {user?.role === "owner" && (
            <>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-forest">
                    Pet
                  </label>

                  <select
                    required
                    value={form.petId}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        petId: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
                  >
                    <option value="">Select a pet</option>

                    {pets.map((pet) => (
                      <option key={pet._id} value={pet._id}>
                        {pet.name} ({pet.species})
                      </option>
                    ))}
                  </select>

                  {pets.length === 0 && (
                    <p className="mt-1 text-xs text-ink/50">
                      No pets yet — add one from your dashboard first.
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-forest">
                    Date
                  </label>

                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={form.date}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        date: e.target.value,
                        timeSlot: "",
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-forest">
                    Time slot
                  </label>

                  <select
                    required
                    value={form.timeSlot}
                    disabled={!form.date || availableSlots.length === 0}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        timeSlot: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 disabled:cursor-not-allowed disabled:bg-gray-50"
                  >
                    <option value="">Select a slot</option>

                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>

                  {form.date && availableSlots.length === 0 && (
                    <p className="mt-1 text-xs text-ink/50">
                      The groomer is not available that day. Try another
                      date.
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-forest">
                    Notes for the groomer
                  </label>

                  <input
                    value={form.notes}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        notes: e.target.value,
                      })
                    }
                    placeholder="Gate code, nervous with clippers, etc."
                    className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-forest">
                    Payment method
                  </label>

                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    <label
                      className={`cursor-pointer rounded-xl2 border p-4 transition-colors ${
                        form.paymentMethod === "pay-after-service"
                          ? "border-forest bg-forest/5"
                          : "border-forest/10 hover:bg-forest/5"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="pay-after-service"
                          checked={
                            form.paymentMethod ===
                            "pay-after-service"
                          }
                          onChange={(e) =>
                            setForm({
                              ...form,
                              paymentMethod: e.target.value,
                            })
                          }
                          className="mt-1"
                        />

                        <div>
                          <p className="font-medium text-forest">
                            Pay after service
                          </p>

                          <p className="mt-1 text-xs text-ink/50">
                            Pay the groomer after the appointment is
                            completed.
                          </p>
                        </div>
                      </div>
                    </label>

                    <label
                      className={`cursor-pointer rounded-xl2 border p-4 transition-colors ${
                        form.paymentMethod === "online"
                          ? "border-forest bg-forest/5"
                          : "border-forest/10 hover:bg-forest/5"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="online"
                          checked={form.paymentMethod === "online"}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              paymentMethod: e.target.value,
                            })
                          }
                          className="mt-1"
                        />

                        <div>
                          <p className="font-medium text-forest">
                            Pay online
                          </p>

                          <p className="mt-1 text-xs text-ink/50">
                            Continue to the demo online-payment page.
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {status.message && (
                <p
                  className={`mt-4 rounded-lg px-3 py-2 text-sm ${
                    status.type === "success"
                      ? "bg-forest/10 text-forest"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={
                  submitting ||
                  pets.length === 0 ||
                  !form.petId ||
                  !form.date ||
                  !form.timeSlot
                }
                className="mt-5 rounded-full bg-biscuit px-6 py-2.5 text-sm font-semibold text-forest-dark hover:bg-biscuit-light disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting
                  ? form.paymentMethod === "online"
                    ? "Opening payment…"
                    : "Booking…"
                  : form.paymentMethod === "online"
                    ? `Continue to payment · ₹${selectedService.price}`
                    : `Confirm booking · ₹${selectedService.price}`}
              </button>
            </>
          )}
        </form>
      )}

      <h2 className="mt-10 font-display text-xl text-forest">
        Reviews
      </h2>

      <div className="mt-4 space-y-4">
        {reviews.length === 0 && (
          <p className="text-ink/50">No reviews yet.</p>
        )}

        {reviews.map((review) => (
          <div
            key={review._id}
            className="rounded-xl2 border border-forest/10 bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="font-medium text-forest">
                {review.owner?.name || "Pet owner"}
              </p>

              <StarRating value={review.rating} />
            </div>

            <p className="mt-1 text-sm text-ink/70">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroomerProfilePage;