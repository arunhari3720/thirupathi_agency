// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   ArrowDown,
//   ArrowRight,
//   CheckCircle2,
//   LoaderCircle,
//   Mail,
//   MapPin,
//   Minus,
//   Package,
//   Phone,
//   Plus,
//   RefreshCw,
//   Search,
//   ShieldCheck,
//   ShoppingBag,
//   Trash2,
//   X,
// } from "lucide-react";

// import "./products.css";
// import {
//   getAllProducts,
//   errorMessage,
//   money,
//   useGuestCheckout,
// } from "./productlogic";
// import { useCartContext } from "../../context/cartcontext";

// /* ============================================================
//    Products.jsx
//    Products page with all UI components in one file
//    ============================================================ */

// // ------------------------------------------------------------
// // Field
// // ------------------------------------------------------------

// function Field({ label, icon, children }) {
//   return (
//     <label className="tp-field">
//       <span className="tp-field__label">
//         {icon}
//         {label}
//       </span>
//       {React.cloneElement(children, { className: "tp-input" })}
//     </label>
//   );
// }

// // ------------------------------------------------------------
// // Hero
// // ------------------------------------------------------------

// function Hero({ products, loading }) {
//   const inStock = products.filter((p) => p.qty > 0).length;

//   return (
//     <section className="tp-hero">
//       <div className="tp-container tp-hero__inner">
//         <div className="tp-hero__text">
//           <h2 className="tp-hero__title">
//             Trusted brands, delivered on time to your shop.
//           </h2>

//           <p className="tp-hero__lead">
//             Food products and everyday essentials for retailers and businesses
//             across Madurai. Pick what you need, add it to your cart and confirm
//             the order on WhatsApp.
//           </p>

//           {/* <a href="#products" className="tp-btn  tp-btn--primary">
//             Browse products
//             <ArrowDown size={18} />
//           </a> */}
//         </div>

//         <dl className="tp-hero__facts">
//           <div className="tp-fact">
//             <Package size={22} />
//             <dt>Products listed</dt>
//             <dd>{loading ? "–" : products.length}</dd>
//           </div>

//           <div className="tp-fact">
//             <CheckCircle2 size={22} />
//             <dt>Ready to ship</dt>
//             <dd>{loading ? "–" : inStock}</dd>
//           </div>
//         </dl>
//       </div>
//     </section>
//   );
// }

// // ------------------------------------------------------------
// // Toolbar
// // ------------------------------------------------------------

// function Toolbar({
//   search, onSearch,
//   sort, onSort,
//   stockFilter, onStockFilter,
//   resultCount,
// }) {
//   return (
//     <div className="tp-toolbar">
//       <div className="tp-toolbar__title">
//         <h2>Products</h2>
//         <p>{resultCount} {resultCount === 1 ? "item" : "items"} found</p>
//       </div>

//       <div className="tp-toolbar__controls">
//         <label className="tp-search">
//           <Search size={18} />
//           <input
//             value={search}
//             onChange={(e) => onSearch(e.target.value)}
//             placeholder="Search by name or code"
//             aria-label="Search products"
//           />
//         </label>

//         <select
//           className="tp-select"
//           value={sort}
//           onChange={(e) => onSort(e.target.value)}
//           aria-label="Sort products"
//         >
//           <option value="latest">Latest</option>
//           <option value="low">Price: low to high</option>
//           <option value="high">Price: high to low</option>
//         </select>

//         <select
//           className="tp-select"
//           value={stockFilter}
//           onChange={(e) => onStockFilter(e.target.value)}
//           aria-label="Filter by stock"
//         >
//           <option value="all">All stock</option>
//           <option value="available">In stock</option>
//           <option value="out">Out of stock</option>
//         </select>
//       </div>
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // ProductCard
// // ------------------------------------------------------------

// function ProductCard({ product, cartQty, onAdd }) {
//   const outOfStock = product.qty <= 0;

//   return (
//     <article className={`tp-card ${outOfStock ? "is-out" : ""}`}>
//       <div className="tp-card__media">
//         <img
//           src={product.image?.url}
//           alt={product.productName}
//           loading="lazy"
//         />
//         <span className="tp-card__code">{product.productCode}</span>
//         {outOfStock && <span className="tp-card__badge">Out of stock</span>}
//       </div>

//       <div className="tp-card__body">
//         <h3 className="tp-card__name">{product.productName}</h3>

//         <div className="tp-card__meta">
//           <span className="tp-card__price">{money(product.price)}</span>
//           <span className="tp-card__stock">
//             {outOfStock ? "Unavailable" : `${product.qty} available`}
//           </span>
//         </div>

//         <button
//           type="button"
//           className="tp-btn tp-btn--primary tp-btn--block"
//           disabled={outOfStock}
//           onClick={() => onAdd(product)}
//         >
//           <Plus size={16} />
//           {cartQty ? `Add more (${cartQty} in cart)` : "Add to cart"}
//         </button>
//       </div>
//     </article>
//   );
// }

// // ------------------------------------------------------------
// // ProductGrid
// // ------------------------------------------------------------

// function ProductGrid({ products, cart, loading, error, onRetry, onAdd }) {
//   return (
//     <>
//       {error && (
//         <div className="tp-alert tp-alert--error" role="alert">
//           <span>{error}</span>
//           <button type="button" className="tp-link-btn" onClick={onRetry}>
//             <RefreshCw size={16} />
//             Try again
//           </button>
//         </div>
//       )}

//       {loading ? (
//         <div className="tp-state">
//           <LoaderCircle className="tp-spin" size={34} />
//           <p>Loading products…</p>
//         </div>
//       ) : products.length === 0 ? (
//         <div className="tp-state tp-state--box">
//           <Package size={40} />
//           <h3>No products found</h3>
//           <p>Try a different name or clear the stock filter.</p>
//         </div>
//       ) : (
//         <div className="tp-grid">
//           {products.map((product) => (
//             <ProductCard
//               key={product._id}
//               product={product}
//               cartQty={cart.find((item) => item._id === product._id)?.qty}
//               onAdd={onAdd}
//             />
//           ))}
//         </div>
//       )}
//     </>
//   );
// }

// // ------------------------------------------------------------
// // CartDrawer
// // ------------------------------------------------------------

// function CartDrawer({
//   open, onClose, items, count, total, onUpdateQty, onRemove, onCheckout,
// }) {
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, onClose]);

//   if (!open) return null;

//   return (
//     <div className="tp-overlay tp-overlay--right" onClick={onClose}>
//       <aside
//         className="tp-drawer"
//         role="dialog"
//         aria-modal="true"
//         aria-label="Your cart"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="tp-drawer__head">
//           <div>
//             <h2>Your cart</h2>
//             <p>{count} {count === 1 ? "item" : "items"}</p>
//           </div>
//           <button type="button" className="tp-icon-btn" onClick={onClose} aria-label="Close cart">
//             <X />
//           </button>
//         </div>

//         <div className="tp-drawer__body">
//           {items.length === 0 ? (
//             <div className="tp-state">
//               <ShoppingBag size={46} />
//               <h3>Your cart is empty</h3>
//               <p>Add products from the list to start an order.</p>
//               <button type="button" className="tp-btn tp-btn--primary" onClick={onClose}>
//                 Continue shopping
//               </button>
//             </div>
//           ) : (
//             items.map((item) => (
//               <div key={item._id} className="tp-line">
//                 <img src={item.image?.url} alt={item.productName} className="tp-line__img" />

//                 <div className="tp-line__info">
//                   <h3>{item.productName}</h3>
//                   <p className="tp-line__price">{money(item.price)}</p>

//                   <div className="tp-qty">
//                     <button type="button" onClick={() => onUpdateQty(item._id, -1)} aria-label="Decrease quantity">
//                       <Minus size={13} />
//                     </button>
//                     <span>{item.qty}</span>
//                     <button
//                       type="button"
//                       disabled={item.qty >= item.stock}
//                       onClick={() => onUpdateQty(item._id, 1)}
//                       aria-label="Increase quantity"
//                     >
//                       <Plus size={13} />
//                     </button>

//                     <button
//                       type="button"
//                       className="tp-qty__remove"
//                       onClick={() => onRemove(item._id)}
//                       aria-label={`Remove ${item.productName}`}
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                   </div>

//                   <p className="tp-line__sub">Subtotal: {money(item.price * item.qty)}</p>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>

//         {items.length > 0 && (
//           <div className="tp-drawer__foot">
//             <div className="tp-total">
//               <span>Subtotal</span>
//               <strong>{money(total)}</strong>
//             </div>
//             <button type="button" className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg" onClick={onCheckout}>
//               Proceed to checkout
//               <ArrowRight size={18} />
//             </button>
//           </div>
//         )}
//       </aside>
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // StepRegistered
// // ------------------------------------------------------------

// function StepRegistered({ user }) {
//   return (
//     <div className="tp-step">
//       <div className="tp-note tp-note--ok">
//         <CheckCircle2 />
//         <div>
//           <strong>Registered customer</strong>
//           <p>No OTP required.</p>
//         </div>
//       </div>

//       <div className="tp-panel tp-details">
//         <p><strong>Name:</strong> {user.name}</p>
//         <p><strong>Email:</strong> {user.email}</p>
//         <p><strong>Mobile:</strong> {user.phoneNo}</p>
//       </div>

//       <p className="tp-muted">
//         Registered checkout has not been connected yet because its order route
//         and address response structure have not been provided.
//       </p>
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // StepDetails
// // ------------------------------------------------------------

// function StepDetails({ form, onChange, onSendOtp, busy }) {
//   return (
//     <div className="tp-step">
//       <h3>Contact details</h3>
//       <p className="tp-muted">Enter your email and mobile number to continue.</p>

//       <div className="tp-form-grid">
//         <Field label="Email address" icon={<Mail size={16} />}>
//           <input type="email" name="email" value={form.email} onChange={onChange} placeholder="your@email.com" />
//         </Field>

//         <Field label="Mobile number" icon={<Phone size={16} />}>
//           <input type="tel" name="mobile" value={form.mobile} onChange={onChange} placeholder="10 digit mobile number" maxLength={10} />
//         </Field>
//       </div>

//       <button type="button" className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg" onClick={onSendOtp} disabled={busy}>
//         {busy ? <LoaderCircle className="tp-spin" /> : <ShieldCheck size={18} />}
//         Send email OTP
//       </button>
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // StepOtp
// // ------------------------------------------------------------

// function StepOtp({ form, onChange, onVerify, onBack, busy }) {
//   return (
//     <div className="tp-step">
//       <h3>Verify your email</h3>
//       <p className="tp-muted">Enter the OTP sent to {form.email}.</p>

//       <input
//         name="otp"
//         value={form.otp}
//         onChange={onChange}
//         placeholder="Enter OTP"
//         maxLength={6}
//         inputMode="numeric"
//         autoComplete="one-time-code"
//         className="tp-input tp-input--otp"
//       />

//       <button
//         type="button"
//         className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg"
//         onClick={onVerify}
//         disabled={busy || !form.otp.trim()}
//       >
//         {busy ? <LoaderCircle className="tp-spin" /> : <ShieldCheck size={18} />}
//         Verify OTP
//       </button>

//       <button type="button" className="tp-link-btn tp-link-btn--center" onClick={onBack}>
//         Change email or mobile
//       </button>
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // StepAddress
// // ------------------------------------------------------------

// function StepAddress({
//   form, onChange, busy,
//   customerType, guestAddresses, addressId, useNewAddress,
//   onSelectAddress, onSubmit,
// }) {
//   const isExisting = customerType === "existing_guest";
//   const showForm = !isExisting || useNewAddress || guestAddresses.length === 0;

//   return (
//     <div className="tp-step">
//       <h3>Delivery details</h3>

//       {isExisting && guestAddresses.length > 0 && (
//         <div className="tp-saved">
//           <p className="tp-saved__title">Select a saved address</p>

//           {guestAddresses.map((address) => {
//             const active = !useNewAddress && addressId === address._id;
//             return (
//               <button
//                 key={address._id}
//                 type="button"
//                 className={`tp-address ${active ? "is-active" : ""}`}
//                 onClick={() => onSelectAddress(address._id)}
//               >
//                 <MapPin size={18} />
//                 <span className="tp-address__text">
//                   <strong>{address.addressLine}</strong>
//                   <small>
//                     {address.city}, {address.district}, {address.state} - {address.pincode}
//                   </small>
//                 </span>
//                 {active && <CheckCircle2 size={19} />}
//               </button>
//             );
//           })}
//         </div>
//       )}

//       <div className="tp-form-grid">
//         <Field label="Full name">
//           <input name="name" value={form.name} onChange={onChange} placeholder="Your name" />
//         </Field>

//         <Field label="Shop name (optional)">
//           <input name="shopName" value={form.shopName} onChange={onChange} placeholder="Shop name" />
//         </Field>
//       </div>

//       {showForm && (
//         <div className="tp-form-stack">
//           <Field label="Address">
//             <textarea name="addressLine" value={form.addressLine} onChange={onChange} placeholder="Door number, street, area" rows={2} />
//           </Field>

//           <div className="tp-form-grid">
//             <Field label="City">
//               <input name="city" value={form.city} onChange={onChange} placeholder="City" />
//             </Field>
//             <Field label="District">
//               <input name="district" value={form.district} onChange={onChange} placeholder="District" />
//             </Field>
//             <Field label="State">
//               <input name="state" value={form.state} onChange={onChange} />
//             </Field>
//             <Field label="Pincode">
//               <input name="pincode" value={form.pincode} onChange={onChange} placeholder="6 digit pincode" maxLength={6} inputMode="numeric" />
//             </Field>
//           </div>
//         </div>
//       )}

//       <button type="button" className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg" onClick={onSubmit} disabled={busy}>
//         {busy ? <LoaderCircle className="tp-spin" /> : <ArrowRight size={18} />}
//         Continue to WhatsApp order
//       </button>
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // CheckoutModal
// // ------------------------------------------------------------

// function CheckoutModal({ checkout, user, cartCount, total }) {
//   const {
//     open, step, setStep, busy, error, form, updateForm,
//     customerType, guestAddresses, addressId, useNewAddress,
//     closeCheckout, sendOtp, verifyOtp, selectAddress, submitGuestCheckout,
//   } = checkout;

//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => e.key === "Escape" && closeCheckout();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, closeCheckout]);

//   if (!open) return null;

//   return (
//     <div className="tp-overlay tp-overlay--center" onClick={closeCheckout}>
//       <div
//         className="tp-modal"
//         role="dialog"
//         aria-modal="true"
//         aria-label="Checkout"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="tp-modal__head">
//           <div>
//             <p>Thirupathi Agencies</p>
//             <h2>Checkout</h2>
//           </div>
//           <button type="button" className="tp-icon-btn tp-icon-btn--light" onClick={closeCheckout} aria-label="Close checkout">
//             <X />
//           </button>
//         </div>

//         <div className="tp-modal__body">
//           <div className="tp-summary">
//             <div>
//               <span>Order total</span>
//               <strong>{money(total)}</strong>
//             </div>
//             <div className="tp-summary__right">
//               <span>{cartCount} {cartCount === 1 ? "item" : "items"}</span>
//               <span>WhatsApp order</span>
//             </div>
//           </div>

//           {error && <div className="tp-alert tp-alert--error" role="alert">{error}</div>}

//           {user && step === "registered" && <StepRegistered user={user} />}

//           {!user && step === "details" && (
//             <StepDetails form={form} onChange={updateForm} onSendOtp={sendOtp} busy={busy} />
//           )}

//           {!user && step === "otp" && (
//             <StepOtp
//               form={form}
//               onChange={updateForm}
//               onVerify={verifyOtp}
//               onBack={() => setStep("details")}
//               busy={busy}
//             />
//           )}

//           {!user && step === "address" && (
//             <StepAddress
//               form={form}
//               onChange={updateForm}
//               busy={busy}
//               customerType={customerType}
//               guestAddresses={guestAddresses}
//               addressId={addressId}
//               useNewAddress={useNewAddress}
//               onSelectAddress={selectAddress}
//               onSubmit={submitGuestCheckout}
//             />
//           )}

//           <p className="tp-footnote">
//             Your order is created with pending status. Confirm it by sending the
//             pre-filled WhatsApp message. No payment is collected on this screen.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // Toast
// // ------------------------------------------------------------

// function Toast({ message }) {
//   if (!message) return null;

//   return (
//     <div className="tp-toast" role="status">
//       <CheckCircle2 size={17} />
//       {message}
//     </div>
//   );
// }

// // ------------------------------------------------------------
// // PRODUCTS PAGE (main)
// // Header and Footer come from your site layout, not from this file.
// // The cart is global: the Header reads it from CartProvider too.
// // ------------------------------------------------------------

// export default function Products({ user = null }) {
//   // PRODUCTS
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [productError, setProductError] = useState("");

//   // FILTERS
//   const [search, setSearch] = useState("");
//   const [sort, setSort] = useState("latest");
//   const [stockFilter, setStockFilter] = useState("all");

//   // TOAST
//   const [toast, setToast] = useState("");
//   const toastTimer = useRef(null);

//   const showToast = useCallback((message) => {
//     setToast(message);
//     window.clearTimeout(toastTimer.current);
//     toastTimer.current = window.setTimeout(() => setToast(""), 2200);
//   }, []);

//   useEffect(() => () => window.clearTimeout(toastTimer.current), []);

//   // GLOBAL CART
//   const cart = useCartContext();

//   const handleAdd = (product) => {
//     const status = cart.add(product);
//     if (status === "added") showToast(`${product.productName} added to cart`);
//     if (status === "limit") showToast(`Only ${product.qty} available for ${product.productName}`);
//   };

//   // CHECKOUT
//   const checkout = useGuestCheckout({
//     user,
//     cart: cart.items,
//     onOrderCreated: () => {
//       cart.clear();
//       showToast("Your order has been created.");
//     },
//   });

//   const handleCheckout = () => {
//     cart.closeCart();
//     checkout.openCheckout();
//   };

//   // FETCH
//   const fetchProducts = useCallback(async () => {
//     try {
//       setLoading(true);
//       setProductError("");

//       const { data } = await getAllProducts();
//       if (!data.success) throw new Error(data.message || "Unable to load products");

//       setProducts(data.products || []);
//     } catch (err) {
//       setProductError(errorMessage(err, "Unable to load products"));
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProducts();
//   }, [fetchProducts]);

//   // FILTER + SORT
//   const filteredProducts = useMemo(() => {
//     const term = search.trim().toLowerCase();

//     let result = products.filter((p) =>
//       `${p.productName} ${p.productCode}`.toLowerCase().includes(term)
//     );

//     if (stockFilter === "available") result = result.filter((p) => p.qty > 0);
//     if (stockFilter === "out") result = result.filter((p) => p.qty <= 0);

//     if (sort === "low") result.sort((a, b) => a.price - b.price);
//     if (sort === "high") result.sort((a, b) => b.price - a.price);
//     if (sort === "latest") {
//       result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
//     }

//     return result;
//   }, [products, search, sort, stockFilter]);

//   return (
//     <div className="tp-page">
//       <Hero products={products} loading={loading} />

//       <main id="products" className="tp-container tp-products">
//         <Toolbar
//           search={search} onSearch={setSearch}
//           sort={sort} onSort={setSort}
//           stockFilter={stockFilter} onStockFilter={setStockFilter}
//           resultCount={filteredProducts.length}
//         />

//         <ProductGrid
//           products={filteredProducts}
//           cart={cart.items}
//           loading={loading}
//           error={productError}
//           onRetry={fetchProducts}
//           onAdd={handleAdd}
//         />
//       </main>

//       <CartDrawer
//         open={cart.cartOpen}
//         onClose={cart.closeCart}
//         items={cart.items}
//         count={cart.count}
//         total={cart.total}
//         onUpdateQty={cart.updateQty}
//         onRemove={cart.remove}
//         onCheckout={handleCheckout}
//       />

//       <CheckoutModal
//         checkout={checkout}
//         user={user}
//         cartCount={cart.count}
//         total={cart.total}
//       />

//       <Toast message={toast} />
//     </div>
//   );
// }

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Mail,
  MapPin,
  Minus,
  Package,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";

import "./products.css";
import {
  getAllProducts,
  errorMessage,
  money,
  useGuestCheckout,
  getOfferProducts,
} from "./productlogic";
import { useCartContext } from "../../context/cartcontext";

/* ============================================================
   Products.jsx
   Products page with all UI components in one file
   ============================================================ */

// ------------------------------------------------------------
// Filter options (shared by desktop selects and mobile sheet)
// ------------------------------------------------------------

const SORT_OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" },
];

const STOCK_OPTIONS = [
  { value: "all", label: "All stock" },
  { value: "available", label: "In stock" },
  { value: "out", label: "Out of stock" },
];

const DEFAULT_SORT = "latest";
const DEFAULT_STOCK = "all";

const labelOf = (options, value) =>
  options.find((o) => o.value === value)?.label ?? value;

const plural = (n, word) => `${n} ${n === 1 ? word : `${word}s`}`;

// ------------------------------------------------------------
// Field
// ------------------------------------------------------------

function Field({ label, icon, children }) {
  return (
    <label className="tp-field">
      <span className="tp-field__label">
        {icon}
        {label}
      </span>
      {React.cloneElement(children, { className: "tp-input" })}
    </label>
  );
}

// ------------------------------------------------------------
// Hero
// ------------------------------------------------------------

function Hero({ products, loading }) {
  const inStock = products.filter((p) => p.qty > 0).length;

  return (
    <section className="tp-hero">
      <div className="tp-container tp-hero__inner">
        <div className="tp-hero__text">
          <h2 className="tp-hero__title">
            Trusted brands, delivered on time to your shop.
          </h2>

          <p className="tp-hero__lead">
            Food products and everyday essentials for retailers and businesses
            across Madurai. Pick what you need, add it to your cart and confirm
            the order on WhatsApp.
          </p>

          {/* <a href="#products" className="tp-btn  tp-btn--primary">
            Browse products
            <ArrowDown size={18} />
          </a> */}
        </div>

        <dl className="tp-hero__facts">
          <div className="tp-fact">
            <Package size={22} />
            <dt>Products listed</dt>
            <dd>{loading ? "–" : products.length}</dd>
          </div>

          <div className="tp-fact">
            <CheckCircle2 size={22} />
            <dt>Ready to ship</dt>
            <dd>{loading ? "–" : inStock}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

// ------------------------------------------------------------
// Toolbar
// Desktop: search + sort/stock selects.
// Mobile: search + active filter chips (selects move to FilterSheet).
// ------------------------------------------------------------

function Toolbar({
  search, onSearch,
  sort, onSort,
  stockFilter, onStockFilter,
  resultCount,
}) {
  const activeChips = [
    stockFilter !== DEFAULT_STOCK && {
      key: "stock",
      label: labelOf(STOCK_OPTIONS, stockFilter),
      clear: () => onStockFilter(DEFAULT_STOCK),
    },
    sort !== DEFAULT_SORT && {
      key: "sort",
      label: labelOf(SORT_OPTIONS, sort),
      clear: () => onSort(DEFAULT_SORT),
    },
  ].filter(Boolean);

  return (
    <div className="tp-toolbar">
      <div className="tp-toolbar__title">
        <h2>Products</h2>
        <p>{plural(resultCount, "item")} found</p>
      </div>

      <div className="tp-toolbar__controls">
        <label className="tp-search">
          <Search size={18} />
          <input
            type="search"
            enterKeyHint="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            placeholder="Search by name or code"
            aria-label="Search products"
          />
          {search && (
            <button
              type="button"
              className="tp-search__clear"
              onClick={() => onSearch("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </label>

        {/* Hidden on mobile – the FilterSheet handles these there */}
        <select
          className="tp-select"
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          className="tp-select"
          value={stockFilter}
          onChange={(e) => onStockFilter(e.target.value)}
          aria-label="Filter by stock"
        >
          {STOCK_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {activeChips.length > 0 && (
        <div className="tp-active" aria-label="Active filters">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              className="tp-chip tp-chip--applied"
              onClick={chip.clear}
              aria-label={`Remove filter: ${chip.label}`}
            >
              {chip.label}
              <X size={14} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------
// ChipGroup (single choice)
// ------------------------------------------------------------

function ChipGroup({ title, options, value, onChange }) {
  const id = `tp-chips-${title.toLowerCase().replace(/\W+/g, "-")}`;

  return (
    <div className="tp-chip-group">
      <p id={id} className="tp-chip-group__title">{title}</p>

      <div role="radiogroup" aria-labelledby={id} className="tp-chip-group__options">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              className={`tp-chip ${active ? "is-active" : ""}`}
              onClick={() => onChange(o.value)}
            >
              {active && <CheckCircle2 size={15} />}
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// FilterSheet (mobile bottom sheet)
// ------------------------------------------------------------

function FilterSheet({
  open, onClose,
  sort, onSort,
  stockFilter, onStockFilter,
  resultCount, onReset,
}) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="tp-overlay tp-overlay--bottom" onClick={onClose}>
      <div
        className="tp-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Sort and filter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tp-sheet__grip" aria-hidden="true" />

        <div className="tp-sheet__head">
          <h2>Sort &amp; filter</h2>
          <button type="button" className="tp-icon-btn" onClick={onClose} aria-label="Close filters">
            <X />
          </button>
        </div>

        <div className="tp-sheet__body">
          <ChipGroup title="Sort by" options={SORT_OPTIONS} value={sort} onChange={onSort} />
          <ChipGroup title="Stock" options={STOCK_OPTIONS} value={stockFilter} onChange={onStockFilter} />
        </div>

        <div className="tp-sheet__foot">
          <button type="button" className="tp-btn tp-btn--ghost" onClick={onReset}>
            Clear all
          </button>
          <button type="button" className="tp-btn tp-btn--primary tp-btn--lg" onClick={onClose}>
            Show {plural(resultCount, "item")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// MobileDock (fixed bottom bar, mobile only via CSS)
// ------------------------------------------------------------

function MobileDock({ filterCount, onOpenFilters, cartCount, cartTotal, onOpenCart }) {
  const hasCart = cartCount > 0;

  return (
    <div className={`tp-dock ${hasCart ? "has-cart" : ""}`}>
      <button
        type="button"
        className="tp-dock__filter"
        onClick={onOpenFilters}
        aria-label={filterCount ? `Sort and filter, ${filterCount} active` : "Sort and filter"}
      >
        <SlidersHorizontal size={18} />
        <span className="tp-dock__label">Sort &amp; filter</span>
        {filterCount > 0 && <span className="tp-dock__badge">{filterCount}</span>}
      </button>

      {hasCart && (
        <button type="button" className="tp-dock__cart" onClick={onOpenCart}>
          <ShoppingBag size={20} />
          <span className="tp-dock__cart-text">
            <small>{plural(cartCount, "item")}</small>
            <strong>{money(cartTotal)}</strong>
          </span>
          <span className="tp-dock__cta">
            <span className="tp-dock__cta-text">View cart</span>
            <ArrowRight size={17} />
          </span>
        </button>
      )}
    </div>
  );
}

// ------------------------------------------------------------
// ProductCard
// ------------------------------------------------------------

// function ProductCard({ product, cartQty = 0, onAdd, onUpdateQty, onRemove }) {
//   const outOfStock = product.qty <= 0;
//   const atLimit = cartQty >= product.qty;
//   const isLast = cartQty <= 1;

//   const decrease = () =>
//     isLast ? onRemove(product._id) : onUpdateQty(product._id, -1);

//   return (
//     <article className={`tp-card ${outOfStock ? "is-out" : ""}`}>
//       <div className="tp-card__media">
//         <img
//           src={product.image?.url}
//           alt={product.productName}
//           loading="lazy"
//         />
//         <span className="tp-card__code">{product.productCode}</span>
//         {outOfStock && <span className="tp-card__badge">Out of stock</span>}
//       </div>

//       <div className="tp-card__body">
//         <h3 className="tp-card__name">{product.productName}</h3>
//         <span className="tp-card__sku">{product.productCode}</span>

//         <div className="tp-card__meta">
//           <span className="tp-card__price">{money(product.price)}</span>
//           <span className={`tp-card__stock ${outOfStock ? "is-out" : ""}`}>
//             {outOfStock ? "Unavailable" : `${product.qty} available`}
//           </span>
//         </div>

//         <div className="tp-card__action">
//           {cartQty > 0 ? (
//             <div className="tp-stepper" role="group" aria-label={`${product.productName} quantity`}>
//               <button
//                 type="button"
//                 className={isLast ? "is-remove" : ""}
//                 onClick={decrease}
//                 aria-label={isLast ? `Remove ${product.productName}` : "Decrease quantity"}
//               >
//                 {isLast ? <Trash2 size={15} /> : <Minus size={15} />}
//               </button>

//               <span aria-live="polite">{cartQty}</span>

//               <button
//                 type="button"
//                 disabled={atLimit}
//                 onClick={() => onUpdateQty(product._id, 1)}
//                 aria-label="Increase quantity"
//               >
//                 <Plus size={15} />
//               </button>
//             </div>
//           ) : (
//             <button
//               type="button"
//               className="tp-btn tp-btn--primary tp-card__add"
//               disabled={outOfStock}
//               onClick={() => onAdd(product)}
//             >
//               <Plus size={16} />
//               <span>
//                 Add<span className="tp-card__add-full"> to cart</span>
//               </span>
//             </button>
//           )}
//         </div>
//       </div>
//     </article>
//   );
// }

function ProductCard({
  product,
  cartQty = 0,
  onAdd,
  onUpdateQty,
  onRemove,
}) {
  const outOfStock = product.qty <= 0;
  const atLimit = cartQty >= product.qty;
  const isLast = cartQty <= 1;

  // const hasOffer =
  //   product.isOffer === true &&
  //   product.offerPrice != null &&
  //   product.offerPrice > 0 &&
  //   product.offerPrice < product.price;

  // const discountPercentage = hasOffer
  //   ? Math.round(
  //       ((product.price - product.offerPrice) / product.price) * 100
  //     )
  //   : 0;

  // const displayPrice = hasOffer
  //   ? product.offerPrice
  //   : product.price;
const originalPrice = Number(product.price);
const offerPrice = Number(product.offerPrice);

const hasOffer =
  product.isOffer === true &&
  Number.isFinite(offerPrice) &&
  offerPrice > 0 &&
  offerPrice < originalPrice;

const displayPrice = hasOffer ? offerPrice : originalPrice;

const discountPercentage = hasOffer
  ? Math.round(
      ((originalPrice - offerPrice) / originalPrice) * 100
    )
  : 0;
  const decrease = () =>
    isLast
      ? onRemove(product._id)
      : onUpdateQty(product._id, -1);

  return (
    <article className={`tp-card ${outOfStock ? "is-out" : ""}`}>
      <div className="tp-card__media">
        <img
          src={product.image?.url}
          alt={product.productName}
          loading="lazy"
        />

        <span className="tp-card__code">
          {product.productCode}
        </span>

        {hasOffer && (
          <span className="tp-card__offer-badge">
            {discountPercentage}% OFF
          </span>
        )}

        {outOfStock && (
          <span className="tp-card__badge">
            Out of stock
          </span>
        )}
      </div>

      <div className="tp-card__body">
        <h3 className="tp-card__name">
          {product.productName}
        </h3>

        <span className="tp-card__sku">
          {product.productCode}
        </span>

        <div className="tp-card__meta">
          {/* <div className="tp-card__pricing">
            <span
              className={
                hasOffer
                  ? "tp-card__offer-price"
                  : "tp-card__price"
              }
            >
              {money(displayPrice)}
            </span>

            {hasOffer && (
              <span className="tp-card__original-price">
                {money(product.price)}
              </span>
            )}
          </div> */}
<div className="tp-card__pricing">
  <span
    className={
      hasOffer
        ? "tp-card__offer-price"
        : "tp-card__price"
    }
  >
    {money(displayPrice)}
  </span>

  {hasOffer && (
    <span className="tp-card__original-price">
      {money(originalPrice)}
    </span>
  )}
</div>
          <span
            className={`tp-card__stock ${
              outOfStock ? "is-out" : ""
            }`}
          >
            {outOfStock
              ? "Unavailable"
              : `${product.qty} available`}
          </span>
        </div>

        <div className="tp-card__action">
          {cartQty > 0 ? (
            <div
              className="tp-stepper"
              role="group"
              aria-label={`${product.productName} quantity`}
            >
              <button
                type="button"
                className={isLast ? "is-remove" : ""}
                onClick={decrease}
                aria-label={
                  isLast
                    ? `Remove ${product.productName}`
                    : "Decrease quantity"
                }
              >
                {isLast ? (
                  <Trash2 size={15} />
                ) : (
                  <Minus size={15} />
                )}
              </button>

              <span aria-live="polite">{cartQty}</span>

              <button
                type="button"
                disabled={atLimit}
                onClick={() => onUpdateQty(product._id, 1)}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="tp-btn tp-btn--primary tp-card__add"
              disabled={outOfStock}
              onClick={() =>
                onAdd({
                  ...product,
                  price: displayPrice,
                })
              }
            >
              <Plus size={16} />
              <span>
                Add
                <span className="tp-card__add-full">
                  {" "}to cart
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

// ------------------------------------------------------------
// ProductGrid
// ------------------------------------------------------------

function ProductGrid({
  products, cart, loading, error, hasFilters,
  onRetry, onReset, onAdd, onUpdateQty, onRemove,
}) {
  const cartQtyById = useMemo(
    () => new Map(cart.map((item) => [item._id, item.qty])),
    [cart]
  );

  return (
    <>
      {error && (
        <div className="tp-alert tp-alert--error" role="alert">
          <span>{error}</span>
          <button type="button" className="tp-link-btn" onClick={onRetry}>
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      )}

      {loading ? (
        <div className="tp-state">
          <LoaderCircle className="tp-spin" size={34} />
          <p>Loading products…</p>
        </div>
      ) : products.length === 0 ? (
        <div className="tp-state tp-state--box">
          <Package size={40} />
          <h3>No products found</h3>
          <p>Try a different name or clear the filters.</p>
          {hasFilters && (
            <button type="button" className="tp-btn tp-btn--primary" onClick={onReset}>
              Clear search &amp; filters
            </button>
          )}
        </div>
      ) : (
        <div className="tp-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              cartQty={cartQtyById.get(product._id) || 0}
              onAdd={onAdd}
              onUpdateQty={onUpdateQty}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </>
  );
}

// ------------------------------------------------------------
// CartDrawer
// ------------------------------------------------------------

function CartDrawer({
  open, onClose, items, count, total, onUpdateQty, onRemove, onCheckout,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="tp-overlay tp-overlay--right" onClick={onClose}>
      <aside
        className="tp-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tp-drawer__head">
          <div>
            <h2>Your cart</h2>
            <p>{count} {count === 1 ? "item" : "items"}</p>
          </div>
          <button type="button" className="tp-icon-btn" onClick={onClose} aria-label="Close cart">
            <X />
          </button>
        </div>

        <div className="tp-drawer__body">
          {items.length === 0 ? (
            <div className="tp-state">
              <ShoppingBag size={46} />
              <h3>Your cart is empty</h3>
              <p>Add products from the list to start an order.</p>
              <button type="button" className="tp-btn tp-btn--primary" onClick={onClose}>
                Continue shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item._id} className="tp-line">
                <img src={item.image?.url} alt={item.productName} className="tp-line__img" />

                <div className="tp-line__info">
                  <h3>{item.productName}</h3>
                  <p className="tp-line__price">{money(item.price)}</p>

                  <div className="tp-qty">
                    <button type="button" onClick={() => onUpdateQty(item._id, -1)} aria-label="Decrease quantity">
                      <Minus size={13} />
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      disabled={item.qty >= item.stock}
                      onClick={() => onUpdateQty(item._id, 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </button>

                    <button
                      type="button"
                      className="tp-qty__remove"
                      onClick={() => onRemove(item._id)}
                      aria-label={`Remove ${item.productName}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <p className="tp-line__sub">Subtotal: {money(item.price * item.qty)}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="tp-drawer__foot">
            <div className="tp-total">
              <span>Subtotal</span>
              <strong>{money(total)}</strong>
            </div>
            <button type="button" className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg" onClick={onCheckout}>
              Proceed to checkout
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

// ------------------------------------------------------------
// StepRegistered
// ------------------------------------------------------------

function StepRegistered({ user }) {
  return (
    <div className="tp-step">
      <div className="tp-note tp-note--ok">
        <CheckCircle2 />
        <div>
          <strong>Registered customer</strong>
          <p>No OTP required.</p>
        </div>
      </div>

      <div className="tp-panel tp-details">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Mobile:</strong> {user.phoneNo}</p>
      </div>

      <p className="tp-muted">
        Registered checkout has not been connected yet because its order route
        and address response structure have not been provided.
      </p>
    </div>
  );
}

// ------------------------------------------------------------
// StepDetails
// ------------------------------------------------------------

function StepDetails({ form, onChange, onSendOtp, busy }) {
  return (
    <div className="tp-step">
      <h3>Contact details</h3>
      <p className="tp-muted">Enter your email and mobile number to continue.</p>

      <div className="tp-form-grid">
        <Field label="Email address" icon={<Mail size={16} />}>
          <input type="email" name="email" value={form.email} onChange={onChange} placeholder="your@email.com" />
        </Field>

        <Field label="Mobile number" icon={<Phone size={16} />}>
          <input type="tel" name="mobile" value={form.mobile} onChange={onChange} placeholder="10 digit mobile number" maxLength={10} />
        </Field>
      </div>

      <button type="button" className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg" onClick={onSendOtp} disabled={busy}>
        {busy ? <LoaderCircle className="tp-spin" /> : <ShieldCheck size={18} />}
        Send email OTP
      </button>
    </div>
  );
}

// ------------------------------------------------------------
// StepOtp
// ------------------------------------------------------------

function StepOtp({ form, onChange, onVerify, onBack, busy }) {
  return (
    <div className="tp-step">
      <h3>Verify your email</h3>
      <p className="tp-muted">Enter the OTP sent to {form.email}.</p>

      <input
        name="otp"
        value={form.otp}
        onChange={onChange}
        placeholder="Enter OTP"
        maxLength={6}
        inputMode="numeric"
        autoComplete="one-time-code"
        className="tp-input tp-input--otp"
      />

      <button
        type="button"
        className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg"
        onClick={onVerify}
        disabled={busy || !form.otp.trim()}
      >
        {busy ? <LoaderCircle className="tp-spin" /> : <ShieldCheck size={18} />}
        Verify OTP
      </button>

      <button type="button" className="tp-link-btn tp-link-btn--center" onClick={onBack}>
        Change email or mobile
      </button>
    </div>
  );
}

// ------------------------------------------------------------
// StepAddress
// ------------------------------------------------------------

function StepAddress({
  form, onChange, busy,
  customerType, guestAddresses, addressId, useNewAddress,
  onSelectAddress, onSubmit,
}) {
  const isExisting = customerType === "existing_guest";
  const showForm = !isExisting || useNewAddress || guestAddresses.length === 0;

  return (
    <div className="tp-step">
      <h3>Delivery details</h3>

      {isExisting && guestAddresses.length > 0 && (
        <div className="tp-saved">
          <p className="tp-saved__title">Select a saved address</p>

          {guestAddresses.map((address) => {
            const active = !useNewAddress && addressId === address._id;
            return (
              <button
                key={address._id}
                type="button"
                className={`tp-address ${active ? "is-active" : ""}`}
                onClick={() => onSelectAddress(address._id)}
              >
                <MapPin size={18} />
                <span className="tp-address__text">
                  <strong>{address.addressLine}</strong>
                  <small>
                    {address.city}, {address.district}, {address.state} - {address.pincode}
                  </small>
                </span>
                {active && <CheckCircle2 size={19} />}
              </button>
            );
          })}
        </div>
      )}

      <div className="tp-form-grid">
        <Field label="Full name">
          <input name="name" value={form.name} onChange={onChange} placeholder="Your name" />
        </Field>

        <Field label="Shop name (optional)">
          <input name="shopName" value={form.shopName} onChange={onChange} placeholder="Shop name" />
        </Field>
      </div>

      {showForm && (
        <div className="tp-form-stack">
          <Field label="Address">
            <textarea name="addressLine" value={form.addressLine} onChange={onChange} placeholder="Door number, street, area" rows={2} />
          </Field>

          <div className="tp-form-grid">
            <Field label="City">
              <input name="city" value={form.city} onChange={onChange} placeholder="City" />
            </Field>
            <Field label="District">
              <input name="district" value={form.district} onChange={onChange} placeholder="District" />
            </Field>
            <Field label="State">
              <input name="state" value={form.state} onChange={onChange} />
            </Field>
            <Field label="Pincode">
              <input name="pincode" value={form.pincode} onChange={onChange} placeholder="6 digit pincode" maxLength={6} inputMode="numeric" />
            </Field>
          </div>
        </div>
      )}

      <button type="button" className="tp-btn tp-btn--primary tp-btn--block tp-btn--lg" onClick={onSubmit} disabled={busy}>
        {busy ? <LoaderCircle className="tp-spin" /> : <ArrowRight size={18} />}
        Continue to WhatsApp order
      </button>
    </div>
  );
}

// ------------------------------------------------------------
// CheckoutModal
// ------------------------------------------------------------

function CheckoutModal({ checkout, user, cartCount, total }) {
  const {
    open, step, setStep, busy, error, form, updateForm,
    customerType, guestAddresses, addressId, useNewAddress,
    closeCheckout, sendOtp, verifyOtp, selectAddress, submitGuestCheckout,
  } = checkout;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && closeCheckout();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeCheckout]);

  if (!open) return null;

  return (
    <div className="tp-overlay tp-overlay--center" onClick={closeCheckout}>
      <div
        className="tp-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Checkout"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tp-modal__head">
          <div>
            <p>Thirupathi Agencies</p>
            <h2>Checkout</h2>
          </div>
          <button type="button" className="tp-icon-btn tp-icon-btn--light" onClick={closeCheckout} aria-label="Close checkout">
            <X />
          </button>
        </div>

        <div className="tp-modal__body">
          <div className="tp-summary">
            <div>
              <span>Order total</span>
              <strong>{money(total)}</strong>
            </div>
            <div className="tp-summary__right">
              <span>{cartCount} {cartCount === 1 ? "item" : "items"}</span>
              <span>WhatsApp order</span>
            </div>
          </div>

          {error && <div className="tp-alert tp-alert--error" role="alert">{error}</div>}

          {user && step === "registered" && <StepRegistered user={user} />}

          {!user && step === "details" && (
            <StepDetails form={form} onChange={updateForm} onSendOtp={sendOtp} busy={busy} />
          )}

          {!user && step === "otp" && (
            <StepOtp
              form={form}
              onChange={updateForm}
              onVerify={verifyOtp}
              onBack={() => setStep("details")}
              busy={busy}
            />
          )}

          {!user && step === "address" && (
            <StepAddress
              form={form}
              onChange={updateForm}
              busy={busy}
              customerType={customerType}
              guestAddresses={guestAddresses}
              addressId={addressId}
              useNewAddress={useNewAddress}
              onSelectAddress={selectAddress}
              onSubmit={submitGuestCheckout}
            />
          )}

          <p className="tp-footnote">
            Your order is created with pending status. Confirm it by sending the
            pre-filled WhatsApp message. No payment is collected on this screen.
          </p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// Toast
// ------------------------------------------------------------

function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="tp-toast" role="status">
      <CheckCircle2 size={17} />
      {message}
    </div>
  );
}

function OfferMarquee({ products }) {
  if (!products.length) return null;

  return (
    <div className="tp-offer-marquee">
      <div className="tp-offer-marquee__track">
        {[...products, ...products].map((product, index) => (
          <span key={`${product._id}-${index}`}>
            🔥 SPECIAL OFFER: {product.productName}
            {" "}ONLY {money(product.offerPrice)}
            {" "}• SAVE {Math.round(
              ((product.price - product.offerPrice) /
                product.price) * 100
            )}% •
          </span>
        ))}
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// PRODUCTS PAGE (main)
// Header and Footer come from your site layout, not from this file.
// The cart is global: the Header reads it from CartProvider too.
// ------------------------------------------------------------

export default function Products({ user = null }) {
  // PRODUCTS
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productError, setProductError] = useState("");

  // FILTERS
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [stockFilter, setStockFilter] = useState(DEFAULT_STOCK);
  const [filterOpen, setFilterOpen] = useState(false);
  const productsRef = useRef(null);

useEffect(() => {
  const canonicalUrl = "https://thirupathiagencies.store/";

  // SEO Title
  const pageTitle =
    "FMCG Wholesaler in Madurai | MUGI, RKG Ghee, Masbadam & More - Thirupathi Agencies";

  // SEO Description
  const pageDescription =
    "Explore Thirupathi Agencies, a trusted FMCG wholesaler and food products distributor in Madurai. Wholesale supplier of MUGI, RKG Ghee, Masbadam, Arusuvai Masala, Koyas and Arasi Herbal Products for retailers and businesses.";

  // Dynamic Product Keywords from API
  const productKeywords = products
    .flatMap((product) => [
      product?.brand,
      product?.productName,
    ])
    .filter(Boolean);

  // SEO Keywords
  const keywords = [
    // General FMCG Keywords
    "FMCG Wholesaler Madurai",
    "FMCG Wholesale Madurai",
    "FMCG Wholesale Dealer Madurai",
    "FMCG Distributor Madurai",
    "FMCG Products Supplier Madurai",
    "Food Products Wholesaler Madurai",
    "Food Products Wholesale Madurai",
    "Food Products Distributor Madurai",
    "Food Products Supplier Madurai",
    "Bulk Food Products Supplier Madurai",
    "Grocery Wholesaler Madurai",
    "Grocery Wholesale Supplier Madurai",
    "Retail Grocery Supplier Madurai",
    "Wholesale Food Items Madurai",

    // MUGI Products
    "MUGI Wholesaler Madurai",
    "MUGI Wholesale Madurai",
    "MUGI Wholesale Dealer Madurai",
    "MUGI Dealer Madurai",
    "MUGI Distributor Madurai",
    "MUGI Products Supplier Madurai",

    // RKG Ghee
    "RKG Wholesaler Madurai",
    "RKG Ghee Wholesaler Madurai",
    "RKG Ghee Wholesale Madurai",
    "RKG Ghee Wholesale Dealer Madurai",
    "RKG Ghee Dealer Madurai",
    "RKG Ghee Distributor Madurai",
    "RKG Ghee Supplier Madurai",

    // Masbadam
    "Masbadam Wholesaler Madurai",
    "Masbadam Wholesale Madurai",
    "Masbadam Wholesale Dealer Madurai",
    "Masbadam Dealer Madurai",
    "Masbadam Distributor Madurai",
    "Masbadam Supplier Madurai",

    // Arusuvai Masala
    "Arusuvai Masala Wholesaler Madurai",
    "Arusuvai Masala Wholesale Madurai",
    "Arusuvai Masala Wholesale Dealer Madurai",
    "Arusuvai Masala Dealer Madurai",
    "Arusuvai Masala Distributor Madurai",
    "Arusuvai Masala Supplier Madurai",

    // Koyas Products
    "Koyas Wholesaler Madurai",
    "Koyas Wholesale Madurai",
    "Koyas Wholesale Dealer Madurai",
    "Koyas Dealer Madurai",
    "Koyas Distributor Madurai",
    "Koyas Products Supplier Madurai",

    // Arasi Herbal Products
    "Arasi Herbal Products Wholesaler Madurai",
    "Arasi Herbal Products Wholesale Madurai",
    "Arasi Herbal Products Wholesale Dealer Madurai",
    "Arasi Herbal Products Dealer Madurai",
    "Arasi Herbal Products Distributor Madurai",
    "Arasi Herbal Products Supplier Madurai",

    // Business Keywords
    "Thirupathi Agencies Madurai",
    "Thirupathi Agencies FMCG Distributor",
    "Thirupathi Agencies Wholesale Supplier",
    "Food Products Distribution Madurai",
    "Wholesale Grocery Products Madurai",

    // Dynamic Products
    ...productKeywords,
  ];

  // Reusable Meta Tag Function
  const setMeta = (attribute, key, content) => {
    let element = document.querySelector(
      `meta[${attribute}="${key}"]`
    );

    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }

    element.setAttribute("content", content);
  };

  // Page Title
  document.title = pageTitle;

  // Standard Meta Tags
  setMeta("name", "description", pageDescription);
  setMeta(
    "name",
    "keywords",
    [...new Set(keywords)].join(", ")
  );
  setMeta("name", "robots", "index, follow");
  setMeta("name", "author", "Thirupathi Agencies");

  // Open Graph Metadata
  setMeta("property", "og:title", pageTitle);
  setMeta("property", "og:description", pageDescription);
  setMeta("property", "og:url", canonicalUrl);
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", "THIRUPATHI AGENCIES");

  // Canonical URL
  let canonical = document.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", canonicalUrl);

  // Homepage Structured Data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Thirupathi Agencies - FMCG Products",
    url: canonicalUrl,
    description: pageDescription,

    isPartOf: {
      "@type": "WebSite",
      name: "THIRUPATHI AGENCIES",
      url: canonicalUrl,
    },

    about: [
      "FMCG Wholesale",
      "Food Products Distribution",
      "Grocery Wholesale Supply",
      "Retailer Product Supply",
      "MUGI Products",
      "RKG Ghee",
      "Masbadam",
      "Arusuvai Masala",
      "Koyas Products",
      "Arasi Herbal Products",
    ],

    mainEntity: {
      "@type": "ItemList",
      name: "Thirupathi Agencies Product Catalogue",
      numberOfItems: products.length,

      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.productName,
      })),
    },
  };

  let schemaScript = document.querySelector(
    'script[type="application/ld+json"][data-page="home"]'
  );

  if (!schemaScript) {
    schemaScript = document.createElement("script");
    schemaScript.type = "application/ld+json";
    schemaScript.dataset.page = "home";
    document.head.appendChild(schemaScript);
  }

  schemaScript.textContent = JSON.stringify(structuredData);

}, [products]);

  const filterCount =
    (sort !== DEFAULT_SORT ? 1 : 0) + (stockFilter !== DEFAULT_STOCK ? 1 : 0);
  const hasFilters = filterCount > 0 || search.trim() !== "";

  const resetFilters = useCallback(() => {
    setSort(DEFAULT_SORT);
    setStockFilter(DEFAULT_STOCK);
  }, []);

  const resetAll = useCallback(() => {
    resetFilters();
    setSearch("");
  }, [resetFilters]);

  // Close the sheet; if the user had scrolled down the list,
  // bring them back to the top of the results.
  const closeFilters = useCallback(() => {
    setFilterOpen(false);
    window.requestAnimationFrame(() => {
      const el = productsRef.current;
      if (el && el.getBoundingClientRect().top < 0) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }, []);

  // TOAST
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  // GLOBAL CART
  const cart = useCartContext();

  const handleAdd = (product) => {
    const status = cart.add(product);
    if (status === "added") showToast(`${product.productName} added to cart`);
    if (status === "limit") showToast(`Only ${product.qty} available for ${product.productName}`);
  };

  // CHECKOUT
  const checkout = useGuestCheckout({
    user,
    cart: cart.items,
    onOrderCreated: () => {
      cart.clear();
      showToast("Your order has been created.");
    },
  });

  const handleCheckout = () => {
    cart.closeCart();
    checkout.openCheckout();
  };

  // FETCH
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setProductError("");

      const { data } = await getAllProducts();
      if (!data.success) throw new Error(data.message || "Unable to load products");

      setProducts(data.products || []);
      const productList = data.products || [];

console.table(
  productList.map((p) => ({
    name: p.productName,
    isOffer: p.isOffer,
    offerPrice: p.offerPrice,
    price: p.price,
  }))
);

setProducts(productList);
    } catch (err) {
      setProductError(errorMessage(err, "Unable to load products"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
const offerProducts = useMemo(
  () => getOfferProducts(products),
  [products]
);
  // FILTER + SORT
  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    let result = products.filter((p) =>
      `${p.productName} ${p.productCode}`.toLowerCase().includes(term)
    );

    if (stockFilter === "available") result = result.filter((p) => p.qty > 0);
    if (stockFilter === "out") result = result.filter((p) => p.qty <= 0);

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "latest") {
      result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }

    return result;
  }, [products, search, sort, stockFilter]);

  return (
    <div className="tp-page">
      <OfferMarquee products={offerProducts} />
      <Hero products={products} loading={loading} />
{offerProducts.length > 0 && (
  <section className="tp-container tp-offers">
    <div className="tp-offers__heading">
      <div>
        <span>LIMITED TIME DEALS</span>
        <h2>Special Offers</h2>
        <p>Grab the best deals on selected products.</p>
      </div>
    </div>

    <ProductGrid
      products={offerProducts}
      cart={cart.items}
      loading={loading}
      error=""
      hasFilters={false}
      onRetry={fetchProducts}
      onReset={resetAll}
      onAdd={handleAdd}
      onUpdateQty={cart.updateQty}
      onRemove={cart.remove}
    />
  </section>
)}
      <main id="products" ref={productsRef} className="tp-container tp-products">
        <Toolbar
          search={search} onSearch={setSearch}
          sort={sort} onSort={setSort}
          stockFilter={stockFilter} onStockFilter={setStockFilter}
          resultCount={filteredProducts.length}
        />

        <ProductGrid
          products={filteredProducts}
          cart={cart.items}
          loading={loading}
          error={productError}
          hasFilters={hasFilters}
          onRetry={fetchProducts}
          onReset={resetAll}
          onAdd={handleAdd}
          onUpdateQty={cart.updateQty}
          onRemove={cart.remove}
        />
      </main>

      <MobileDock
        filterCount={filterCount}
        onOpenFilters={() => setFilterOpen(true)}
        cartCount={cart.count}
        cartTotal={cart.total}
        onOpenCart={cart.openCart}
      />

      <FilterSheet
        open={filterOpen}
        onClose={closeFilters}
        sort={sort} onSort={setSort}
        stockFilter={stockFilter} onStockFilter={setStockFilter}
        resultCount={filteredProducts.length}
        onReset={resetFilters}
      />

      <CartDrawer
        open={cart.cartOpen}
        onClose={cart.closeCart}
        items={cart.items}
        count={cart.count}
        total={cart.total}
        onUpdateQty={cart.updateQty}
        onRemove={cart.remove}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        checkout={checkout}
        user={user}
        cartCount={cart.count}
        total={cart.total}
      />

      <Toast message={toast} />
    </div>
  );
}