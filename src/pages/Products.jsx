// import React, { useEffect, useMemo, useState } from "react";
// import PageHero from "../components/PageHero";
// import ProductCard from "../components/ProductCard";
// import { categories, products } from "../data/products";

// export default function Products() {
//   const [cat, setCat] = useState("All");
//   const [query, setQuery] = useState("");

//   useEffect(() => {
//     const canonicalUrl = "https://thirupathiagencies.store/products";
//     const description =
//       "Explore food products and everyday essentials from Thirupathi Agencies in Madurai, including RKG Arusuvai Masala and Masbadam. Backed by 10+ years of distribution experience.";

//     document.title =
//       "Food Products in Madurai | RKG Arusuvai Masala & Masbadam | Thirupathi Agencies";

//     let metaDescription = document.querySelector(
//       'meta[name="description"]'
//     );

//     if (!metaDescription) {
//       metaDescription = document.createElement("meta");
//       metaDescription.setAttribute("name", "description");
//       document.head.appendChild(metaDescription);
//     }

//     metaDescription.setAttribute("content", description);

//     let canonical = document.querySelector('link[rel="canonical"]');

//     if (!canonical) {
//       canonical = document.createElement("link");
//       canonical.setAttribute("rel", "canonical");
//       document.head.appendChild(canonical);
//     }

//     canonical.setAttribute("href", canonicalUrl);
//   }, []);

//   const filtered = useMemo(
//     () =>
//       products.filter(
//         (p) =>
//           (cat === "All" || p.category === cat) &&
//           `${p.brand} ${p.name} ${p.category}`
//             .toLowerCase()
//             .includes(query.toLowerCase()),
//       ),
//     [cat, query],
//   );

//   return (
//     <>
//       <PageHero
//         eyebrow="THIRUPATHI AGENCIES · MADURAI"
//         title="Products for"
//         accent="everyday demand."
//         text="Explore our food products and everyday essentials for retailers and businesses across Madurai. Our catalogue includes RKG Arusuvai Masala, Masbadam and a range of trusted brands, supported by 10+ years of distribution experience."
//         image={products[60].image}
//       />

//       <section className="catalogue">
//         <div className="catalogue-head">
//           <div>
//             <p className="eyebrow">FOOD PRODUCTS & BRAND CATALOGUE · MADURAI</p>
//             <h2>
//               Explore the <i>range.</i>
//             </h2>
//             <p>
//               Thirupathi Agencies connects businesses in Madurai with food
//               products and everyday essentials, including RKG Arusuvai Masala
//               and Masbadam. Contact us for product details and availability.
//             </p>
//           </div>

//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search products or brands…"
//             aria-label="Search products or brands"
//           />
//         </div>

//         <div className="filters">
//           {categories.map((c) => (
//             <button
//               key={c}
//               className={cat === c ? "selected" : ""}
//               onClick={() => setCat(c)}
//             >
//               {c}
//             </button>
//           ))}
//         </div>

//         <div className="product-grid">
//           {filtered.map((p, i) => (
//             <ProductCard product={p} index={i} key={p.id} />
//           ))}
//         </div>

//         <div className="catalogue-note">
//           <strong>Catalogue note</strong>
//           <span>
//             Pack sizes and availability can vary by market. Product imagery is
//             sourced from the respective brand/store references where confidently
//             verified. For current product availability in Madurai, please
//             contact Thirupathi Agencies.
//           </span>
//         </div>
//       </section>
//     </>
//   );
// }
import React, { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  MoveRight,
  Package,
  Store,
  Truck,
  ShieldCheck,
} from "lucide-react";

const brands = [
  {
    id: "rkg",
    name: "RKG GHEE",
    category: "Pure Ghee & Dairy Products",
    description:
      "Quality ghee products for everyday cooking, sweets and traditional food preparation.",
    image:
      "https://res.cloudinary.com/gtqzljit/image/upload/v1794284819/cow_ghee_jar.webp",
    products: ["Cow Ghee", "Ghee Sachets", "Ghee Pouch", "Ghee Tin"],
    number: "01",
  },
  {
    id: "arusuvai",
    name: "ARUSUVAI MASALA",
    category: "Spices & Masala Products",
    description:
      "A wide range of traditional masala powders and ready-to-cook mixes for delicious meals.",
    image:
      "https://res.cloudinary.com/gtqzljit/image/upload/v1794284204/Biryani-Masalala-pic2.jpg",
    products: [
      "Biryani Masala",
      "Chicken Masala",
      "Sambar Powder",
      "Rasam Powder",
    ],
    number: "02",
  },
  {
    id: "masbadam",
    name: "MASBADAM",
    category: "Instant Drink Mixes",
    description:
      "Delicious badam and instant drink mixes for refreshing everyday moments.",
    image:
      "https://res.cloudinary.com/gtqzljit/image/upload/v1790737084/badam-mix-200g-pack.jpg",
    products: ["Badam Mix", "Kesar Pista Mix", "Rose Drink Mix"],
    number: "03",
  },
  {
    id: "mugi",
    name: "MUGI",
    category: "Homecare Products",
    description:
      "Everyday homecare essentials designed to make cleaning simple and convenient.",
    image:
      "https://www.mugionline.com/cdn/shop/files/mugi_ultra_liquid_detergent_2l_pouch_F.png?v=1774340695&width=1000",
    products: ["Liquid Detergent", "Mila Matic", "Detergent Products"],
    number: "04",
  },
  {
    id: "mas",
    name: "MAS",
    category: "Food & Beverage Products",
    description:
      "A selection of convenient food mixes and instant beverage products.",
    image:
      "https://res.cloudinary.com/gtqzljit/image/upload/v1790931406/24.png",
    products: ["Kesar Pista Mix", "Gulab Jamun Mix", "Rose Mix"],
    number: "05",
  },
  {
    id: "koyas",
    name: "KOYA'S",
    category: "Agarbathi & Fragrance Products",
    description:
      "A variety of incense sticks, cones and fragrance products for everyday use.",
    image:
      "https://www.koyasgroup.com/cdn/shop/products/Chandan_Sandalwood_Incense_Sticks.jpg?v=1758958608",
    products: ["Incense Sticks", "XLNC Cones", "Sambrani Products"],
    number: "06",
  },
  {
    id: "one-to-three",
    name: "1 TO 3",
    category: "Noodles & Pasta",
    description:
      "Tasty noodles and pasta products for quick and convenient meals.",
    image:
      "https://res.cloudinary.com/gtqzljit/image/upload/v1790931517/28.jpg",
    products: ["Tee Boom Baa Noodles", "Chatpat Noodles", "Pasta"],
    number: "07",
  },
];

const Products = () => {
  const location = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Every time user navigates to Products page, move to top
  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  // Scroll-to-top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // SEO
  useEffect(() => {
    document.title =
      "Our Brands & Products | Thirupathi Agencies Madurai";

    const description =
      "Explore trusted FMCG brands distributed by Thirupathi Agencies in Madurai, including RKG Ghee, Arusuvai Masala, MASBADAM, MUGI, MAS, Koya's and 1 to 3.";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }

    metaDescription.content = description;

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = "https://thirupathiagencies.store/products";
  }, []);

  const scrollToBrands = () => {
    document.getElementById("brand-collection")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="ta-products">
      <style>{`
        .ta-products {
          --ink: #173526;
          --deep: #0e261c;
          --paper: #f5f1e7;
          --paper-2: #ece6d6;
          --cream: #fffaf0;
          --gold: #b58b3c;
          --gold-soft: #d8bf84;
          --line: rgba(23, 53, 38, 0.16);
          --muted: #687066;

          background: var(--paper);
          color: var(--ink);
          font-family: inherit;
          overflow: hidden;
        }

        .ta-products * {
          box-sizing: border-box;
        }

        .ta-container {
          width: min(1200px, calc(100% - 48px));
          margin: 0 auto;
        }

        .ta-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: var(--gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .ta-eyebrow::before {
          content: "";
          width: 28px;
          height: 1px;
          background: var(--gold);
        }

        /* HERO */

        .ta-hero {
          min-height: 650px;
          position: relative;
          display: flex;
          align-items: center;
          background: var(--deep);
          color: var(--cream);
          overflow: hidden;
          isolation: isolate;
        }

        .ta-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              circle at 75% 45%,
              rgba(181, 139, 60, 0.18),
              transparent 35%
            ),
            linear-gradient(
              90deg,
              rgba(14, 38, 28, 1) 0%,
              rgba(14, 38, 28, 0.96) 43%,
              rgba(14, 38, 28, 0.35) 100%
            );
          z-index: 1;
        }

        .ta-hero-image {
          position: absolute;
          right: 5%;
          top: 50%;
          transform: translateY(-50%);
          width: min(48%, 580px);
          height: 85%;
          object-fit: contain;
          opacity: 0.9;
          filter: drop-shadow(0 25px 40px rgba(0,0,0,0.25));
        }

        .ta-hero-content {
          position: relative;
          z-index: 2;
          max-width: 680px;
          padding: 100px 0;
        }

        .ta-hero .ta-eyebrow {
          color: var(--gold-soft);
        }

        .ta-hero h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(48px, 7vw, 88px);
          line-height: 1.04;
          font-weight: 400;
          letter-spacing: -3px;
          margin: 30px 0 24px;
        }

        .ta-hero h1 span {
          color: var(--gold-soft);
          font-style: italic;
        }

        .ta-hero-description {
          max-width: 510px;
          color: rgba(255,250,240,0.72);
          font-size: 15px;
          line-height: 1.9;
        }

        .ta-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 38px;
        }

        .ta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 52px;
          padding: 0 24px;
          border: 1px solid var(--gold);
          background: var(--gold);
          color: var(--deep);
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          transition: 0.3s ease;
          cursor: pointer;
        }

        .ta-button:hover {
          background: var(--gold-soft);
          border-color: var(--gold-soft);
          transform: translateY(-3px);
        }

        .ta-button-outline {
          background: transparent;
          color: var(--cream);
          border-color: rgba(255,250,240,0.4);
        }

        .ta-button-outline:hover {
          color: var(--deep);
        }

        .ta-hero-bottom {
          position: absolute;
          z-index: 2;
          bottom: 32px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: rgba(255,250,240,0.5);
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        /* INTRO */

        .ta-intro {
          padding: 115px 0 85px;
          text-align: center;
        }

        .ta-intro h2 {
          max-width: 800px;
          margin: 24px auto;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(36px, 5vw, 62px);
          line-height: 1.15;
          font-weight: 400;
          letter-spacing: -1.5px;
        }

        .ta-intro h2 span {
          color: var(--gold);
          font-style: italic;
        }

        .ta-intro p {
          max-width: 650px;
          margin: 0 auto;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
        }

        /* BRANDS */

        .ta-brand-section {
          padding: 35px 0 120px;
        }

        .ta-section-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 38px;
        }

        .ta-section-heading h2 {
          margin: 15px 0 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(36px, 5vw, 54px);
          font-weight: 400;
        }

        .ta-section-heading p {
          max-width: 320px;
          margin: 0;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.8;
        }

        .ta-brand-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
        }

        .ta-brand-card {
          position: relative;
          min-height: 480px;
          overflow: hidden;
          background: var(--deep);
          color: var(--cream);
          isolation: isolate;
        }

        .ta-brand-card::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            0deg,
            rgba(8, 24, 17, 0.98) 0%,
            rgba(8, 24, 17, 0.72) 40%,
            rgba(8, 24, 17, 0.05) 100%
          );
        }

        .ta-brand-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 45px;
          z-index: -2;
          transition: transform 0.7s ease;
        }

        .ta-brand-card:hover .ta-brand-image {
          transform: scale(1.07);
        }

        .ta-brand-number {
          position: absolute;
          top: 26px;
          left: 28px;
          color: var(--gold-soft);
          font-size: 11px;
          letter-spacing: 2px;
        }

        .ta-brand-content {
          position: absolute;
          left: 32px;
          right: 32px;
          bottom: 32px;
        }

        .ta-brand-category {
          color: var(--gold-soft);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .ta-brand-content h3 {
          margin: 12px 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 400;
          letter-spacing: -1px;
        }

        .ta-brand-content p {
          max-width: 430px;
          color: rgba(255,250,240,0.76);
          font-size: 13px;
          line-height: 1.8;
        }

        .ta-product-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 18px;
        }

        .ta-product-tags span {
          padding: 7px 10px;
          border: 1px solid rgba(255,250,240,0.3);
          color: rgba(255,250,240,0.85);
          font-size: 10px;
          letter-spacing: 0.5px;
        }

        /* DISTRIBUTION */

        .ta-distribution {
          position: relative;
          padding: 110px 0;
          background: var(--paper-2);
        }

        .ta-distribution-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .ta-distribution h2 {
          margin: 22px 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(38px, 5vw, 58px);
          line-height: 1.12;
          font-weight: 400;
        }

        .ta-distribution h2 span {
          color: var(--gold);
          font-style: italic;
        }

        .ta-distribution-description {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .ta-benefits {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          margin-top: 35px;
        }

        .ta-benefit {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }

        .ta-benefit-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: var(--cream);
          color: var(--gold);
        }

        .ta-benefit h4 {
          margin: 2px 0 7px;
          font-size: 13px;
        }

        .ta-benefit p {
          margin: 0;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.7;
        }

        .ta-distribution-visual {
          position: relative;
          min-height: 480px;
          background: var(--deep);
          overflow: hidden;
        }

        .ta-distribution-visual img {
          width: 100%;
          height: 480px;
          object-fit: contain;
          padding: 30px;
        }

        .ta-visual-caption {
          position: absolute;
          left: 24px;
          bottom: 24px;
          color: var(--cream);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 22px;
        }

        /* CTA */

        .ta-contact {
          padding: 110px 24px;
          background: var(--deep);
          color: var(--cream);
          text-align: center;
        }

        .ta-contact h2 {
          max-width: 750px;
          margin: 25px auto;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(38px, 6vw, 68px);
          line-height: 1.1;
          font-weight: 400;
        }

        .ta-contact h2 span {
          color: var(--gold-soft);
          font-style: italic;
        }

        .ta-contact p {
          max-width: 550px;
          margin: 0 auto;
          color: rgba(255,250,240,0.65);
          font-size: 14px;
          line-height: 1.8;
        }

        .ta-contact .ta-button {
          margin-top: 35px;
        }

        /* SCROLL TO TOP */

        .ta-scroll-top {
          position: fixed;
          z-index: 9999;
          right: 28px;
          bottom: 28px;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border: 1px solid var(--gold);
          background: var(--deep);
          color: var(--gold-soft);
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(0,0,0,0.18);
          transition: all 0.3s ease;
        }

        .ta-scroll-top:hover {
          background: var(--gold);
          color: var(--deep);
          transform: translateY(-4px);
        }

        /* RESPONSIVE */

        @media (max-width: 768px) {
          .ta-container {
            width: min(100% - 36px, 600px);
          }

          .ta-hero {
            min-height: 720px;
            align-items: flex-start;
          }

          .ta-hero-content {
            padding: 95px 0 280px;
          }

          .ta-hero h1 {
            font-size: clamp(48px, 13vw, 68px);
            letter-spacing: -2px;
          }

          .ta-hero-image {
            width: 90%;
            height: 310px;
            top: auto;
            bottom: 40px;
            right: 5%;
            transform: none;
          }

          .ta-hero-bottom {
            bottom: 15px;
            font-size: 8px;
          }

          .ta-intro {
            padding: 80px 0 60px;
          }

          .ta-brand-section {
            padding: 20px 0 75px;
          }

          .ta-section-heading {
            display: block;
          }

          .ta-section-heading p {
            margin-top: 15px;
          }

          .ta-brand-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .ta-brand-card {
            min-height: 440px;
          }

          .ta-brand-image {
            padding: 35px;
          }

          .ta-brand-content {
            left: 22px;
            right: 22px;
            bottom: 24px;
          }

          .ta-distribution {
            padding: 75px 0;
          }

          .ta-distribution-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .ta-distribution-visual {
            min-height: 350px;
          }

          .ta-distribution-visual img {
            height: 350px;
          }

          .ta-benefits {
            gap: 20px 12px;
          }

          .ta-contact {
            padding: 80px 20px;
          }

          .ta-scroll-top {
            right: 18px;
            bottom: 18px;
            width: 44px;
            height: 44px;
          }
        }

        @media (max-width: 400px) {
          .ta-benefits {
            grid-template-columns: 1fr;
          }

          .ta-brand-card {
            min-height: 420px;
          }

          .ta-hero-bottom span:last-child {
            display: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="ta-hero">
        <img
          className="ta-hero-image"
          src="https://res.cloudinary.com/gtqzljit/image/upload/v1794284819/cow_ghee_jar.webp"
          alt="RKG Cow Ghee"
        />

        <div className="ta-container">
          <motion.div
            className="ta-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="ta-eyebrow">
              Thirupathi Agencies · Madurai
            </div>

            <h1>
              Trusted Brands.
              <br />
              <span>Quality Products.</span>
            </h1>

            <p className="ta-hero-description">
              Discover a carefully selected range of FMCG brands and
              everyday essentials. We bring trusted products closer
              to retailers, supermarkets and businesses across Madurai.
            </p>

            <div className="ta-hero-actions">
              <button
                className="ta-button"
                onClick={scrollToBrands}
              >
                Explore Our Brands <ArrowDown size={15} />
              </button>

              <a
                href="https://wa.me/919790448985"
                target="_blank"
                rel="noreferrer"
                className="ta-button ta-button-outline"
              >
                Contact Us <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="ta-container ta-hero-bottom">
          <span>Our Brand Collection</span>
          <span>FMCG Distribution · Since 10+ Years</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="ta-intro">
        <div className="ta-container">
          <div className="ta-eyebrow">Our Brand Portfolio</div>

          <h2>
            Everyday essentials,
            <br />
            <span>trusted by businesses.</span>
          </h2>

          <p>
            From food products and spices to homecare and everyday
            essentials, our brand portfolio is selected to support
            the changing needs of retailers and customers.
          </p>
        </div>
      </section>

      {/* BRAND COLLECTION */}
      <section
        className="ta-brand-section"
        id="brand-collection"
      >
        <div className="ta-container">
          <div className="ta-section-heading">
            <div>
              <div className="ta-eyebrow">Explore The Collection</div>
              <h2>Brands we distribute.</h2>
            </div>

            <p>
              Explore our trusted brand partners and their product
              categories, available through Thirupathi Agencies.
            </p>
          </div>

          <div className="ta-brand-grid">
            {brands.map((brand, index) => (
              <motion.article
                className="ta-brand-card"
                key={brand.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.12,
                }}
              >
                <img
                  className="ta-brand-image"
                  src={brand.image}
                  alt={`${brand.name} products`}
                  loading="lazy"
                />

                <span className="ta-brand-number">
                  {brand.number} / 07
                </span>

                <div className="ta-brand-content">
                  <div className="ta-brand-category">
                    {brand.category}
                  </div>

                  <h3>{brand.name}</h3>

                  <p>{brand.description}</p>

                  <div className="ta-product-tags">
                    {brand.products.map((product) => (
                      <span key={product}>{product}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* DISTRIBUTION */}
      <section className="ta-distribution">
        <div className="ta-container ta-distribution-grid">
          <div>
            <div className="ta-eyebrow">
              Why Thirupathi Agencies
            </div>

            <h2>
              Connecting trusted brands
              <br />
              <span>with local businesses.</span>
            </h2>

            <p className="ta-distribution-description">
              With over 10 years of experience in FMCG distribution,
              Thirupathi Agencies focuses on dependable supply and
              building lasting relationships with retailers,
              supermarkets and business partners.
            </p>

            <div className="ta-benefits">
              <div className="ta-benefit">
                <div className="ta-benefit-icon">
                  <Package size={20} />
                </div>
                <div>
                  <h4>Wide Product Range</h4>
                  <p>Multiple categories and trusted brands.</p>
                </div>
              </div>

              <div className="ta-benefit">
                <div className="ta-benefit-icon">
                  <Truck size={20} />
                </div>
                <div>
                  <h4>Reliable Supply</h4>
                  <p>Focused on dependable product availability.</p>
                </div>
              </div>

              <div className="ta-benefit">
                <div className="ta-benefit-icon">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4>Trusted Experience</h4>
                  <p>More than 10 years in FMCG distribution.</p>
                </div>
              </div>

              <div className="ta-benefit">
                <div className="ta-benefit-icon">
                  <Store size={20} />
                </div>
                <div>
                  <h4>Business Support</h4>
                  <p>Serving retailers and supermarkets.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="ta-distribution-visual">
            <img
              src="https://res.cloudinary.com/gtqzljit/image/upload/v1790931517/28.jpg"
              alt="1 to 3 noodles product"
              loading="lazy"
            />

            <div className="ta-visual-caption">
              Quality products. Reliable distribution.
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="ta-contact">
        <div className="ta-eyebrow">
          Let's Work Together
        </div>

        <h2>
          Looking for a reliable
          <br />
          <span>FMCG supply partner?</span>
        </h2>

        <p>
          Connect with Thirupathi Agencies for product enquiries,
          wholesale supply and business opportunities in Madurai.
        </p>

        <a
          href="https://wa.me/919790448985"
          target="_blank"
          rel="noreferrer"
          className="ta-button"
        >
          Get In Touch <MoveRight size={16} />
        </a>
      </section>

      {/* SCROLL TO TOP */}
      {showScrollTop && (
        <motion.button
          className="ta-scroll-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </div>
  );
};

export default Products;