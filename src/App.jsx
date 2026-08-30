import { useState } from "react";
import {
  Search,
  MapPin,
  Heart,
  MessageCircle,
  User,
  Plus,
  ChevronDown,
  ShieldCheck,
  Menu,
  X,
  Star,
  ArrowRight,
  Car,
  Smartphone,
  Home,
  Briefcase,
  Sofa,
  Shirt,
  Laptop,
  Wrench,
} from "lucide-react";
import "./App.css";

const categories = [
  { name: "Vehicles", icon: Car },
  { name: "Phones & Tablets", icon: Smartphone },
  { name: "Property", icon: Home },
  { name: "Jobs", icon: Briefcase },
  { name: "Furniture", icon: Sofa },
  { name: "Fashion", icon: Shirt },
  { name: "Electronics", icon: Laptop },
  { name: "Services", icon: Wrench },
];

const listings = [
  {
    id: 1,
    title: "Toyota Fielder 2018",
    price: "KSh 1,450,000",
    location: "Westlands, Nairobi",
    condition: "Foreign Used",
    category: "Vehicles",
    seller: "David Motors",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "iPhone 15 Pro 256GB",
    price: "KSh 92,000",
    location: "CBD, Nairobi",
    condition: "Like New",
    category: "Phones & Tablets",
    seller: "Tech World",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Modern 5-Seater Sofa",
    price: "KSh 38,000",
    location: "Kilimani, Nairobi",
    condition: "New",
    category: "Furniture",
    seller: "Home Comfort",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "MacBook Pro M2",
    price: "KSh 145,000",
    location: "Kileleshwa, Nairobi",
    condition: "Used - Excellent",
    category: "Electronics",
    seller: "Apple Hub",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Three Bedroom Apartment",
    price: "KSh 85,000 / month",
    location: "Kilimani, Nairobi",
    condition: "Available",
    category: "Property",
    seller: "Prime Properties",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Nike Air Max Sneakers",
    price: "KSh 12,500",
    location: "Lavington, Nairobi",
    condition: "New",
    category: "Fashion",
    seller: "Urban Wear",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      listing.title.toLowerCase().includes(search.toLowerCase()) ||
      listing.category.toLowerCase().includes(search.toLowerCase()) ||
      listing.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || listing.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-mark">M</span>
            <span>Market<span>Hub</span></span>
          </div>

          <div className={`nav-links ${mobileMenu ? "mobile-open" : ""}`}>
            <button onClick={() => setSelectedCategory("All")}>Home</button>
            <button>Browse</button>
            <button>How It Works</button>
            <button>Safety</button>
          </div>

          <div className="nav-actions">
            <button className="login-button">
              <User size={18} />
              Sign In
            </button>

            <button
              className="post-button"
              onClick={() => setShowPostModal(true)}
            >
              <Plus size={18} />
              Post an Ad
            </button>

            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-badge">
              <ShieldCheck size={16} />
              A smarter way to buy and sell
            </div>

            <h1>
              Find it. <span>Sell it.</span> Move it.
            </h1>

            <p>
              Discover great deals from trusted sellers around Kenya.
            </p>

            <div className="search-box">
              <div className="search-input">
                <Search size={21} />
                <input
                  type="text"
                  placeholder="Search for cars, phones, furniture..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="location-input">
                <MapPin size={20} />
                <span>Nairobi</span>
                <ChevronDown size={16} />
              </div>

              <button className="search-button">
                Search
              </button>
            </div>

            <div className="popular-searches">
              <span>Popular:</span>
              <button onClick={() => setSearch("Toyota")}>Toyota</button>
              <button onClick={() => setSearch("iPhone")}>iPhone</button>
              <button onClick={() => setSearch("Apartment")}>
                Apartments
              </button>
              <button onClick={() => setSearch("Sofa")}>Sofas</button>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="eyebrow">EXPLORE</span>
            <h2>Browse by category</h2>
          </div>

          <button
            className="view-all"
            onClick={() => setSelectedCategory("All")}
          >
            View all <ArrowRight size={17} />
          </button>
        </div>

        <div className="categories-grid">
          <button
            className={`category-card ${
              selectedCategory === "All" ? "active" : ""
            }`}
            onClick={() => setSelectedCategory("All")}
          >
            <div className="category-icon">
              <Search size={25} />
            </div>
            <span>All</span>
          </button>

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                className={`category-card ${
                  selectedCategory === category.name ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category.name)}
              >
                <div className="category-icon">
                  <Icon size={25} />
                </div>
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* LISTINGS */}
      <section className="section listings-section">
        <div className="section-header">
          <div>
            <span className="eyebrow">DISCOVER</span>
            <h2>
              {selectedCategory === "All"
                ? "Featured listings"
                : selectedCategory}
            </h2>
          </div>

          <span className="listing-count">
            {filteredListings.length} listings
          </span>
        </div>

        {filteredListings.length > 0 ? (
          <div className="listings-grid">
            {filteredListings.map((listing) => (
              <article className="listing-card" key={listing.id}>
                <div
                  className="listing-image"
                  onClick={() => setSelectedListing(listing)}
                >
                  <img src={listing.image} alt={listing.title} />

                  <button
                    className={`favorite-button ${
                      favorites.includes(listing.id) ? "favorited" : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(listing.id);
                    }}
                  >
                    <Heart
                      size={19}
                      fill={
                        favorites.includes(listing.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <span className="condition-badge">
                    {listing.condition}
                  </span>
                </div>

                <div
                  className="listing-body"
                  onClick={() => setSelectedListing(listing)}
                >
                  <div className="listing-category">
                    {listing.category}
                  </div>

                  <h3>{listing.title}</h3>

                  <div className="listing-price">{listing.price}</div>

                  <div className="listing-location">
                    <MapPin size={15} />
                    {listing.location}
                  </div>

                  <div className="listing-footer">
                    <div className="seller">
                      <div className="seller-avatar">
                        {listing.seller.charAt(0)}
                      </div>

                      <div>
                        <strong>{listing.seller}</strong>
                        <small>
                          <Star size={12} fill="currentColor" />
                          {listing.rating}
                        </small>
                      </div>
                    </div>

                    <button
                      className="message-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        alert("Messaging will be available in the full version.");
                      }}
                    >
                      <MessageCircle size={17} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={45} />
            <h3>No listings found</h3>
            <p>Try another search or category.</p>
            <button onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}>
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* WHY MARKET HUB */}
      <section className="why-section">
        <div className="why-content">
          <div className="why-text">
            <span className="eyebrow">WHY MARKETHUB?</span>
            <h2>A better marketplace experience.</h2>
            <p>
              MarketHub is designed to make buying and selling online
              simpler, safer and more convenient.
            </p>

            <div className="benefits">
              <div>
                <ShieldCheck size={23} />
                <div>
                  <strong>Safer marketplace</strong>
                  <p>Trust-focused features help buyers shop confidently.</p>
                </div>
              </div>

              <div>
                <Search size={23} />
                <div>
                  <strong>Smarter discovery</strong>
                  <p>Find what you need quickly with powerful search.</p>
                </div>
              </div>

              <div>
                <MessageCircle size={23} />
                <div>
                  <strong>Easy communication</strong>
                  <p>Connect directly with sellers and buyers.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="ai-card">
            <div className="ai-icon">✦</div>
            <span>COMING SOON</span>
            <h3>AI-powered listings</h3>
            <p>
              Create better listings with intelligent descriptions,
              category suggestions and smarter search.
            </p>
            <button onClick={() => alert("AI features will be added in the next version.")}>
              Learn more <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div>
          <span className="eyebrow">SELL WITH CONFIDENCE</span>
          <h2>Have something to sell?</h2>
          <p>Reach thousands of potential buyers across Kenya.</p>
        </div>

        <button
          className="cta-button"
          onClick={() => setShowPostModal(true)}
        >
          <Plus size={19} />
          Post an Ad
        </button>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-mark">M</span>
              <span>Market<span>Hub</span></span>
            </div>
            <p>
              A smarter way to buy and sell online.
            </p>
          </div>

          <div className="footer-column">
            <h4>Marketplace</h4>
            <button>Browse Listings</button>
            <button>Post an Ad</button>
            <button>Categories</button>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <button>About Us</button>
            <button>How It Works</button>
            <button>Contact</button>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <button>Safety Centre</button>
            <button>Help Centre</button>
            <button>Report an Issue</button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 MarketHub. Demo marketplace.</span>
          <span>Built with React</span>
        </div>
      </footer>

      {/* LISTING MODAL */}
      {selectedListing && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedListing(null)}
        >
          <div
            className="listing-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedListing(null)}
            >
              <X />
            </button>

            <img
              src={selectedListing.image}
              alt={selectedListing.title}
            />

            <div className="modal-content">
              <span className="listing-category">
                {selectedListing.category}
              </span>

              <h2>{selectedListing.title}</h2>

              <div className="modal-price">
                {selectedListing.price}
              </div>

              <p>
                This is a demonstration listing for the MarketHub
                marketplace prototype. The production version will
                include complete seller information, messaging,
                favorites and additional listing details.
              </p>

              <div className="modal-location">
                <MapPin size={18} />
                {selectedListing.location}
              </div>

              <button
                className="modal-primary-button"
                onClick={() =>
                  alert("Messaging will be available in the full version.")
                }
              >
                <MessageCircle size={18} />
                Contact Seller
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POST MODAL */}
      {showPostModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowPostModal(false)}
        >
          <div
            className="post-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowPostModal(false)}
            >
              <X />
            </button>

            <div className="modal-content">
              <div className="ai-icon">+</div>
              <h2>Post an Ad</h2>

              <p>
                The listing creation system is part of the next
                development phase of this marketplace prototype.
              </p>

              <div className="demo-form">
                <input placeholder="What are you selling?" />
                <input placeholder="Price in KSh" />
                <input placeholder="Location" />
                <textarea placeholder="Describe your item..." />

                <button
                  className="modal-primary-button"
                  onClick={() => {
                    setShowPostModal(false);
                    alert("Listing creation will be connected to the database in the full version.");
                  }}
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;