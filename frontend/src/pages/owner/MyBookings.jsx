import { useEffect, useState } from "react";
import api from "../../api/axios";
import PawStepper from "../../components/PawStepper";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [reviewFor, setReviewFor] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [cancellingId, setCancellingId] = useState(null);

  const load = async () => {
    try {
      const res = await api.get("/bookings/mine");
      setBookings(res.data);
    } catch (err) {
      setMessageType("error");
      setMessage(
        err.response?.data?.message || "Could not load your bookings."
      );
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (id) => {
    const shouldCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!shouldCancel) return;

    setMessage("");
    setCancellingId(id);

    try {
      const res = await api.put(`/bookings/${id}/cancel`);

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === id
            ? {
                ...booking,
                status: res.data.status,
              }
            : booking
        )
      );

      setMessageType("success");
      setMessage("Booking cancelled successfully.");
    } catch (err) {
      setMessageType("error");
      setMessage(
        err.response?.data?.message || "Could not cancel this booking."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.post("/reviews", {
        bookingId: reviewFor,
        ...reviewForm,
      });

      setReviewFor(null);
      setReviewForm({
        rating: 5,
        comment: "",
      });

      setMessageType("success");
      setMessage("Thanks for the review!");
    } catch (err) {
      setMessageType("error");
      setMessage(
        err.response?.data?.message || "Couldn't submit the review."
      );
    }
  };

  const formatPaymentMethod = (method) => {
    if (method === "online") return "Online payment";
    return "Pay after service";
  };

  const paymentStatusClass = (status) => {
    if (status === "paid") {
      return "bg-green-100 text-green-700";
    }

    if (status === "refunded") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-amber-100 text-amber-700";
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">
        My bookings
      </h1>

      {message && (
        <p
          className={`mt-4 rounded-lg px-3 py-2 text-sm ${
            messageType === "success"
              ? "bg-forest/10 text-forest"
              : "bg-red-50 text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      <div className="mt-6 space-y-4">
        {bookings.length === 0 && (
          <p className="text-ink/50">No bookings yet.</p>
        )}

        {bookings.map((b) => (
          <div
            key={b._id}
            className="rounded-xl2 border border-forest/10 bg-white p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-medium text-forest">
                  {b.pet?.name || "Pet"} ·{" "}
                  {b.service?.name || "Grooming service"}
                </p>

                <p className="mt-1 text-sm text-ink/60">
                  {new Date(b.date).toLocaleDateString("en-IN")} ·{" "}
                  {b.timeSlot} with {b.groomer?.name}
                </p>

                <p className="mt-1 text-sm font-semibold text-forest">
                  ₹{b.price}
                </p>
              </div>

              <PawStepper status={b.status} />
            </div>

            <div className="mt-4 grid gap-3 rounded-lg bg-forest/5 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-ink/50">
                  Payment method
                </p>

                <p className="mt-1 text-sm font-medium text-forest">
                  {formatPaymentMethod(b.paymentMethod)}
                </p>
              </div>

              <div>
                <p className="text-xs text-ink/50">
                  Payment status
                </p>

                <span
                  className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${paymentStatusClass(
                    b.paymentStatus
                  )}`}
                >
                  {b.paymentStatus || "unpaid"}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {["pending", "confirmed"].includes(b.status) && (
                <button
                  type="button"
                  onClick={() => handleCancel(b._id)}
                  disabled={cancellingId === b._id}
                  className="text-sm text-red-500 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {cancellingId === b._id
                    ? "Cancelling…"
                    : "Cancel booking"}
                </button>
              )}

              {b.status === "completed" && (
                <button
                  type="button"
                  onClick={() => setReviewFor(b._id)}
                  className="text-sm font-medium text-forest hover:underline"
                >
                  Leave a review
                </button>
              )}
            </div>

            {reviewFor === b._id && (
              <form
                onSubmit={submitReview}
                className="mt-4 rounded-lg bg-forest/5 p-4"
              >
                <label className="text-sm font-medium text-forest">
                  Rating
                </label>

                <select
                  value={reviewForm.rating}
                  onChange={(e) =>
                    setReviewForm({
                      ...reviewForm,
                      rating: Number(e.target.value),
                    })
                  }
                  className="mt-1 block rounded-lg border border-forest/20 px-3 py-1.5"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} star{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>

                <textarea
                  placeholder="How did it go?"
                  value={reviewForm.comment}
                  onChange={(e) =>
                    setReviewForm({
                      ...reviewForm,
                      comment: e.target.value,
                    })
                  }
                  className="mt-3 w-full rounded-lg border border-forest/20 px-3 py-2"
                  rows={2}
                />

                <button
                  type="submit"
                  className="mt-3 rounded-full bg-forest px-4 py-1.5 text-sm font-semibold text-cream hover:bg-forest-light"
                >
                  Submit review
                </button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;