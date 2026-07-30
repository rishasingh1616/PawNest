import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import GroomersList from "./pages/GroomersList";
import GroomerProfilePage from "./pages/GroomerProfilePage";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import BookingPayment from "./pages/BookingPayment";

import OwnerDashboard from "./pages/owner/OwnerDashboard";
import MyPets from "./pages/owner/MyPets";
import MyBookings from "./pages/owner/MyBookings";
import OrderHistory from "./pages/owner/OrderHistory";

import GroomerDashboard from "./pages/groomer/GroomerDashboard";
import MyServices from "./pages/groomer/MyServices";
import MyProfile from "./pages/groomer/MyProfile";

import VendorDashboard from "./pages/vendor/VendorDashboard";
import MyProducts from "./pages/vendor/MyProducts";
import VendorOrders from "./pages/vendor/VendorOrders";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/groomers" element={<GroomersList />} />
          <Route
            path="/groomers/:userId"
            element={<GroomerProfilePage />}
          />

          <Route path="/shop" element={<Shop />} />

          <Route
            path="/cart"
            element={
              <ProtectedRoute roles={["owner"]}>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute roles={["owner"]}>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/payment/:bookingId"
            element={
              <ProtectedRoute roles={["owner"]}>
                <BookingPayment />
              </ProtectedRoute>
            }
          />

          {/* Owner */}
          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute roles={["owner"]}>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner/pets"
            element={
              <ProtectedRoute roles={["owner"]}>
                <MyPets />
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner/bookings"
            element={
              <ProtectedRoute roles={["owner"]}>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner/orders"
            element={
              <ProtectedRoute roles={["owner"]}>
                <OrderHistory />
              </ProtectedRoute>
            }
          />

          {/* Groomer */}
          <Route
            path="/groomer/dashboard"
            element={
              <ProtectedRoute roles={["groomer"]}>
                <GroomerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/groomer/services"
            element={
              <ProtectedRoute roles={["groomer"]}>
                <MyServices />
              </ProtectedRoute>
            }
          />

          <Route
            path="/groomer/profile"
            element={
              <ProtectedRoute roles={["groomer"]}>
                <MyProfile />
              </ProtectedRoute>
            }
          />

          {/* Vendor */}
          <Route
            path="/vendor/dashboard"
            element={
              <ProtectedRoute roles={["vendor"]}>
                <VendorDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/products"
            element={
              <ProtectedRoute roles={["vendor"]}>
                <MyProducts />
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/orders"
            element={
              <ProtectedRoute roles={["vendor"]}>
                <VendorOrders />
              </ProtectedRoute>
            }
          />

          {/* Admin */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;