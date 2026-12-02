import { useState } from 'react';
import './App.css';

// शूज का डेटा (Products List)
const SHOES_DATA = [
  {
    id: 1,
    brand: 'NIKE',
    name: 'Air Zoom Pegasus Running Shoes',
    category: 'Running',
    price: 4299,
    mrp: 7999,
    rating: 4.5,
    reviews: 1842,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
  },
  {
    id: 2,
    brand: 'ADIDAS',
    name: 'Ultraboost Light Everyday Sneakers',
    category: 'Sneakers',
    price: 3799,
    mrp: 6599,
    rating: 4.4,
    reviews: 1290,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80',
  },
  {
    id: 3,
    brand: 'PUMA',
    name: 'Smashic Classic White Street Sneakers',
    category: 'Sneakers',
    price: 2199,
    mrp: 4499,
    rating: 4.3,
    reviews: 3410,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&q=80',
  },
  {
    id: 4,
    brand: 'WOODLAND',
    name: 'Genuine Leather Tan Derby Formal',
    category: 'Formal',
    price: 2899,
    mrp: 4995,
    rating: 4.2,
    reviews: 950,
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&q=80',
  },
  {
    id: 5,
    brand: 'ASICS',
    name: 'Gel-Kayano Marathon Sports Trainer',
    category: 'Sports',
    price: 5499,
    mrp: 9999,
    rating: 4.7,
    reviews: 780,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80',
  },
  {
    id: 6,
    brand: 'CAMPUS',
    name: 'Nitrofly Breathable Mesh Running Shoe',
    category: 'Running',
    price: 1299,
    mrp: 2499,
    rating: 4.1,
    reviews: 5120,
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&q=80',
  },
  {
    id: 7,
    brand: 'RED TAPE',
    name: 'Executive Oxford Black Office Shoes',
    category: 'Formal',
    price: 1799,
    mrp: 4599,
    rating: 4.3,
    reviews: 2140,
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&q=80',
  },
  {
    id: 8,
    brand: 'NEW BALANCE',
    name: '574 Retro Suede Lifestyle Sneakers',
    category: 'Sneakers',
    price: 4899,
    mrp: 8499,
    rating: 4.6,
    reviews: 1120,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&q=80',
  },
];

const CATEGORIES = ['All', 'Running', 'Sneakers', 'Formal', 'Sports'];
const SIZES = ['UK 7', 'UK 8', 'UK 9', 'UK 10'];

export default function App() {
  // React States (सर्च, फ़िल्टर, साइज़, विशलिस्ट और कार्ट संभालने के लिए)
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [selectedSizes, setSelectedSizes] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // जूते का साइज़ चुनने का फ़ंक्शन
  const handleSizeSelect = (shoeId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [shoeId]: size }));
  };

  // विशलिस्ट (दिल आइकन) टॉगल करने का फ़ंक्शन
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // कार्ट में आइटम जोड़ने का फ़ंक्शन
  const addToCart = (shoe) => {
    const size = selectedSizes[shoe.id] || 'UK 8';
    const cartKey = `${shoe.id}-${size}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...shoe, size, cartKey, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  // कार्ट में आइटम की संख्या बढ़ाने या घटाने का फ़ंक्शन
  const updateQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // ऑर्डर कन्फ़र्म करने का फ़ंक्शन
  const handleCheckout = () => {
    alert(`Order Placed Successfully! Total Paid: ₹${totalAmount.toLocaleString('en-IN')}`);
    setCart([]);
    setIsCartOpen(false);
  };

  // सर्च और कैटेगरी के हिसाब से फ़िल्टर और सॉर्ट लॉजिक
  const filteredShoes = SHOES_DATA.filter((shoe) => {
    const matchesCat =
      selectedCategory === 'All' || shoe.category === selectedCategory;
    const matchesSearch =
      shoe.name.toLowerCase().includes(search.toLowerCase()) ||
      shoe.brand.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'low-to-high') return a.price - b.price;
    if (sortBy === 'high-to-low') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      {/* Top Navbar */}
      <header className="navbar">
        <div className="brand" onClick={() => setSelectedCategory('All')}>
          <h1>ShoeKart</h1>
          <span>Explore Plus ✦</span>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for Nike, Adidas, Running Shoes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </div>

        <div className="nav-actions">
          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            🛒 Cart <span className="cart-badge">{totalItems}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">
        {/* Sale Banner */}
        <section className="hero-banner">
          <div>
            <h2>Big Footwear Fest — Up to 60% OFF</h2>
            <p>Top Brands • Free Delivery above ₹999 • 7-Day Easy Replacement</p>
          </div>
          <div className="hero-tag">USE CODE: SHOE20</div>
        </section>

        {/* Category Filter & Sort Bar */}
        <section className="controls-bar">
          <div className="categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="popular">Sort by: Popularity</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </section>

        {/* Product Grid */}
        <section className="product-grid">
          {filteredShoes.map((shoe) => {
            const discount = Math.round(((shoe.mrp - shoe.price) / shoe.mrp) * 100);
            const activeSize = selectedSizes[shoe.id] || 'UK 8';

            return (
              <div key={shoe.id} className="product-card">
                <button
                  className="wishlist-btn"
                  onClick={() => toggleWishlist(shoe.id)}
                  title="Wishlist"
                >
                  {wishlist.includes(shoe.id) ? '❤️' : '🤍'}
                </button>

                <img src={shoe.image} alt={shoe.name} className="product-img" />

                <div className="product-info">
                  <span className="brand-name">{shoe.brand}</span>
                  <h3 className="product-title">{shoe.name}</h3>

                  <div className="rating-row">
                    <span className="rating-badge">{shoe.rating} ★</span>
                    <span className="reviews-count">
                      ({shoe.reviews.toLocaleString('en-IN')})
                    </span>
                  </div>

                  <div className="price-row">
                    <span className="final-price">
                      ₹{shoe.price.toLocaleString('en-IN')}
                    </span>
                    <span className="mrp">₹{shoe.mrp.toLocaleString('en-IN')}</span>
                    <span className="discount">{discount}% off</span>
                  </div>

                  <div className="size-row">
                    <span className="size-label">Size:</span>
                    {SIZES.map((sz) => (
                      <button
                        key={sz}
                        className={`size-btn ${activeSize === sz ? 'selected' : ''}`}
                        onClick={() => handleSizeSelect(shoe.id, sz)}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>

                  <button className="add-btn" onClick={() => addToCart(shoe)}>
                    ADD TO CART
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {/* Sliding Cart Drawer */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3>My Cart ({totalItems})</h3>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>
                ✕
              </button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <p style={{ textAlign: 'center', marginTop: '40px', color: '#777' }}>
                  Your cart is empty. Add some shoes!
                </p>
              ) : (
                cart.map((item) => (
                  <div key={item.cartKey} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p>
                        Size: <strong>{item.size}</strong> | ₹
                        {item.price.toLocaleString('en-IN')}
                      </p>
                      <div className="qty-controls">
                        <button onClick={() => updateQty(item.cartKey, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.cartKey, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="total-row">
                  <span>Total Amount:</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  PLACE ORDER
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="footer">
        © 2026 ShoeKart Online Store • Built with React JS for OJT Project
      </footer>
    </div>
  );
}