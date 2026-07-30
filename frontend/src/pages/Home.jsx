import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PawIcon from "../components/PawIcon";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = [
  { key: "bath-brush", label: "Bath & Brush", icon: "🛁" },
  { key: "haircut", label: "Haircut & Trim", icon: "✂️" },
  { key: "de-shedding", label: "De-shedding", icon: "🧹" },
  { key: "spa", label: "Spa & Pawdicure", icon: "💆" },
  { key: "full-package", label: "Full Package", icon: "🎀" },
];

const STEPS = [
  {
    n: "01",
    title: "Tell us about your pet",
    copy: "Add their breed, temperament and any quirks groomers should know.",
  },
  {
    n: "02",
    title: "Pick a groomer & slot",
    copy: "Browse verified groomers near you and book a time that works.",
  },
  {
    n: "03",
    title: "They come to your door",
    copy: "Track the visit stage by stage, from arrival to a fresh finish.",
  },
  {
    n: "04",
    title: "Treat them right after",
    copy: "Grab a jerky stick or a chew toy from the shop while you wait.",
  },
];

const Home = () => {
  const { user } = useAuth();

  const [upcomingBooking, setUpcomingBooking] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const loadUpcomingBooking = async () => {
      if (!user || user.role !== "owner") {
        setUpcomingBooking(null);
        return;
      }

      try {
        setBookingLoading(true);

        const response = await api.get("/bookings/mine");

        const bookings = Array.isArray(response.data)
          ? response.data
          : response.data?.bookings || [];

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const nextBooking = bookings
          .filter((booking) => {
            if (
              booking.status === "cancelled" ||
              booking.status === "completed"
            ) {
              return false;
            }

            const bookingDate = new Date(booking.date);
            bookingDate.setHours(0, 0, 0, 0);

            return bookingDate >= today;
          })
          .sort((a, b) => {
            return new Date(a.date) - new Date(b.date);
          })[0];

        setUpcomingBooking(nextBooking || null);
      } catch (error) {
        console.error("Could not load upcoming booking:", error);
        setUpcomingBooking(null);
      } finally {
        setBookingLoading(false);
      }
    };

    loadUpcomingBooking();
  }, [user]);

  const formatBookingDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getProgressWidth = (status) => {
    switch (status) {
      case "confirmed":
        return "40%";

      case "in-progress":
        return "70%";

      case "completed":
        return "100%";

      default:
        return "15%";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "confirmed":
        return "Booking confirmed";

      case "in-progress":
        return "Grooming in progress";

      case "completed":
        return "Grooming completed";

      default:
        return "Waiting for groomer confirmation";
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest">
        <div className="pointer-events-none absolute -right-24 -top-24 opacity-[0.08]">
          <PawIcon className="h-96 w-96 text-cream" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1 text-xs font-medium text-biscuit">
              <PawIcon className="h-3.5 w-3.5" />
              Grooming that comes to you
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-cream sm:text-5xl">
              A calm, gentle groom — right at your doorstep.
            </h1>

            <p className="mt-5 max-w-md text-cream/70">
              Book vetted groomers for baths, haircuts and spa days, then
              treat your pet to jerky, chews and toys — all in one app.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/groomers"
                className="rounded-full bg-biscuit px-6 py-3 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
              >
                Book a grooming session
              </Link>

              <Link
                to="/shop"
                className="rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold text-cream hover:bg-cream/10"
              >
                Browse treats & toys
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="w-full max-w-sm rounded-xl2 bg-cream p-6 shadow-2xl">
              {bookingLoading ? (
                <p className="text-sm text-forest/60">
                  Loading your upcoming session...
                </p>
              ) : upcomingBooking ? (
                <>
                  <p className="font-display text-sm text-forest/50">
                    Upcoming session
                  </p>

                  <p className="mt-1 font-display text-xl text-forest">
                    {upcomingBooking.pet?.name || "Your pet"} —{" "}
                    {upcomingBooking.service?.name ||
                      upcomingBooking.serviceName ||
                      "Grooming session"}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm text-forest/70">
                    <PawIcon className="h-4 w-4 text-biscuit-dark" />

                    <span>
                      {formatBookingDate(upcomingBooking.date)}
                      {upcomingBooking.timeSlot
                        ? ` at ${upcomingBooking.timeSlot}`
                        : ""}
                    </span>
                  </div>

                  {upcomingBooking.groomer?.name && (
                    <p className="mt-2 text-sm text-forest/60">
                      Groomer: {upcomingBooking.groomer.name}
                    </p>
                  )}

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-forest/10">
                    <div
                      className="h-full rounded-full bg-biscuit-dark transition-all duration-500"
                      style={{
                        width: getProgressWidth(upcomingBooking.status),
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-3">
                    <p className="text-xs text-forest/50">
                      {getStatusText(upcomingBooking.status)}
                    </p>

                    <Link
                      to="/owner/bookings"
                      className="text-xs font-semibold text-forest hover:underline"
                    >
                      View booking
                    </Link>
                  </div>
                </>
              ) : user?.role === "owner" ? (
                <>
                  <p className="font-display text-sm text-forest/50">
                    No upcoming sessions
                  </p>

                  <p className="mt-1 font-display text-xl text-forest">
                    Ready for your pet&apos;s next pampering?
                  </p>

                  <p className="mt-3 text-sm text-forest/60">
                    Choose a trusted groomer and book a convenient slot.
                  </p>

                  <Link
                    to="/groomers"
                    className="mt-5 inline-block rounded-full bg-biscuit px-5 py-2.5 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
                  >
                    Book a session
                  </Link>
                </>
              ) : (
                <>
                  <p className="font-display text-sm text-forest/50">
                    Your next grooming session
                  </p>

                  <p className="mt-1 font-display text-xl text-forest">
                    Everything in one simple place
                  </p>

                  <p className="mt-3 text-sm text-forest/60">
                    Log in as a pet owner to view your upcoming booking.
                  </p>

                  <Link
                    to="/login"
                    className="mt-5 inline-block rounded-full bg-biscuit px-5 py-2.5 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
                  >
                    Log in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl text-forest">
          What kind of pampering today?
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category.key}
              to={`/groomers?speciality=${encodeURIComponent(
                category.label
              )}`}
              className="flex flex-col items-center gap-2 rounded-xl2 border border-forest/10 bg-white px-3 py-6 text-center hover:shadow-md hover:shadow-forest/5"
            >
              <span className="text-2xl">{category.icon}</span>

              <span className="text-sm font-medium text-forest">
                {category.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-blush/30 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl text-forest">
            How a booking unfolds
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.n} className="rounded-xl2 bg-white p-5">
                <span className="font-display text-3xl text-biscuit-dark">
                  {step.n}
                </span>

                <h3 className="mt-3 font-display text-lg text-forest">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm text-ink/70">
                  {step.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop teaser */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl2 bg-forest px-8 py-10 text-cream sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl">
              Treats, toys & grooming essentials
            </h2>

            <p className="mt-2 max-w-md text-cream/70">
              From jerky sticks to dental chews, stock up while your
              pet&apos;s next session is booked.
            </p>
          </div>

          <Link
            to="/shop"
            className="whitespace-nowrap rounded-full bg-biscuit px-6 py-3 text-sm font-semibold text-forest-dark hover:bg-biscuit-light"
          >
            Visit the shop
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;