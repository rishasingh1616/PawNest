import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

const BookingPayment = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [processing, setProcessing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();

    if (
      !form.cardHolder ||
      !form.cardNumber ||
      !form.expiry ||
      !form.cvv
    ) {
      setStatus({
        type: "error",
        message: "Please fill in all payment details.",
      });

      return;
    }

    setProcessing(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      await api.put(`/bookings/${bookingId}/payment`);

      setStatus({
        type: "success",
        message: "Payment completed successfully.",
      });

      setTimeout(() => {
        navigate("/owner/bookings");
      }, 1200);
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Payment could not be completed.",
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-6 py-12">
      <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm">
        <h1 className="font-display text-2xl text-forest">
          Complete your payment
        </h1>

        <p className="mt-2 text-sm text-ink/60">
          Enter the demo card details below. No real money will be
          charged.
        </p>

        <form onSubmit={handlePayment} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="cardHolder"
              className="text-sm font-medium text-forest"
            >
              Cardholder name
            </label>

            <input
              id="cardHolder"
              type="text"
              name="cardHolder"
              value={form.cardHolder}
              onChange={handleChange}
              placeholder="Risha Singh"
              required
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 outline-none focus:border-forest"
            />
          </div>

          <div>
            <label
              htmlFor="cardNumber"
              className="text-sm font-medium text-forest"
            >
              Card number
            </label>

            <input
              id="cardNumber"
              type="text"
              name="cardNumber"
              value={form.cardNumber}
              onChange={handleChange}
              placeholder="4242 4242 4242 4242"
              maxLength={19}
              required
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 outline-none focus:border-forest"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="expiry"
                className="text-sm font-medium text-forest"
              >
                Expiry
              </label>

              <input
                id="expiry"
                type="text"
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
                placeholder="12/28"
                maxLength={5}
                required
                className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 outline-none focus:border-forest"
              />
            </div>

            <div>
              <label
                htmlFor="cvv"
                className="text-sm font-medium text-forest"
              >
                CVV
              </label>

              <input
                id="cvv"
                type="password"
                name="cvv"
                value={form.cvv}
                onChange={handleChange}
                placeholder="123"
                maxLength={4}
                required
                className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2 outline-none focus:border-forest"
              />
            </div>
          </div>

          {status.message && (
            <p
              className={`rounded-lg px-3 py-2 text-sm ${
                status.type === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {status.message}
            </p>
          )}

          <button
            type="submit"
            disabled={processing}
            className="w-full rounded-full bg-biscuit px-6 py-3 font-semibold text-forest-dark hover:bg-biscuit-light disabled:cursor-not-allowed disabled:opacity-50"
          >
            {processing ? "Processing payment..." : "Pay now"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/owner/bookings")}
            disabled={processing}
            className="w-full text-sm text-ink/60 hover:text-forest disabled:opacity-50"
          >
            Cancel and return to My Bookings
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingPayment;