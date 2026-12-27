import { useRef, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { categories } from "./data/menu.js";
import { fetchMenu } from "./data/api.js";
import { useTheme } from "./context/ThemeContext.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import { useToast } from "./context/ToastContext.jsx";
import { themeClasses } from "./context/themeClasses.js";
import Header from "./components/Header.jsx";
import OnlineBanner from "./components/OnlineBanner.jsx";
import SeasonalSpecials from "./components/SeasonalSpecials.jsx";
import MenuFilters from "./components/MenuFilters.jsx";
import MenuList from "./components/MenuList.jsx";
import ReviewsPanel from "./components/ReviewsPanel.jsx";
import Panel from "./components/Panel.jsx";
import Cart from "./components/Cart.jsx";
import OrderSummary from "./components/OrderSummary.jsx";
import CheckoutForm from "./components/CheckoutForm.jsx";
import OrderHistory from "./components/OrderHistory.jsx";

// name: null means "the user has not typed a name yet", so we can pre-fill it after sign-in
const emptyCustomer = { name: null, phone: "", note: "", address: { street: "", city: "" } };

// ids of the menu items shown in the Seasonal Specials banner
const specialIds = [4, 8];

export default function App() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const toast = useToast();
  const c = themeClasses[theme];

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [filterTerm, setFilterTerm] = useState("");
  const [sort, setSort] = useState("default");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      const data = JSON.parse(saved);
      if (Array.isArray(data)) {
        return data;
      }
      return [];
    } catch {
      return [];
    }
  });
  const [customer, setCustomer] = useState(emptyCustomer);
  const [coupon, setCoupon] = useState("");
  const [status, setStatus] = useState("idle");
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [menuStatus, setMenuStatus] = useState("loading");
  const [menuAttempt, setMenuAttempt] = useState(0);
  const [reviewItemId, setReviewItemId] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const placeTimeoutRef = useRef(null);
  const debounceRef = useRef(null);
  const nextOrderIdRef = useRef(1);
  const lineRefs = useRef(new Map());

  useEffect(() => {
    return () => clearTimeout(placeTimeoutRef.current);
  }, []);

  useEffect(() => {
    return () => clearTimeout(debounceRef.current);
  }, []);

  // Load the menu when the app opens, and again when Retry is pressed
  useEffect(() => {
    let ignore = false;

    fetchMenu()
      .then((data) => {
        if (!ignore) {
          setMenu(data);
          setMenuStatus("ready");
        }
      })
      .catch(() => {
        if (!ignore) {
          setMenuStatus("error");
        }
      });

    return () => {
      ignore = true;
    };
  }, [menuAttempt]);

  // Save the cart every time it changes
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {
      // storage is full or blocked: ignore, the app still works
    }
  }, [cart]);

  // Listen for the browser going online / offline, and stop listening in the cleanup
  useEffect(() => {
    function goOnline() {
      setIsOnline(true);
    }
    function goOffline() {
      setIsOnline(false);
    }
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  let items = menu.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      i.name.toLowerCase().includes(filterTerm.toLowerCase()) &&
      (!onlyFavorites || favorites.includes(i.id))
  );
  if (sort === "low") items = [...items].sort((a, b) => a.price - b.price);

  const specials = menu.filter((i) => specialIds.includes(i.id));

  const cartCount = cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = cart.reduce((s, l) => s + l.price * l.qty, 0);
  const discount = subtotal * 0.1 * (coupon.toLowerCase() === "react10" ? 1 : 0);
  const total = subtotal - discount;

  // The checkout name: what the user typed, or (if nothing typed yet) the signed-in name
  const checkoutName = customer.name ?? (user ? user.name : "");
  const formCustomer = { ...customer, name: checkoutName };

  // Browser tab title: "(3) Bean & Leaf" when the cart has items
  useEffect(() => {
    if (cartCount > 0) {
      document.title = "(" + cartCount + ") Bean & Leaf";
    } else {
      document.title = "Bean & Leaf";
    }
  }, [cartCount]);

  function retryMenu() {
    setMenuStatus("loading");
    setMenuAttempt(menuAttempt + 1);
  }

  function openReviews(id) {
    setReviewItemId(id);
  }

  function closeReviews() {
    setReviewItemId(null);
  }

  function changeSearch(value) {
    setSearch(value);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setFilterTerm(value), 300);
  }

  function toggleFavorite(item) {
    if (favorites.includes(item.id)) {
      setFavorites(favorites.filter((id) => id !== item.id));
      toast.show("Removed " + item.name + " from favorites");
    } else {
      setFavorites([...favorites, item.id]);
      toast.show("Added " + item.name + " to favorites");
    }
  }

  function addToCart(item, qty) {
    if (status === "placing") return;
    flushSync(() => {
      setStatus("idle");
      const found = cart.find((l) => l.id === item.id);
      if (found) {
        setCart(cart.map((l) => (l.id === item.id ? { ...l, qty: l.qty + qty } : l)));
      } else {
        setCart([...cart, { ...item, qty }]);
      }
    });
    const lineNode = lineRefs.current.get(item.id);
    if (lineNode) {
      lineNode.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    if (qty === 1) {
      toast.show("Added " + item.name + " to cart");
    } else {
      toast.show("Added " + qty + " x " + item.name + " to cart");
    }
  }
  function increase(id) {
    if (status === "placing") return;
    setCart(cart.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  }
  function decrease(id) {
    if (status === "placing") return;
    setCart(cart.map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0));
  }

  function changeCustomer(field, value) {
    setCustomer({ ...customer, [field]: value });
  }
  function changeAddress(field, value) {
    setCustomer({ ...customer, address: { ...customer.address, [field]: value } });
  }
  function submit(e) {
    e.preventDefault();
    if (cart.length === 0) return;
    if (status === "placing") return;
    setStatus("placing");

    const order = {
      id: Date.now(),
      count: cartCount,
      total,
      name: checkoutName,
      placedBy: user ? user.name : "Guest",
      time: new Date().toLocaleTimeString(),
    };

    placeTimeoutRef.current = setTimeout(() => {
      const number = nextOrderIdRef.current;
      nextOrderIdRef.current += 1;
      setOrders((prev) => [{ ...order, number }, ...prev]);
      setCart([]);
      setCoupon("");
      setStatus("success");
      placeTimeoutRef.current = null;
      toast.show("Order #" + number + " placed");
    }, 2000);
  }

  function newOrder() {
    setCustomer(emptyCustomer);
    setStatus("idle");
  }
  function handleCancelOrder() {
    clearTimeout(placeTimeoutRef.current);
    placeTimeoutRef.current = null;
    setStatus("idle");
  }

  return (
    <div className={`min-h-screen ${c.page}`}>
      <div className="mx-auto max-w-[1100px] p-4">
        <Header cartCount={cartCount} favoritesCount={favorites.length} />
        <OnlineBanner isOnline={isOnline} />
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[1fr_340px]">
          <div>
            {specials.length > 0 && (
              <SeasonalSpecials items={specials} onAdd={(item) => addToCart(item, 1)} />
            )}
            <MenuFilters
              categories={categories}
              activeCategory={category}
              search={search}
              sort={sort}
              onlyFavorites={onlyFavorites}
              onCategoryChange={setCategory}
              onSearchChange={changeSearch}
              onSortChange={setSort}
              onOnlyFavoritesChange={setOnlyFavorites}
            />
            <MenuList
              items={items}
              menuStatus={menuStatus}
              favorites={favorites}
              onRetry={retryMenu}
              onToggleFavorite={toggleFavorite}
              onAddToCart={(item) => addToCart(item, 1)}
              onQuickAdd={(item) => addToCart(item, 2)}
              onOpenReviews={openReviews}
            />
            {reviewItemId !== null && (
              <ReviewsPanel
                key={reviewItemId}
                itemId={reviewItemId}
                onClose={closeReviews}
              />
            )}
          </div>
          <div>
            <Panel title="Your cart">
              <Cart cart={cart} onIncrease={increase} onDecrease={decrease} lineRefs={lineRefs} />
              {cart.length > 0 && <OrderSummary subtotal={subtotal} discount={discount} total={total} />}
            </Panel>
            <Panel title="Checkout">
              <CheckoutForm
                customer={formCustomer}
                coupon={coupon}
                status={status}
                total={total}
                canOrder={cart.length > 0 && isOnline}
                lastOrder={orders[0]}
                onCustomerChange={changeCustomer}
                onAddressChange={changeAddress}
                onCouponChange={setCoupon}
                onSubmit={submit}
                onCancel={handleCancelOrder}
                onNewOrder={newOrder}
              />
            </Panel>
            <OrderHistory orders={orders} />
          </div>
        </div>
      </div>
    </div>
  );
}
