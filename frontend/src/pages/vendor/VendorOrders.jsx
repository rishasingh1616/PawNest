import { useEffect, useState } from "react";
import api from "../../api/axios";

const NEXT_STATUS = { placed: "shipped", shipped: "delivered" };
const NEXT_LABEL = { placed: "Mark shipped", shipped: "Mark delivered" };

const VendorOrders = () => {
  const [orders, setOrders] = useState([]);

  const load = () => api.get("/orders/vendor").then((res) => setOrders(res.data));

  useEffect(() => {
    load();
  }, []);

  const advance = async (order) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    await api.put(`/orders/${order._id}/status`, { status: next });
    load();
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Orders</h1>

      <div className="mt-6 space-y-4">
        {orders.length === 0 && <p className="text-ink/50">No orders yet.</p>}
        {orders.map((o) => (
          <div key={o._id} className="rounded-xl2 border border-forest/10 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium text-forest">Order for {o.owner?.name}</p>
                <p className="text-sm text-ink/60">{new Date(o.createdAt).toLocaleDateString()}</p>
              </div>
              <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold capitalize text-forest">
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
            {NEXT_STATUS[o.status] && (
              <button
                onClick={() => advance(o)}
                className="mt-4 rounded-full bg-forest px-4 py-1.5 text-sm font-semibold text-cream hover:bg-forest-light"
              >
                {NEXT_LABEL[o.status]}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorOrders;
