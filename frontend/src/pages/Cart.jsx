import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const cart = useCart();
  const navigate = useNavigate();

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="font-display text-2xl text-forest">Your cart is empty</h1>
        <p className="mt-2 text-ink/60">Time to spoil your pet a little.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-cream">
          Go to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Your cart</h1>

      <div className="mt-6 space-y-3">
        {cart.items.map(({ product, qty }) => (
          <div key={product._id} className="flex items-center justify-between rounded-xl2 border border-forest/10 bg-white p-4">
            <div>
              <p className="font-medium text-forest">{product.name}</p>
              <p className="text-sm text-ink/60">₹{product.price} each</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-forest/20">
                <button
                  onClick={() => cart.updateQty(product._id, qty - 1)}
                  className="px-3 py-1 text-forest"
                >
                  −
                </button>
                <span className="w-6 text-center text-sm">{qty}</span>
                <button
                  onClick={() => cart.updateQty(product._id, qty + 1)}
                  className="px-3 py-1 text-forest"
                >
                  +
                </button>
              </div>
              <span className="w-16 text-right font-semibold text-forest">₹{product.price * qty}</span>
              <button onClick={() => cart.removeItem(product._id)} className="text-sm text-red-500 hover:underline">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between rounded-xl2 bg-forest/5 p-5">
        <span className="font-display text-lg text-forest">Total</span>
        <span className="font-display text-lg text-forest">₹{cart.total}</span>
      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="mt-6 w-full rounded-full bg-biscuit px-6 py-3 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
      >
        Proceed to checkout
      </button>
    </div>
  );
};

export default Cart;
