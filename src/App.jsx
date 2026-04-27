import { useEffect, useMemo, useState } from "react";

const PRODUCTS = [
  {
    id: 1,
    name: "Ivory Cloud Stiletto",
    brand: "Zara",
    price: 2499,
    originalPrice: 3299,
    category: "white",
    rating: 4.8,
    reviews: 142,
    tryReplace: true,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=900&h=1200&fit=crop",
    ],
    store: "Zara - Phoenix Mall",
    eta: "35 min",
    desc: "The perfect event heel. Crafted in vegan leather with a tapered toe and 4-inch stiletto. Pairs effortlessly with everything.",
  },
  {
    id: 2,
    name: "Noir Block Mule",
    brand: "Steve Madden",
    price: 1899,
    originalPrice: 2599,
    category: "black",
    rating: 4.6,
    reviews: 89,
    tryReplace: true,
    sizes: [5, 6, 6.5, 7, 8],
    images: [
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1200&fit=crop",
    ],
    store: "Steve Madden - Sector 17",
    eta: "28 min",
    desc: "A chunky block heel with sleek mule silhouette. Comfort meets power dressing.",
  },
  {
    id: 3,
    name: "Barely There Strap",
    brand: "Aldo",
    price: 2199,
    originalPrice: 2799,
    category: "nude",
    rating: 4.9,
    reviews: 203,
    tryReplace: false,
    sizes: [5.5, 6, 6.5, 7, 7.5],
    images: [
      "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1200&fit=crop",
    ],
    store: "Aldo - Elante Mall",
    eta: "42 min",
    desc: "The leg-lengthening nude heel you'll reach for again and again. Minimalist ankle strap, kitten heel.",
  },
  {
    id: 4,
    name: "Disco Dome Platform",
    brand: "Public Desire",
    price: 2999,
    originalPrice: 3999,
    category: "party",
    rating: 4.7,
    reviews: 177,
    tryReplace: true,
    sizes: [5, 6, 7, 7.5, 8],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=900&h=1200&fit=crop",
    ],
    store: "Public Desire - GT Road",
    eta: "50 min",
    desc: "Statement platform with mirror-finish detailing. Born for the dancefloor.",
  },
  {
    id: 5,
    name: "Pearl Bow Kitten",
    brand: "Charles & Keith",
    price: 1799,
    originalPrice: 2299,
    category: "white",
    rating: 4.5,
    reviews: 64,
    tryReplace: true,
    sizes: [5, 5.5, 6, 6.5, 7],
    images: [
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=900&h=1200&fit=crop",
    ],
    store: "C&K - Ludhiana Central",
    eta: "22 min",
    desc: "Delicate pearl embellishments and a dainty bow. The ultimate feminine kitten heel.",
  },
  {
    id: 6,
    name: "Vanta Strappy Heel",
    brand: "Zara",
    price: 2699,
    originalPrice: 3499,
    category: "black",
    rating: 4.8,
    reviews: 118,
    tryReplace: false,
    sizes: [6, 6.5, 7, 7.5, 8],
    images: [
      "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=900&h=1200&fit=crop",
    ],
    store: "Zara - Phoenix Mall",
    eta: "35 min",
    desc: "Multi-strap architectural heel. Sleek, modern, and completely captivating.",
  },
  {
    id: 7,
    name: "Caramel Suede Block",
    brand: "Mango",
    price: 2299,
    originalPrice: 2899,
    category: "nude",
    rating: 4.4,
    reviews: 91,
    tryReplace: true,
    sizes: [5.5, 6, 6.5, 7, 8],
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1200&fit=crop",
    ],
    store: "Mango - Elante Mall",
    eta: "38 min",
    desc: "Warm caramel suede with a stable block heel. Office-to-evening perfection.",
  },
  {
    id: 8,
    name: "Glitter Ankle Boot",
    brand: "Public Desire",
    price: 3499,
    originalPrice: 4499,
    category: "party",
    rating: 4.9,
    reviews: 256,
    tryReplace: true,
    sizes: [5, 5.5, 6, 7, 7.5, 8],
    images: [
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=900&h=1200&fit=crop",
    ],
    store: "Public Desire - GT Road",
    eta: "50 min",
    desc: "Head-to-toe glitter micro-boot. The life of every party since forever.",
  },
];

const CATEGORIES = [
  { id: "all", label: "All", emoji: "✦" },
  { id: "white", label: "White Heels", emoji: "🤍" },
  { id: "black", label: "Black Heels", emoji: "🖤" },
  { id: "nude", label: "Nude Heels", emoji: "🎀" },
  { id: "party", label: "Party Heels", emoji: "✨" },
];

const BRAND_OPTIONS = ["Lunelle", "Heelzy", "Veloura", "Glossie", "Lacey"];

const cn = (...classes) => classes.filter(Boolean).join(" ");

const rupees = (value) => `₹${value.toLocaleString()}`;

const discount = (product) =>
  Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-[#FDF6F3] text-[#2B2B2B]">
      <div className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top_left,_rgba(255,173,198,0.35),_transparent_42%),radial-gradient(circle_at_top_right,_rgba(227,197,187,0.65),_transparent_36%),linear-gradient(180deg,_#fff8f6,_#FDF6F3)]" />
        <div className="relative mx-auto max-w-[1280px] px-6 py-6">{children}</div>
      </div>
    </div>
  );
}

function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFADC6] text-lg text-[#764248] shadow-[0_12px_30px_rgba(255,173,198,0.28)]">
        ✦
      </div>
      <div>
        <div className={cn("font-semibold tracking-tight text-[#2B2B2B]", compact ? "text-lg" : "text-xl")}>
          Lunelle
        </div>
        <div className="text-xs font-medium uppercase tracking-[0.28em] text-[#764248]/70">
          find your perfect fit
        </div>
      </div>
    </div>
  );
}

function Header({ cartCount, onStore, onCart }) {
  return (
    <header className="sticky top-0 z-20 mb-8 rounded-[28px] border border-[#E3C5BB] bg-white/85 px-5 py-4 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <Logo />
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onStore}
            className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2 text-sm font-medium text-[#764248] transition hover:-translate-y-0.5 hover:bg-white"
          >
            Store panel
          </button>
          <button
            type="button"
            onClick={onCart}
            className="relative rounded-full border border-[#E3C5BB] bg-white p-3 text-[#764248] transition hover:-translate-y-0.5 hover:shadow-sm"
          >
            🛍️
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFADC6] px-1 text-[10px] font-semibold text-[#764248]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function ProductCard({ product, wished, onOpen, onToggleWish, onQuickAdd }) {
  return (
    <article className="group overflow-hidden rounded-[24px] border border-[#E3C5BB] bg-white shadow-[0_10px_30px_rgba(118,66,72,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(118,66,72,0.12)]">
      <button type="button" onClick={onOpen} className="block w-full text-left">
        <div className="relative overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#764248]">
            {discount(product)}% off
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onToggleWish();
            }}
            className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-sm transition hover:scale-105"
          >
            {wished ? "💖" : "🤍"}
          </button>
        </div>
      </button>

      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#764248]/70">
            {product.brand}
          </p>
          <button type="button" onClick={onOpen} className="text-left text-base font-semibold leading-6 text-[#2B2B2B]">
            {product.name}
          </button>
          <p className="text-sm text-[#6B6B6B]">
            ⭐ {product.rating} · {product.reviews} reviews
          </p>
        </div>

        <div className="flex items-end gap-2">
          <span className="text-lg font-semibold text-[#764248]">{rupees(product.price)}</span>
          <span className="text-sm text-[#6B6B6B] line-through">{rupees(product.originalPrice)}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.sizes.slice(0, 5).map((size) => (
            <span key={size} className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-3 py-1 text-xs text-[#764248]">
              {size}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onQuickAdd}
          className="w-full rounded-full bg-[#FFADC6] px-4 py-3 text-sm font-semibold text-[#764248] transition duration-200 hover:bg-[#DDA3B2] hover:text-white active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#2B2B2B]">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-[#6B6B6B]">{subtitle}</p>}
      </div>
      {action && (
        <button type="button" className="text-sm font-medium text-[#764248] transition hover:text-[#2B2B2B]">
          {action}
        </button>
      )}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [authStep, setAuthStep] = useState("phone");
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeTab, setActiveTab] = useState("home");
  const [activeCat, setActiveCat] = useState("all");
  const [showExchange, setShowExchange] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [phone, setPhone] = useState("");
  const [storeOrders, setStoreOrders] = useState([
    { id: "#SZ1042", product: "Ivory Cloud Stiletto", size: "6", status: "new", customer: "Priya S." },
    { id: "#SZ1041", product: "Noir Block Mule", size: "7", status: "accepted", customer: "Meera K." },
    { id: "#SZ1040", product: "Disco Dome Platform", size: "5.5", status: "packed", customer: "Anjali R." },
  ]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setScreen("auth"), 1400);
    return () => window.clearTimeout(timeout);
  }, []);

  const filteredProducts = useMemo(
    () => (activeCat === "all" ? PRODUCTS : PRODUCTS.filter((product) => product.category === activeCat)),
    [activeCat],
  );

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = cart.length > 0 ? 99 : 0;
  const savings = cart.reduce((sum, item) => sum + (item.originalPrice - item.price), 0);

  const addToCart = (product, size = product.sizes[0]) => {
    setCart((prev) => [...prev, { ...product, selectedSize: size, cartId: Date.now() + Math.random() }]);
    setScreen("main");
    setActiveTab("cart");
    setSelectedProduct(null);
    setSelectedSize(null);
  };

  const toggleWish = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]));
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.cartId !== id));
  };

  if (screen === "splash") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,#fff8f6_0%,#ffe6ed_50%,#FDF6F3_100%)] px-6">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[28px] bg-white shadow-[0_20px_50px_rgba(255,173,198,0.35)]">
            <span className="text-3xl text-[#764248]">✦</span>
          </div>
          <h1 className="text-5xl font-semibold tracking-tight text-[#2B2B2B]">Lunelle</h1>
          <p className="mt-3 text-sm uppercase tracking-[0.35em] text-[#764248]/70">heels in a hurry</p>
          <div className="mx-auto mt-8 h-2 w-48 overflow-hidden rounded-full bg-white/70">
            <div className="h-full w-full origin-left animate-pulse rounded-full bg-[#FFADC6]" />
          </div>
        </div>
      </div>
    );
  }

  if (screen === "auth") {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#fff7f4_0%,#ffe1ea_48%,#FDF6F3_100%)] px-6 py-8">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1280px] gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative hidden overflow-hidden rounded-[32px] border border-[#E3C5BB] bg-[radial-gradient(circle_at_top_left,_rgba(255,173,198,0.33),_transparent_28%),linear-gradient(145deg,_#fff9f8,_#ffe9ef)] p-10 lg:flex lg:flex-col lg:justify-between">
            <div className="absolute -left-10 top-20 h-48 w-48 rounded-full bg-[#FFADC6]/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#E3C5BB]/30 blur-3xl" />
            <Logo />
            <div className="relative max-w-xl space-y-6">
              <span className="inline-flex rounded-full border border-[#E3C5BB] bg-white/70 px-4 py-2 text-sm font-medium text-[#764248]">
                same-day glam delivery
              </span>
              <div className="space-y-4">
                <h2 className="text-5xl font-semibold leading-[1.05] tracking-tight text-[#2B2B2B]">
                  The soft-girl shoe edit that shows up before your plans do.
                </h2>
                <p className="max-w-lg text-lg leading-8 text-[#6B6B6B]">
                  Shop last-minute heels, save your favorites, and swap sizes without the stress. It is fast, flirty, and made for event-night panic.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                ["30-60 min", "city delivery"],
                ["8 styles", "ready now"],
                ["Easy swap", "size support"],
              ].map(([big, small]) => (
                <div key={big} className="rounded-[24px] border border-[#E3C5BB] bg-white/70 p-5">
                  <div className="text-2xl font-semibold text-[#764248]">{big}</div>
                  <div className="mt-1 text-sm text-[#6B6B6B]">{small}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full max-w-xl rounded-[32px] border border-[#E3C5BB] bg-white/85 p-8 shadow-[0_30px_70px_rgba(118,66,72,0.10)] backdrop-blur-xl sm:p-10">
              <div className="mb-8 lg:hidden">
                <Logo />
              </div>

              {authStep === "phone" ? (
                <>
                  <div className="mb-8 space-y-3">
                    <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#764248]/70">welcome back</p>
                    <h1 className="text-4xl font-semibold tracking-tight text-[#2B2B2B]">find your perfect fit 💖</h1>
                    <p className="max-w-md text-base leading-7 text-[#6B6B6B]">
                      Enter your mobile number to continue to your saved wishlist, size picks, and fast checkout.
                    </p>
                  </div>

                  <label className="mb-3 block text-sm font-medium text-[#764248]">Mobile number</label>
                  <div className="mb-6 flex items-center gap-3 rounded-[24px] border border-[#E3C5BB] bg-[#fff8f6] p-3">
                    <div className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#764248] shadow-sm">
                      +91
                    </div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="Enter mobile number"
                      maxLength={10}
                      value={phone}
                      onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="w-full bg-transparent text-lg text-[#2B2B2B] outline-none placeholder:text-[#6B6B6B]/70"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setAuthStep("otp")}
                    className="w-full rounded-full bg-[#FFADC6] px-5 py-4 text-base font-semibold text-[#764248] transition duration-200 hover:-translate-y-0.5 hover:bg-[#DDA3B2] hover:text-white active:scale-[0.99]"
                  >
                    Get OTP
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setScreen("main");
                      setActiveTab("home");
                    }}
                    className="mt-3 w-full rounded-full border border-[#E3C5BB] bg-white px-5 py-4 text-base font-medium text-[#764248] transition hover:bg-[#fff8f6]"
                  >
                    Continue as guest
                  </button>
                </>
              ) : (
                <>
                  <div className="mb-8 space-y-3">
                    <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#764248]/70">verify otp</p>
                    <h1 className="text-4xl font-semibold tracking-tight text-[#2B2B2B]">Almost there</h1>
                    <p className="max-w-md text-base leading-7 text-[#6B6B6B]">We sent a code to +91 {phone || "9876543210"}.</p>
                  </div>

                  <div className="mb-8 grid grid-cols-4 gap-3">
                    {[0, 1, 2, 3].map((item) => (
                      <input
                        key={item}
                        type="tel"
                        inputMode="numeric"
                        maxLength={1}
                        className="h-16 rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] text-center text-2xl font-semibold text-[#764248] outline-none transition focus:border-[#FFADC6] focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,173,198,0.18)]"
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setScreen("main");
                      setActiveTab("home");
                    }}
                    className="w-full rounded-full bg-[#FFADC6] px-5 py-4 text-base font-semibold text-[#764248] transition duration-200 hover:-translate-y-0.5 hover:bg-[#DDA3B2] hover:text-white"
                  >
                    Verify & Enter
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthStep("phone")}
                    className="mt-3 w-full rounded-full border border-[#E3C5BB] bg-white px-5 py-4 text-base font-medium text-[#764248] transition hover:bg-[#fff8f6]"
                  >
                    Change number
                  </button>
                </>
              )}

              <div className="mt-8 rounded-[24px] border border-[#E3C5BB] bg-[#fff8f6] p-5">
                <p className="text-sm font-medium text-[#764248]">Brand name ideas</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BRAND_OPTIONS.map((name) => (
                    <span key={name} className="rounded-full bg-white px-3 py-2 text-sm text-[#6B6B6B] shadow-sm">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === "product" && selectedProduct) {
    const wished = wishlist.includes(selectedProduct.id);

    return (
      <Shell>
        <div className="space-y-8">
          <div className="flex items-center justify-between gap-4 rounded-[28px] border border-[#E3C5BB] bg-white/90 px-5 py-4">
            <button
              type="button"
              onClick={() => {
                setScreen("main");
                setSelectedProduct(null);
                setSelectedSize(null);
              }}
              className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2 text-sm font-medium text-[#764248] transition hover:bg-white"
            >
              ← Back
            </button>
            <Logo compact />
            <button
              type="button"
              onClick={() => toggleWish(selectedProduct.id)}
              className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2 text-sm font-medium text-[#764248] transition hover:bg-white"
            >
              {wished ? "Saved 💖" : "Save"}
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-[32px] border border-[#E3C5BB] bg-white shadow-[0_12px_40px_rgba(118,66,72,0.08)]">
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {selectedProduct.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${selectedProduct.name} ${index + 1}`}
                    className="aspect-[4/5] w-full rounded-[24px] border border-[#E3C5BB] object-cover"
                  />
                ))}
              </div>
            </div>

            <div className="space-y-6 rounded-[32px] border border-[#E3C5BB] bg-white p-6 shadow-[0_12px_40px_rgba(118,66,72,0.08)] sm:p-8">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#764248]/70">{selectedProduct.brand}</p>
                <h1 className="text-4xl font-semibold tracking-tight text-[#2B2B2B]">{selectedProduct.name}</h1>
                <p className="max-w-xl text-base leading-8 text-[#6B6B6B]">{selectedProduct.desc}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-semibold text-[#764248]">{rupees(selectedProduct.price)}</span>
                <span className="text-lg text-[#6B6B6B] line-through">{rupees(selectedProduct.originalPrice)}</span>
                <span className="rounded-full bg-[#fff0f4] px-4 py-2 text-sm font-semibold text-[#764248]">
                  Save {discount(selectedProduct)}%
                </span>
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-[#6B6B6B]">
                <span className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2">⭐ {selectedProduct.rating} ({selectedProduct.reviews})</span>
                <span className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2">⚡ {selectedProduct.eta}</span>
                {selectedProduct.tryReplace && (
                  <span className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2">🔄 Try & Replace</span>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-[#764248]/70">Select size</h2>
                  <button type="button" className="text-sm font-medium text-[#764248] transition hover:text-[#2B2B2B]">
                    Size guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {selectedProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "min-w-[68px] rounded-full border px-5 py-3 text-sm font-semibold transition duration-200",
                        selectedSize === size
                          ? "border-[#FFADC6] bg-[#FFADC6] text-[#764248] shadow-[0_10px_24px_rgba(255,173,198,0.28)]"
                          : "border-[#E3C5BB] bg-[#fff8f6] text-[#764248] hover:-translate-y-0.5 hover:border-[#FFADC6] hover:bg-white",
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] border border-[#E3C5BB] bg-[#fff8f6] p-5">
                <p className="text-sm font-medium text-[#764248]">{selectedProduct.store}</p>
                <p className="mt-1 text-sm text-[#6B6B6B]">Fast delivery available in {selectedProduct.eta}</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowExchange(true)}
                  className="rounded-full border border-[#E3C5BB] bg-white px-5 py-4 text-sm font-semibold text-[#764248] transition hover:bg-[#fff8f6]"
                >
                  Request exchange
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!selectedSize) {
                      window.alert("Please select a size first.");
                      return;
                    }
                    addToCart(selectedProduct, selectedSize);
                  }}
                  className="flex-1 rounded-full bg-[#FFADC6] px-5 py-4 text-sm font-semibold text-[#764248] transition duration-200 hover:-translate-y-0.5 hover:bg-[#DDA3B2] hover:text-white"
                >
                  Add to Cart · {rupees(selectedProduct.price)}
                </button>
              </div>
            </div>
          </div>
        </div>

        {showExchange && (
          <div className="fixed inset-0 z-40 flex items-end justify-center bg-[#2B2B2B]/40 p-4 backdrop-blur-sm sm:items-center">
            <div className="w-full max-w-xl rounded-[32px] border border-[#E3C5BB] bg-white p-6 shadow-[0_20px_60px_rgba(118,66,72,0.18)]">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-[#2B2B2B]">Size exchange</h2>
                  <p className="mt-2 text-sm leading-6 text-[#6B6B6B]">Ordered the wrong fit? Drop your details and we’ll help swap it.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowExchange(false)}
                  className="rounded-full border border-[#E3C5BB] px-3 py-2 text-sm text-[#764248]"
                >
                  ✕
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none placeholder:text-[#6B6B6B]/70" placeholder="Order ID" />
                <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none placeholder:text-[#6B6B6B]/70" placeholder="Current size" />
                <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none placeholder:text-[#6B6B6B]/70" placeholder="Wanted size" />
                <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none placeholder:text-[#6B6B6B]/70" placeholder="Reason" />
              </div>

              <button
                type="button"
                onClick={() => setShowExchange(false)}
                className="mt-5 w-full rounded-full bg-[#FFADC6] px-5 py-4 text-sm font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white"
              >
                Submit request
              </button>
            </div>
          </div>
        )}
      </Shell>
    );
  }

  if (screen === "checkout") {
    return (
      <Shell>
        <div className="space-y-8">
          <div className="flex items-center justify-between rounded-[28px] border border-[#E3C5BB] bg-white/90 px-5 py-4">
            <button type="button" onClick={() => setScreen("main")} className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2 text-sm font-medium text-[#764248]">
              ← Back
            </button>
            <h1 className="text-xl font-semibold tracking-tight text-[#2B2B2B]">Checkout</h1>
            <div className="w-16" />
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
            <div className="space-y-6">
              <div className="rounded-[32px] border border-[#E3C5BB] bg-white p-6 shadow-[0_10px_30px_rgba(118,66,72,0.08)]">
                <SectionHeading title="Delivery Details" subtitle="Where should your order land?" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none" placeholder="Full name" />
                  <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none" placeholder="Phone" />
                  <input className="sm:col-span-2 rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none" placeholder="Street / Flat" />
                  <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none" placeholder="Locality" />
                  <input className="rounded-[20px] border border-[#E3C5BB] bg-[#fff8f6] px-4 py-4 outline-none" placeholder="PIN code" />
                </div>
              </div>

              <div className="rounded-[32px] border border-[#E3C5BB] bg-white p-6 shadow-[0_10px_30px_rgba(118,66,72,0.08)]">
                <SectionHeading title="Payment" subtitle="Keep it easy and quick." />
                <div className="space-y-3">
                  {[
                    ["Cash on Delivery", "Pay when your heels arrive", true],
                    ["UPI / Cards", "Coming soon", false],
                  ].map(([title, subtitle, active]) => (
                    <button
                      key={title}
                      type="button"
                      className={cn(
                        "flex w-full items-center gap-4 rounded-[24px] border px-5 py-4 text-left transition",
                        active ? "border-[#FFADC6] bg-[#fff0f4]" : "border-[#E3C5BB] bg-[#fff8f6] opacity-70",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-full border",
                          active ? "border-[#FFADC6] bg-[#FFADC6] text-white" : "border-[#E3C5BB] bg-white",
                        )}
                      >
                        {active ? "•" : ""}
                      </span>
                      <span>
                        <span className="block font-semibold text-[#2B2B2B]">{title}</span>
                        <span className="block text-sm text-[#6B6B6B]">{subtitle}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="rounded-[32px] border border-[#E3C5BB] bg-white p-6 shadow-[0_10px_30px_rgba(118,66,72,0.08)]">
              <SectionHeading title="Order Summary" subtitle={`${cart.length} item${cart.length === 1 ? "" : "s"} in your bag`} />
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.cartId} className="flex gap-4 rounded-[24px] bg-[#fff8f6] p-3">
                    <img src={item.images[0]} alt={item.name} className="h-24 w-20 rounded-[18px] object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-[#2B2B2B]">{item.name}</p>
                      <p className="mt-1 text-sm text-[#6B6B6B]">
                        {item.brand} · Size {item.selectedSize}
                      </p>
                      <p className="mt-3 font-semibold text-[#764248]">{rupees(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 rounded-[24px] border border-[#E3C5BB] bg-[#fff8f6] p-5 text-sm text-[#6B6B6B]">
                <div className="flex justify-between"><span>Subtotal</span><span>{rupees(cartTotal)}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>{rupees(deliveryFee)}</span></div>
                <div className="flex justify-between"><span>Savings</span><span className="text-[#764248]">-{rupees(savings)}</span></div>
                <div className="border-t border-[#E3C5BB] pt-3 text-base font-semibold text-[#2B2B2B]">
                  <div className="flex justify-between"><span>Total</span><span>{rupees(cartTotal + deliveryFee)}</span></div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCart([]);
                  setScreen("confirmation");
                }}
                className="mt-6 w-full rounded-full bg-[#FFADC6] px-5 py-4 text-base font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white"
              >
                Place Order
              </button>
            </aside>
          </div>
        </div>
      </Shell>
    );
  }

  if (screen === "confirmation") {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl rounded-[36px] border border-[#E3C5BB] bg-white p-8 text-center shadow-[0_12px_40px_rgba(118,66,72,0.08)] sm:p-12">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#fff0f4] text-4xl text-[#764248] shadow-[0_12px_30px_rgba(255,173,198,0.28)]">
            ✓
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#2B2B2B]">Order confirmed</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-[#6B6B6B]">
            Your pair is getting packed now. We’ll update you once the delivery partner is on the way.
          </p>

          <div className="mt-8 rounded-[28px] bg-[linear-gradient(135deg,#fff0f4,_#fff8f6)] p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-[#764248]/70">estimated arrival</p>
            <p className="mt-3 text-6xl font-semibold tracking-tight text-[#764248]">35 min</p>
            <p className="mt-2 text-sm text-[#6B6B6B]">Rapido partner is being assigned</p>
          </div>

          <div className="mt-8 space-y-4 rounded-[28px] border border-[#E3C5BB] bg-[#fff8f6] p-6 text-left">
            {[
              ["Order Confirmed", "Just now"],
              ["Store Accepted", "Packing your order"],
              ["Picked Up", "Awaiting"],
              ["Out for Delivery", "Awaiting"],
            ].map(([title, subtitle], index) => (
              <div key={title} className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                    index < 2 ? "bg-[#FFADC6] text-[#764248]" : "bg-white text-[#6B6B6B] border border-[#E3C5BB]",
                  )}
                >
                  {index < 2 ? "✓" : index + 1}
                </div>
                <div>
                  <p className="font-semibold text-[#2B2B2B]">{title}</p>
                  <p className="text-sm text-[#6B6B6B]">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setScreen("main");
              setActiveTab("home");
            }}
            className="mt-8 rounded-full bg-[#FFADC6] px-6 py-4 text-base font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white"
          >
            Back to shopping
          </button>
        </div>
      </Shell>
    );
  }

  if (screen === "store") {
    return (
      <Shell>
        <div className="space-y-8">
          <div className="flex items-center justify-between rounded-[28px] border border-[#E3C5BB] bg-white/90 px-5 py-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#2B2B2B]">Store Panel</h1>
              <p className="mt-1 text-sm text-[#6B6B6B]">Lunelle Partner Store · Zara Phoenix Mall</p>
            </div>
            <button type="button" onClick={() => setScreen("main")} className="rounded-full border border-[#E3C5BB] bg-[#fff8f6] px-4 py-2 text-sm font-medium text-[#764248]">
              Back to app
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["new", "New"],
              ["accepted", "Accepted"],
              ["packed", "Packed"],
            ].map(([key, label]) => (
              <div key={key} className="rounded-[28px] border border-[#E3C5BB] bg-white p-6 shadow-[0_10px_30px_rgba(118,66,72,0.08)]">
                <p className="text-sm uppercase tracking-[0.24em] text-[#764248]/70">{label}</p>
                <p className="mt-3 text-4xl font-semibold text-[#764248]">
                  {storeOrders.filter((order) => order.status === key).length}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-6">
            {storeOrders.map((order) => (
              <div key={order.id} className="rounded-[28px] border border-[#E3C5BB] bg-white p-6 shadow-[0_10px_30px_rgba(118,66,72,0.08)]">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#764248]/70">{order.id}</p>
                    <h2 className="mt-2 text-xl font-semibold text-[#2B2B2B]">{order.product}</h2>
                    <p className="mt-1 text-sm text-[#6B6B6B]">
                      {order.customer} · Size {order.size}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#fff0f4] px-4 py-2 text-sm font-semibold capitalize text-[#764248]">
                    {order.status}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {order.status === "new" && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setStoreOrders((prev) =>
                            prev.map((item) => (item.id === order.id ? { ...item, status: "accepted" } : item)),
                          )
                        }
                        className="rounded-full bg-[#FFADC6] px-5 py-3 text-sm font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => setStoreOrders((prev) => prev.filter((item) => item.id !== order.id))}
                        className="rounded-full border border-[#E3C5BB] bg-white px-5 py-3 text-sm font-semibold text-[#764248] transition hover:bg-[#fff8f6]"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {order.status === "accepted" && (
                    <button
                      type="button"
                      onClick={() =>
                        setStoreOrders((prev) =>
                          prev.map((item) => (item.id === order.id ? { ...item, status: "packed" } : item)),
                        )
                      }
                      className="rounded-full bg-[#FFADC6] px-5 py-3 text-sm font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white"
                    >
                      Mark packed
                    </button>
                  )}
                  {order.status === "packed" && <p className="text-sm font-medium text-[#764248]">Ready for pickup</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <Header cartCount={cart.length} onStore={() => setScreen("store")} onCart={() => setActiveTab("cart")} />

      {activeTab === "home" && (
        <div className="space-y-10">
          <section className="grid gap-6 rounded-[36px] border border-[#E3C5BB] bg-[linear-gradient(135deg,#fff9f8,_#ffe7ee)] p-6 shadow-[0_12px_30px_rgba(118,66,72,0.08)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
            <div className="space-y-5">
              <span className="inline-flex rounded-full border border-[#E3C5BB] bg-white/80 px-4 py-2 text-sm font-medium text-[#764248]">
                30-60 min delivery
              </span>
              <div className="space-y-4">
                <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-[#2B2B2B] sm:text-5xl">
                  Soft-glam heels for every last-minute plan.
                </h1>
                <p className="max-w-xl text-base leading-8 text-[#6B6B6B]">
                  From dinner dates to wedding weekends, shop a feminine edit that feels curated, quick, and actually fun to browse.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="rounded-full bg-[#FFADC6] px-5 py-3 text-sm font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white">
                  Shop emergency picks
                </button>
                <button type="button" className="rounded-full border border-[#E3C5BB] bg-white px-5 py-3 text-sm font-semibold text-[#764248] transition hover:bg-[#fff8f6]">
                  Try & Replace
                </button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-[28px] bg-white p-4 shadow-sm">
                <img src={PRODUCTS[0].images[0]} alt={PRODUCTS[0].name} className="aspect-[4/5] w-full rounded-[22px] object-cover" />
              </div>
              <div className="space-y-4">
                <div className="rounded-[28px] border border-[#E3C5BB] bg-white/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#764248]/70">Now serving</p>
                  <p className="mt-2 text-lg font-semibold text-[#2B2B2B]">Model Town, Ludhiana</p>
                  <p className="mt-2 text-sm text-[#6B6B6B]">3 nearby stores · open now</p>
                </div>
                <div className="rounded-[28px] border border-[#E3C5BB] bg-white/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#764248]/70">Best seller</p>
                  <p className="mt-2 text-lg font-semibold text-[#2B2B2B]">{PRODUCTS[2].name}</p>
                  <p className="mt-2 text-sm text-[#6B6B6B]">Pinterest-coded minimal straps with a wearable heel.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <SectionHeading title="Shop by style" subtitle="Browse the edit by mood, outfit, or event." />
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCat(category.id)}
                  className={cn(
                    "rounded-full border px-5 py-3 text-sm font-medium transition",
                    activeCat === category.id
                      ? "border-[#FFADC6] bg-[#FFADC6] text-[#764248]"
                      : "border-[#E3C5BB] bg-white text-[#764248] hover:bg-[#fff8f6]",
                  )}
                >
                  {category.emoji} {category.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading title="Emergency picks" subtitle="Top-rated styles that deliver the fastest." action="See all" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {PRODUCTS.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wished={wishlist.includes(product.id)}
                  onOpen={() => {
                    setSelectedProduct(product);
                    setSelectedSize(null);
                    setScreen("product");
                  }}
                  onToggleWish={() => toggleWish(product.id)}
                  onQuickAdd={() => addToCart(product)}
                />
              ))}
            </div>
          </section>

          <section>
            <SectionHeading
              title={activeCat === "all" ? "All heels" : CATEGORIES.find((category) => category.id === activeCat)?.label}
              subtitle="Full-width responsive layout for a cleaner, premium browse experience."
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wished={wishlist.includes(product.id)}
                  onOpen={() => {
                    setSelectedProduct(product);
                    setSelectedSize(null);
                    setScreen("product");
                  }}
                  onToggleWish={() => toggleWish(product.id)}
                  onQuickAdd={() => addToCart(product)}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {activeTab === "cart" && (
        <div className="space-y-8">
          <SectionHeading title="My bag" subtitle="Everything you need for the outfit rescue." />

          {cart.length === 0 ? (
            <div className="rounded-[36px] border border-[#E3C5BB] bg-white p-12 text-center shadow-[0_12px_30px_rgba(118,66,72,0.08)]">
              <div className="text-6xl">🛍️</div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#2B2B2B]">Your bag is empty</h2>
              <p className="mt-3 text-base text-[#6B6B6B]">Add a pair you love and we’ll bring it over fast.</p>
              <button
                type="button"
                onClick={() => setActiveTab("home")}
                className="mt-6 rounded-full bg-[#FFADC6] px-6 py-4 text-sm font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white"
              >
                Browse heels
              </button>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.cartId} className="flex flex-col gap-4 rounded-[28px] border border-[#E3C5BB] bg-white p-4 shadow-[0_10px_30px_rgba(118,66,72,0.08)] sm:flex-row">
                    <img src={item.images[0]} alt={item.name} className="h-36 w-full rounded-[24px] object-cover sm:w-28" />
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-semibold text-[#2B2B2B]">{item.name}</p>
                      <p className="mt-2 text-sm text-[#6B6B6B]">
                        {item.brand} · Size {item.selectedSize}
                      </p>
                      <p className="mt-3 text-lg font-semibold text-[#764248]">{rupees(item.price)}</p>
                      <p className="mt-1 text-sm text-[#6B6B6B]">{item.store}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartId)}
                      className="self-start rounded-full border border-[#E3C5BB] px-4 py-2 text-sm font-medium text-[#764248] transition hover:bg-[#fff8f6]"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <aside className="h-fit rounded-[32px] border border-[#E3C5BB] bg-white p-6 shadow-[0_10px_30px_rgba(118,66,72,0.08)]">
                <SectionHeading title="Price details" subtitle={cart[0]?.store} />
                <div className="space-y-3 rounded-[24px] bg-[#fff8f6] p-5 text-sm text-[#6B6B6B]">
                  <div className="flex justify-between"><span>Subtotal</span><span>{rupees(cartTotal)}</span></div>
                  <div className="flex justify-between"><span>Delivery fee</span><span>{rupees(deliveryFee)}</span></div>
                  <div className="flex justify-between"><span>Savings</span><span className="text-[#764248]">-{rupees(savings)}</span></div>
                  <div className="border-t border-[#E3C5BB] pt-3 text-base font-semibold text-[#2B2B2B]">
                    <div className="flex justify-between"><span>Total payable</span><span>{rupees(cartTotal + deliveryFee)}</span></div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setScreen("checkout")}
                  className="mt-6 w-full rounded-full bg-[#FFADC6] px-5 py-4 text-base font-semibold text-[#764248] transition hover:bg-[#DDA3B2] hover:text-white"
                >
                  Proceed to checkout
                </button>
              </aside>
            </div>
          )}
        </div>
      )}

      {activeTab === "wishlist" && (
        <div className="space-y-8">
          <SectionHeading title="Saved pairs" subtitle="Your moodboard, but shoppable." />
          {wishlist.length === 0 ? (
            <div className="rounded-[36px] border border-[#E3C5BB] bg-white p-12 text-center shadow-[0_12px_30px_rgba(118,66,72,0.08)]">
              <div className="text-6xl">💖</div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#2B2B2B]">Nothing saved yet</h2>
              <p className="mt-3 text-base text-[#6B6B6B]">Tap the heart on any pair to build your wishlist.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {PRODUCTS.filter((product) => wishlist.includes(product.id)).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wished
                  onOpen={() => {
                    setSelectedProduct(product);
                    setSelectedSize(null);
                    setScreen("product");
                  }}
                  onToggleWish={() => toggleWish(product.id)}
                  onQuickAdd={() => addToCart(product)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "profile" && (
        <div className="space-y-8">
          <div className="rounded-[36px] border border-[#E3C5BB] bg-[linear-gradient(135deg,#fff9f8,_#ffe7ee)] p-8 shadow-[0_12px_30px_rgba(118,66,72,0.08)]">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl shadow-sm">👤</div>
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-[#2B2B2B]">Priya Sharma</h1>
                  <p className="mt-1 text-sm text-[#6B6B6B]">+91 98765 43210</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setScreen("auth");
                  setAuthStep("phone");
                }}
                className="rounded-full border border-[#E3C5BB] bg-white px-5 py-3 text-sm font-semibold text-[#764248] transition hover:bg-[#fff8f6]"
              >
                Sign out
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              { label: "My Orders", icon: "📦" },
              { label: "Wishlist", icon: "💖", action: () => setActiveTab("wishlist") },
              { label: "Saved Addresses", icon: "📍" },
              { label: "Exchange Requests", icon: "🔄" },
              { label: "Help & Support", icon: "💬" },
              { label: "Store Panel", icon: "🏪", action: () => setScreen("store") },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="flex items-center gap-4 rounded-[24px] border border-[#E3C5BB] bg-white p-5 text-left shadow-[0_10px_24px_rgba(118,66,72,0.06)] transition hover:-translate-y-0.5 hover:bg-[#fff8f6]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff0f4] text-xl">{item.icon}</span>
                <span className="flex-1 text-base font-medium text-[#2B2B2B]">{item.label}</span>
                <span className="text-[#764248]">→</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <nav className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 rounded-full border border-[#E3C5BB] bg-white/95 p-2 shadow-[0_18px_40px_rgba(118,66,72,0.12)] backdrop-blur-xl">
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "home", icon: "🏠", label: "Home" },
            { id: "wishlist", icon: "💖", label: "Saved" },
            { id: "cart", icon: "🛍️", label: "Bag" },
            { id: "profile", icon: "👤", label: "Profile" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative rounded-full px-3 py-3 text-center text-sm font-medium transition",
                activeTab === tab.id ? "bg-[#FFADC6] text-[#764248]" : "text-[#6B6B6B] hover:bg-[#fff8f6]",
              )}
            >
              <span className="block text-lg">{tab.icon}</span>
              <span className="mt-1 block text-xs">{tab.label}</span>
              {tab.id === "cart" && cart.length > 0 && (
                <span className="absolute right-4 top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-[#764248]">
                  {cart.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>
    </Shell>
  );
}
