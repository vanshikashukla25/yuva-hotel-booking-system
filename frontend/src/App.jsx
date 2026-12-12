
import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  Menu,
  ArrowRight,
  Star,
  Wifi,
  Coffee,
  Waves,
  Sparkles,
} from "lucide-react";

import "./App.css";

const API_URL = "http://localhost:5000/api";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Search form
  const [booking, setBooking] = useState({
    destination: "Mumbai",
    checkIn: "",
    checkOut: "",
    guests: "2 Guests",
  });

  const [searchApplied, setSearchApplied] = useState(false);

  // Authentication
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("kadUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Hotels
  const [hotels, setHotels] = useState([]);
  const [hotelsLoading, setHotelsLoading] = useState(true);
  const [hotelsError, setHotelsError] = useState("");

  // Booking modal
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: "2",
  });

  // My Bookings
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [myBookings, setMyBookings] = useState([]);
  const [myBookingsLoading, setMyBookingsLoading] = useState(false);
  const [myBookingsError, setMyBookingsError] = useState("");

  // Fetch hotels
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setHotelsLoading(true);
        setHotelsError("");

        const response = await fetch(`${API_URL}/hotels`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load hotels.");
        }

        setHotels(data.hotels || []);
      } catch (error) {
        console.error("Hotel fetching error:", error);
        setHotelsError("Unable to load hotels. Please try again later.");
      } finally {
        setHotelsLoading(false);
      }
    };

    fetchHotels();
  }, []);

  // Hotel search
  const handleSearch = (e) => {
    e.preventDefault();

    if (booking.checkOut <= booking.checkIn) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    setSearchApplied(true);

    document.getElementById("properties")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const visibleHotels = searchApplied
    ? hotels.filter((hotel) => {
        const searchText = booking.destination.trim().toLowerCase();

        return (
          hotel.name.toLowerCase().includes(searchText) ||
          hotel.location.toLowerCase().includes(searchText)
        );
      })
    : hotels;

  // Login and Registration
  const handleAuthSubmit = async (e) => {
    e.preventDefault();

    setAuthLoading(true);
    setAuthMessage("");

    const endpoint = authMode === "register" ? "register" : "login";

    const requestBody =
      authMode === "register"
        ? authForm
        : {
            email: authForm.email,
            password: authForm.password,
          };

    try {
      const response = await fetch(`${API_URL}/auth/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            data.errors?.[0]?.msg ||
            "Something went wrong. Please try again."
        );
      }

      if (authMode === "register") {
        setAuthMessage("Registration successful! Please log in.");
        setAuthMode("login");

        setAuthForm({
          name: "",
          email: authForm.email,
          password: "",
        });
      } else {
        localStorage.setItem("kadToken", data.token);
        localStorage.setItem("kadUser", JSON.stringify(data.user));

        setCurrentUser(data.user);
        setAuthOpen(false);

        setAuthForm({
          name: "",
          email: "",
          password: "",
        });

        setAuthMessage("");
        alert(`Welcome to KAD Stays, ${data.user.name}!`);
      }
    } catch (error) {
      setAuthMessage(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("kadToken");
    localStorage.removeItem("kadUser");

    setCurrentUser(null);
    setMyBookingsOpen(false);
    setSelectedHotel(null);

    alert("You have been logged out successfully.");
  };

  // Open booking form
  const handleBookNow = (hotel) => {
    if (!currentUser) {
      setAuthMode("login");
      setAuthMessage("Please login before booking a hotel.");
      setAuthOpen(true);
      return;
    }

    setSelectedHotel(hotel);
    setBookingMessage("");
    setBookingSuccess(false);

    setBookingForm({
      checkIn: booking.checkIn || "",
      checkOut: booking.checkOut || "",
      guests: String(parseInt(booking.guests, 10) || 2),
    });
  };

  // Create booking
  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("kadToken");

    if (!token) {
      setBookingMessage("Please login again to continue.");
      return;
    }

    if (bookingForm.checkOut <= bookingForm.checkIn) {
      setBookingMessage("Check-out date must be after check-in date.");
      return;
    }

    setBookingLoading(true);
    setBookingMessage("");
    setBookingSuccess(false);

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          hotelId: selectedHotel.id,
          checkIn: bookingForm.checkIn,
          checkOut: bookingForm.checkOut,
          guests: Number(bookingForm.guests),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to complete booking.");
      }

      setBookingSuccess(true);
      setBookingMessage(
        `Your booking at ${selectedHotel.name} has been created successfully!`
      );
    } catch (error) {
      setBookingMessage(error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  // Fetch My Bookings
  const handleMyBookings = async () => {
    if (!currentUser) {
      setAuthMode("login");
      setAuthMessage("Please login to view your bookings.");
      setAuthOpen(true);
      return;
    }

    setMyBookingsOpen(true);
    setMyBookingsLoading(true);
    setMyBookingsError("");

    try {
      const token = localStorage.getItem("kadToken");

      const response = await fetch(`${API_URL}/bookings/my`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to fetch bookings.");
      }

      setMyBookings(data.bookings || []);
    } catch (error) {
      setMyBookingsError(error.message);
    } finally {
      setMyBookingsLoading(false);
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          <Sparkles size={25} />
          <span>
            THE KAD
            <small>STAYS & EXPERIENCES</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <Menu />
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#properties" onClick={() => setMenuOpen(false)}>
            Our Hotels
          </a>

          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experience
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <>
              <button
                className="auth-button"
                onClick={handleMyBookings}
              >
                My Bookings
              </button>

              <button
                className="auth-button"
                onClick={handleLogout}
              >
                Logout ({currentUser.name})
              </button>
            </>
          ) : (
            <button
              className="auth-button"
              onClick={() => {
                setAuthMode("login");
                setAuthMessage("");
                setAuthOpen(true);
              }}
            >
              Login / Register
            </button>
          )}

          <a href="#booking" className="nav-button">
            Book Your Stay <ArrowRight size={16} />
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={15} /> A NEW WAY TO EXPERIENCE LUXURY
          </span>

          <h1>
            Your escape.
            <br />
            <span>Our hospitality.</span>
          </h1>

          <p>
            Discover thoughtfully designed stays, exceptional comfort
            and unforgettable experiences in the heart of Mumbai.
          </p>

          <a href="#properties" className="hero-button">
            Explore Our Hotels <ArrowRight size={17} />
          </a>
        </div>

        <div className="hero-bottom">
          <span>CRAFTED FOR YOUR COMFORT</span>
          <span>MUMBAI · INDIA</span>
        </div>
      </section>

      {/* BOOKING SEARCH */}
      <section className="booking-section" id="booking">
        <form className="booking-bar" onSubmit={handleSearch}>
          <div className="booking-field">
            <MapPin />
            <div>
              <label>DESTINATION</label>
              <input
                type="text"
                value={booking.destination}
                onChange={(e) => {
                  setBooking({
                    ...booking,
                    destination: e.target.value,
                  });
                  setSearchApplied(false);
                }}
                required
              />
            </div>
          </div>

          <div className="booking-field">
            <CalendarDays />
            <div>
              <label>CHECK IN</label>
              <input
                type="date"
                value={booking.checkIn}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    checkIn: e.target.value,
                    checkOut: "",
                  })
                }
                required
              />
            </div>
          </div>

          <div className="booking-field">
            <CalendarDays />
            <div>
              <label>CHECK OUT</label>
              <input
                type="date"
                min={booking.checkIn || undefined}
                value={booking.checkOut}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    checkOut: e.target.value,
                  })
                }
                required
              />
            </div>
          </div>

          <div className="booking-field">
            <Users />
            <div>
              <label>GUESTS</label>
              <select
                value={booking.guests}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    guests: e.target.value,
                  })
                }
              >
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5+ Guests</option>
              </select>
            </div>
          </div>

          <button className="search-button" type="submit">
            <Search size={18} /> Search
          </button>
        </form>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section" id="experience">
        <div className="section-label">THE KAD EXPERIENCE</div>

        <h2>
          More than a stay.
          <br />
          <span>A feeling to remember.</span>
        </h2>

        <p>
          Every detail is thoughtfully curated to make your journey
          special. From warm welcomes to memorable moments, experience
          hospitality that feels like home.
        </p>

        <div className="amenities">
          <div><Wifi /> Complimentary Wi-Fi</div>
          <div><Coffee /> Fine Dining</div>
          <div><Waves /> Relaxation & Wellness</div>
        </div>
      </section>

      {/* HOTEL PROPERTIES */}
      <section className="properties-section" id="properties">
        <div className="properties-heading">
          <div>
            <div className="section-label">FIND YOUR PERFECT STAY</div>
            <h2>Our <span>Properties</span></h2>
          </div>

          <a href="#booking" className="view-all">
            Explore all stays <ArrowRight size={17} />
          </a>
        </div>

        {hotelsLoading && (
          <p className="hotel-status">Loading hotels...</p>
        )}

        {!hotelsLoading && hotelsError && (
          <p className="hotel-status">{hotelsError}</p>
        )}

        {!hotelsLoading && !hotelsError && visibleHotels.length === 0 && (
          <p className="hotel-status">
            No hotels found. Try another destination.
          </p>
        )}

        {!hotelsLoading && !hotelsError && visibleHotels.length > 0 && (
          <div className="hotel-grid">
            {visibleHotels.map((hotel) => (
              <article className="hotel-card" key={hotel.id}>
                <div className="hotel-image">
                  <img
                    src={
                      hotel.imageUrl ||
                      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900"
                    }
                    alt={hotel.name}
                  />

                  <span className="hotel-tag">FEATURED STAY</span>
                </div>

                <div className="hotel-details">
                  <div className="hotel-location">
                    <MapPin size={14} /> {hotel.location}
                  </div>

                  <h3>{hotel.name}</h3>

                  <p className="hotel-description">
                    {hotel.description}
                  </p>

                  <div className="hotel-bottom">
                    <div className="hotel-rating">
                      <Star size={15} fill="currentColor" />
                      {hotel.rating}
                    </div>

                    <div className="hotel-price">
                      <strong>
                        ₹{Number(hotel.pricePerNight).toLocaleString("en-IN")}
                      </strong>
                      <small>/ night</small>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="hotel-link book-now-button"
                    onClick={() => handleBookNow(hotel)}
                  >
                    Book Now <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* LOGIN AND REGISTER POPUP */}
      {authOpen && (
        <div
          className="auth-overlay"
          onClick={() => setAuthOpen(false)}
        >
          <div
            className="auth-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="auth-close"
              onClick={() => setAuthOpen(false)}
              aria-label="Close popup"
            >
              ×
            </button>

            <h2>
              {authMode === "login" ? "Welcome Back" : "Create Account"}
            </h2>

            <p>
              {authMode === "login"
                ? "Login to continue your journey with KAD Stays."
                : "Register to enjoy a comfortable stay."}
            </p>

            <form onSubmit={handleAuthSubmit}>
              {authMode === "register" && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={authForm.name}
                  onChange={(e) =>
                    setAuthForm({
                      ...authForm,
                      name: e.target.value,
                    })
                  }
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                value={authForm.email}
                onChange={(e) =>
                  setAuthForm({
                    ...authForm,
                    email: e.target.value,
                  })
                }
                required
              />

              <input
                type="password"
                placeholder="Password (minimum 6 characters)"
                value={authForm.password}
                onChange={(e) =>
                  setAuthForm({
                    ...authForm,
                    password: e.target.value,
                  })
                }
                minLength={6}
                required
              />

              {authMessage && (
                <p className="auth-message" role="alert">
                  {authMessage}
                </p>
              )}

              <button type="submit" disabled={authLoading}>
                {authLoading
                  ? "Please wait..."
                  : authMode === "login"
                  ? "Login"
                  : "Create Account"}
              </button>
            </form>

            <p className="auth-switch">
              {authMode === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => {
                  setAuthMode(
                    authMode === "login" ? "register" : "login"
                  );
                  setAuthMessage("");
                }}
              >
                {authMode === "login" ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}

      {/* HOTEL BOOKING POPUP */}
      {selectedHotel && (
        <div
          className="auth-overlay"
          onClick={() => setSelectedHotel(null)}
        >
          <div
            className="auth-box booking-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="auth-close"
              onClick={() => setSelectedHotel(null)}
            >
              ×
            </button>

            <h2>Book Your Stay</h2>

            <p>
              <strong>{selectedHotel.name}</strong>
              <br />
              {selectedHotel.location}
            </p>

            <div className="booking-modal-price">
              ₹{Number(selectedHotel.pricePerNight).toLocaleString("en-IN")}
              <small> / night</small>
            </div>

            {!bookingSuccess ? (
              <form onSubmit={handleBookingSubmit}>
                <label>Check-in date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={bookingForm.checkIn}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      checkIn: e.target.value,
                    })
                  }
                  required
                />

                <label>Check-out date</label>
                <input
                  type="date"
                  min={bookingForm.checkIn || new Date().toISOString().split("T")[0]}
                  value={bookingForm.checkOut}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      checkOut: e.target.value,
                    })
                  }
                  required
                />

                <label>Number of guests</label>
                <select
                  value={bookingForm.guests}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      guests: e.target.value,
                    })
                  }
                  required
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                </select>

                {bookingMessage && (
                  <p className="auth-message" role="alert">
                    {bookingMessage}
                  </p>
                )}

                <button type="submit" disabled={bookingLoading}>
                  {bookingLoading ? "Processing..." : "Confirm Booking"}
                </button>
              </form>
            ) : (
              <div className="booking-confirmation">
                <h3>Booking Successful!</h3>
                <p>{bookingMessage}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedHotel(null);
                    handleMyBookings();
                  }}
                >
                  View My Bookings
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MY BOOKINGS POPUP */}
      {myBookingsOpen && (
        <div
          className="auth-overlay"
          onClick={() => setMyBookingsOpen(false)}
        >
          <div
            className="auth-box my-bookings-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="auth-close"
              onClick={() => setMyBookingsOpen(false)}
            >
              ×
            </button>

            <h2>My Bookings</h2>
            <p>Your reservations with KAD Stays.</p>

            {myBookingsLoading && (
              <p className="hotel-status">Loading your bookings...</p>
            )}

            {myBookingsError && (
              <p className="auth-message">{myBookingsError}</p>
            )}

            {!myBookingsLoading &&
              !myBookingsError &&
              myBookings.length === 0 && (
                <p className="hotel-status">
                  You have not made any bookings yet.
                </p>
              )}

            {!myBookingsLoading &&
              !myBookingsError &&
              myBookings.length > 0 && (
                <div className="my-bookings-list">
                  {myBookings.map((item) => (
                    <div className="my-booking-card" key={item.id}>
                      <h3>{item.hotel?.name || "Hotel"}</h3>

                      <p>{item.hotel?.location}</p>

                      <p>
                        Check-in: {formatDate(item.checkIn)}
                      </p>

                      <p>
                        Check-out: {formatDate(item.checkOut)}
                      </p>

                      <p>Guests: {item.guests}</p>

                      <p>
                        Total Price: ₹
                        {Number(item.totalPrice).toLocaleString("en-IN")}
                      </p>

                      <span className="booking-status">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-brand">
          <Sparkles size={25} />
          THE KAD Stays
        </div>

        <p>Thoughtful stays. Timeless experiences.</p>

        <div className="footer-bottom">
          <span>© 2026 THE KAD Stays. All rights reserved.</span>
          <span>Made with hospitality in mind.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
