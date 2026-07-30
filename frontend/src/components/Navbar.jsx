import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const roleHome = {
  owner: "/owner/dashboard",
  groomer: "/groomer/dashboard",
  vendor: "/vendor/dashboard",
  admin: "/admin/dashboard",
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const cart = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between py-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="font-display text-2xl font-semibold text-forest"
          >
            PawNest<span className="text-biscuit-dark">.</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              to="/groomers"
              className="text-sm font-medium text-ink/80 hover:text-forest"
            >
              Book a groomer
            </Link>

            <Link
              to="/shop"
              className="text-sm font-medium text-ink/80 hover:text-forest"
            >
              Treats &amp; shop
            </Link>

            {user?.role === "owner" && (
              <>
                <Link
                  to="/owner/pets"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  My pets
                </Link>

                <Link
                  to="/owner/bookings"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  My bookings
                </Link>

                <Link
                  to="/owner/orders"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  Orders
                </Link>
              </>
            )}

            {user?.role === "groomer" && (
              <>
                <Link
                  to="/groomer/dashboard"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  Bookings
                </Link>

                <Link
                  to="/groomer/services"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  My services
                </Link>

                <Link
                  to="/groomer/profile"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  Profile
                </Link>
              </>
            )}

            {user?.role === "vendor" && (
              <>
                <Link
                  to="/vendor/products"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  My products
                </Link>

                <Link
                  to="/vendor/orders"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  Orders
                </Link>
              </>
            )}

            {user?.role === "admin" && (
              <Link
                to="/admin/users"
                className="text-sm font-medium text-ink/80 hover:text-forest"
              >
                Manage users
              </Link>
            )}

            {user && (
              <Link
                to={roleHome[user.role]}
                className="text-sm font-medium text-ink/80 hover:text-forest"
              >
                Dashboard
              </Link>
            )}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {user?.role === "owner" && (
              <Link
                to="/cart"
                className="relative rounded-full border border-forest/20 px-4 py-1.5 text-sm font-medium text-forest hover:bg-forest/5"
              >
                Cart

                {cart.count > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-biscuit-dark text-xs font-semibold text-white">
                    {cart.count}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <button
                onClick={handleLogout}
                className="rounded-full bg-forest px-4 py-1.5 text-sm font-medium text-cream hover:bg-forest-light"
              >
                Log out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-ink/80 hover:text-forest"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="rounded-full bg-forest px-4 py-1.5 text-sm font-medium text-cream hover:bg-forest-light"
                >
                  Get started
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 text-2xl text-forest md:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-forest/10 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              <Link
                to="/groomers"
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
              >
                Book a groomer
              </Link>

              <Link
                to="/shop"
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
              >
                Treats &amp; shop
              </Link>

              {user?.role === "owner" && (
                <>
                  <Link
                    to="/owner/pets"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    My pets
                  </Link>

                  <Link
                    to="/owner/bookings"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    My bookings
                  </Link>

                  <Link
                    to="/owner/orders"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    Orders
                  </Link>

                  <Link
                    to="/cart"
                    onClick={closeMenu}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    <span>Cart</span>

                    {cart.count > 0 && (
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-biscuit-dark px-2 text-xs font-semibold text-white">
                        {cart.count}
                      </span>
                    )}
                  </Link>
                </>
              )}

              {user?.role === "groomer" && (
                <>
                  <Link
                    to="/groomer/dashboard"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    Bookings
                  </Link>

                  <Link
                    to="/groomer/services"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    My services
                  </Link>

                  <Link
                    to="/groomer/profile"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    Profile
                  </Link>
                </>
              )}

              {user?.role === "vendor" && (
                <>
                  <Link
                    to="/vendor/products"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    My products
                  </Link>

                  <Link
                    to="/vendor/orders"
                    onClick={closeMenu}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                  >
                    Orders
                  </Link>
                </>
              )}

              {user?.role === "admin" && (
                <Link
                  to="/admin/users"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                >
                  Manage users
                </Link>
              )}

              {user && (
                <Link
                  to={roleHome[user.role]}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-forest/5 hover:text-forest"
                >
                  Dashboard
                </Link>
              )}

              <div className="mt-3 border-t border-forest/10 pt-3">
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-cream hover:bg-forest-light"
                  >
                    Log out
                  </button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="rounded-full border border-forest/20 px-4 py-2.5 text-center text-sm font-medium text-forest"
                    >
                      Log in
                    </Link>

                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="rounded-full bg-forest px-4 py-2.5 text-center text-sm font-medium text-cream"
                    >
                      Get started
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;