import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { user } = useAuth();
  const cart = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || { line1: "", city: "", state: "", pincode: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.post("/orders", {
        items: cart.items.map((i) => ({ productId: i.product._id, qty: i.qty })),
        shippingAddress: address,
      });
      cart.clearCart();
      navigate("/owner/orders");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't place the order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="mt-6 flex flex-col gap-4">
        <div>
          <label className="text-sm font-medium text-forest">Address line</label>
          <input
            required
            value={address.line1}
            onChange={(e) => setAddress({ ...address, line1: e.target.value })}
            className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-medium text-forest">City</label>
            <input
              required
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">State</label>
            <input
              required
              value={address.state}
              onChange={(e) => setAddress({ ...address, state: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-forest">Pincode</label>
            <input
              required
              value={address.pincode}
              onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
              className="mt-1 w-full rounded-lg border border-forest/20 px-3 py-2"
            />
          </div>
        </div>

        <div className="mt-2 rounded-xl2 bg-forest/5 p-4">
          {cart.items.map((i) => (
            <div key={i.product._id} className="flex justify-between text-sm text-ink/70">
              <span>
                {i.product.name} × {i.qty}
              </span>
              <span>₹{i.product.price * i.qty}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-forest/10 pt-2 font-semibold text-forest">
            <span>Total</span>
            <span>₹{cart.total}</span>
          </div>
        </div>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-full bg-biscuit px-6 py-3 text-sm font-semibold text-forest-dark hover:bg-biscuit-light disabled:opacity-60"
        >
          {submitting ? "Placing order…" : "Place order (cash on delivery)"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
