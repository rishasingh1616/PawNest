import { useEffect, useState } from "react";
import api from "../../api/axios";

const STATUS_COLOR = {
  placed: "bg-forest/10 text-forest",
  shipped: "bg-biscuit/20 text-biscuit-dark",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-50 text-red-600",
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/mine").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Order history</h1>

      <div className="mt-6 space-y-4">
        {orders.length === 0 && <p className="text-ink/50">No orders yet — visit the shop to treat your pet.</p>}
        {orders.map((o) => (
          <div key={o._id} className="rounded-xl2 border border-forest/10 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-ink/50">{new Date(o.createdAt).toLocaleDateString()}</p>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_COLOR[o.status]}`}>
                {o.status}
              </span>
            </div>
            <div className="mt-3 space-y-1">
              {o.items.map((i, idx) => (
                <div key={idx} className="flex justify-between text-sm text-ink/70">
                  <span>
                    {i.name} × {i.qty}
                  </span>
                  <span>₹{i.price * i.qty}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between border-t border-forest/10 pt-2 font-semibold text-forest">
              <span>Total</span>
              <span>₹{o.totalAmount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
