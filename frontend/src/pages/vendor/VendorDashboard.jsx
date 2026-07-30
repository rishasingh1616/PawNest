import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const VendorDashboard = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/products/mine/list").then((res) => setProducts(res.data));
    api.get("/orders/vendor").then((res) => setOrders(res.data));
  }, []);

  const pendingOrders = orders.filter((o) => o.status === "placed").length;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-3xl text-forest">Welcome, {user?.name}</h1>
      {!user?.isVerified && (
        <p className="mt-3 rounded-lg bg-biscuit/20 px-3 py-2 text-sm text-biscuit-dark">
          Your vendor account is pending admin verification — your products won't appear in the shop until then.
        </p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link to="/vendor/products" className="rounded-xl2 border border-forest/10 bg-white p-5 hover:shadow-md">
          <p className="font-display text-2xl text-forest">{products.length}</p>
          <p className="text-sm text-ink/60">Products listed</p>
        </Link>
        <Link to="/vendor/orders" className="rounded-xl2 border border-forest/10 bg-white p-5 hover:shadow-md">
          <p className="font-display text-2xl text-forest">{pendingOrders}</p>
          <p className="text-sm text-ink/60">Orders to ship</p>
        </Link>
        <Link to="/vendor/products" className="rounded-xl2 bg-biscuit/20 p-5 hover:shadow-md">
          <p className="font-display text-lg text-forest">+ Add a product</p>
          <p className="text-sm text-ink/60">List a new treat or toy →</p>
        </Link>
      </div>
    </div>
  );
};

export default VendorDashboard;
