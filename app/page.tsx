"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Scissors,
  Sparkles,
  Waves,
  X,
  Droplets,
  Phone,
  Clock,
  Star,
} from "lucide-react";

const whatsapp =
  "https://wa.me/6597164488?text=Hello%20Bloom%20Hair%20Place%2C%20I%20would%20like%20to%20enquire%20about%20a%20hair%20appointment.";
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=446+Hougang+Avenue+8+%23B1-1635+Singapore+530446";
const googleReviews =
  "https://www.google.com/maps/search/?api=1&query=Bloom+Hair+Place+446+Hougang+Avenue+8+Singapore+530446";
const services = [
  {
    icon: Scissors,
    title: "Cut & Styling",
    text: "Precision cuts and personalised styling that complement you.",
  },
  {
    icon: Sparkles,
    title: "Colour & Highlights",
    text: "Beautiful, multidimensional colours tailored to your unique style.",
  },
  {
    icon: Waves,
    title: "Perm & Rebonding",
    text: "Natural-looking volume or sleek, smooth results that last.",
  },
  {
    icon: Droplets,
    title: "Hair & Scalp Care",
    text: "Nourishing treatments for healthier hair and a balanced scalp.",
  },
];
const prices = [
  ["Haircut", "$18", Scissors],
  ["Full Colour", "$68", Sparkles],
  ["Cold Perm", "$68", Waves],
  ["Keratin Treatment", "$188", Droplets],
] as const;
const priceGroups = [
  {
    title: "Cut",
    rows: [
      ["Haircut", "$18", "$28", "$38"],
      ["Wash & Cut", "$28", "$38", "$48"],
      ["Kid Cut Below 12", "$10", "—", "—"],
      ["Fringe Cut", "$8", "—", "—"],
      ["Senior Haircut", "$12", "$16", "$20"],
      ["Senior Wash & Cut", "$18", "$22", "$28"],
    ],
  },
  {
    title: "Colour",
    rows: [
      ["Regrowth", "$58", "—", "—"],
      ["Full Colour", "$68", "$88", "$108"],
      ["Premium Colour", "$88", "$108", "$128"],
      ["Highlight", "$88", "$108", "$128"],
      ["Bleaching", "$68", "$88", "$108"],
    ],
  },
  {
    title: "Hair Treatment",
    rows: [
      ["Bloom Hydration", "$68", "$88", "$108"],
      ["Bloom Luxe Repair", "$88", "$128", "$148"],
      ["Hair & Scalp Relax", "$108", "$128", "$148"],
      ["Keratin", "$188", "$208", "$228"],
    ],
  },
  {
    title: "Perm & Rebonding",
    rows: [
      ["Cold Perm", "$68", "$88", "$108"],
      ["Hot Perm", "—", "$188", "$208"],
      ["Soft Rebonding", "$168", "$188", "$208"],
      ["Fringe Rebond", "$68", "—", "—"],
      ["Texture Frizz Control", "$188", "$208", "$228"],
    ],
  },
];

const reviews = [
  {
    name: "Shawna Siau",
    meta: "4 reviews · 5 photos",
    date: "6 months ago",
    text: "Clean and comfortable environment. Hair stylist was able to recommend suitable hair cut style, satisfied with the outcome! Will visit again! Salon opened 5mth ago in Hougang/ Buangkok area and accept cdc!",
    tags: ["Hairstyling", "Haircut"],
  },
  {
    name: "Grace H",
    meta: "Local Guide · 35 reviews · 49 photos",
    date: "3 weeks ago",
    text: "I had a very enjoyable cut & color experience here :) Bloom is a quaint and charming little place tucked away in the basement bomb shelter of a hdb block—quite a rare feature only found in a small number of older heartland estates as I’m told. Daniel, who runs the place, is clearly passionate about hairdressing and is patient and gentle in his craft. Very glad I trusted him to recommend a new hairstyle for me—wasn’t sure about a fringe before but it’s quite grown on me actually! I also appreciate that he makes a genuine effort to engage with his customers, with no hardselling at all. Recommendations from me all round!",
    tags: ["Hairstyling", "Hair colouring", "$140–160"],
  },
  {
    name: "Winnie Tern",
    meta: "5 reviews · 9 photos",
    date: "9 months ago",
    text: "I had such a wonderful experience at this salon! The stylist was incredibly gentle, attentive, and professional. He really understood the look I wanted and gave me a beautifully soft, natural wave that looks amazing from every angle. The environment is cozy and thoughtfully decorated, which makes the whole visit feel relaxing. I left the salon feeling confident and happy. Highly recommend to anyone looking for great service and beautiful results!",
    tags: ["Perms"],
  },
  {
    name: "Dion",
    meta: "Local Guide · 13 reviews · 1 photo",
    date: "Edited 9 months ago",
    text: "I got a hair wash, and my partner got a hair cut. The place was clean and welcoming both times, and the hairstylist was patient and friendly. My hair is really long, and the price is reasonable for a really thorough clean. :) Edit: Came a few more times after and the hair wash has continuously been really good. He was even kind enough to style my hair beautifully!",
    tags: ["Blow dry", "Fringe trim", "Hairstyling", "Curly hair"],
  },
  {
    name: "Irvin Zeng",
    meta: "3 reviews · 1 photo",
    date: "3 months ago",
    text: "It’s incredibly rare these days to find a dedicated and professional hairstylist like Daniel. I followed him from years ago when he was located near where I stayed till today he opened his own salon. Even though the salon is not near me, I will still make the effort to travel there because his professional haircut and service has been very consistent and the salon vibes is very relaxing! Price is also very reasonable. Highly recommend to anyone looking for a regular hairstylist or want to fix your hair etc.",
    tags: ["Hairstyling"],
  },
  {
    name: "Yue Han, Cheong",
    meta: "Local Guide · 61 reviews · 148 photos",
    date: "5 months ago",
    text: "Super wonderful find at a stone's throw within my HDB estate. Daniel was quick and nimble on his hands, and provided good hospitality! As you can see, he can do guys' cuts well too.",
    tags: [],
  },
  {
    name: "B",
    meta: "2 reviews",
    date: "4 months ago",
    text: "Decided to try this salon based on Google review after comparing it with those around the Buangkok/Sengkang area. Came down from Sengkang. Did not disappoint. Friendly and expert stylist. He will give advice based on what you want done and will accommodate to your preference. He did ask how much hair I want to cut off before starting. No hard selling. He even could identify the shampoo I use. He doesn't rush the hair cut. Worth the price. Loved how it turned out. Will definitely visit again.",
    tags: [],
  },
  {
    name: "MskLee",
    meta: "Local Guide · 16 reviews · 6 photos",
    date: "7 months ago",
    text: "This was my first experience at Bloom Hair Place, and I really loved it. The hairstylist did a great job styling my hair perfectly for my dinner date tonight. The environment is clean, hygienic, and very comfortable. Hair washing was thorough and felt really clean, and I especially liked the pleasant smell of the products they used. Overall, a very good experience, and I will definitely recommend this salon to the people around me.",
    tags: [],
  },
  {
    name: "nurfitriah btemdtaufik",
    meta: "8 reviews · 4 photos",
    date: "5 months ago",
    text: "Great great experience! First time trying out balayage! Enquired them about how the process is like and even showed an inspiration picture of how I wanted my hair to be, and they delivered very well! Awesome customer service, gentle on the hair and friendly!! Really recommend this salon.",
    tags: ["Hair highlighting", "Hair colouring", "Balayage"],
  },
  {
    name: "Jun Wei",
    meta: "2 reviews",
    date: "2 months ago",
    text: "Had my haircut done by Justin and I’m very happy with the result. He was friendly, professional, and understood exactly what I wanted. Great service and highly recommended!",
    tags: [],
  },
];

function Logo() {
  return (
    <a href="#home" className="brand" aria-label="Bloom Hair Place home">
      <img
        src="/bloom/logo.jpeg"
        alt="Bloom Hair Place"
        width="112"
        height="112"
      />
    </a>
  );
}
function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="17.4" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}
function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M14.2 8.1V6.7c0-.9.6-1.1 1.1-1.1h2.5V2.1L14.5 2c-3.3 0-4.5 2-4.5 4.6v1.5H7v3.8h3V22h4.2V11.9h3.2l.5-3.8h-3.7Z"
        fill="currentColor"
      />
    </svg>
  );
}
function TikTokMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M14.2 3v11.2a4.6 4.6 0 1 1-4-4.55v3.1a1.65 1.65 0 1 0 1.1 1.55V3h2.9Zm0 0c.25 2.35 1.6 3.75 3.8 4.05v3.05a7.5 7.5 0 0 1-3.8-1.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-title">
      <i />
      <h2>{children}</h2>
      <i />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false),
    [locationsOpen, setLocationsOpen] = useState(false),
    [pricesOpen, setPricesOpen] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [reviewPage, setReviewPage] = useState(0);
  const [reviewsPerPage, setReviewsPerPage] = useState(3);
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());
  const reviewRail = useRef<HTMLDivElement>(null);

  const moveReviews = (direction: number) => {
    const rail = reviewRail.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * rail.clientWidth, behavior: "smooth" });
  };

  const updateReviewPage = () => {
    const rail = reviewRail.current;
    if (!rail) return;
    setReviewPage(Math.round(rail.scrollLeft / rail.clientWidth));
  };

  const toggleReview = (name: string) => {
    setExpandedReviews((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };
  useEffect(() => {
    document.body.style.overflow = lightbox || menuOpen ? "hidden" : "";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [lightbox, menuOpen]);
  useEffect(() => {
    const setResponsiveReviewCount = () => {
      const count = window.innerWidth <= 650 ? 1 : window.innerWidth <= 950 ? 2 : 3;
      setReviewsPerPage(count);
      setReviewPage(0);
      reviewRail.current?.scrollTo({ left: 0 });
    };
    setResponsiveReviewCount();
    window.addEventListener("resize", setResponsiveReviewCount);
    return () => window.removeEventListener("resize", setResponsiveReviewCount);
  }, []);
  const reviewPageCount = Math.ceil(reviews.length / reviewsPerPage);
  return (
    <main>
      <header className="site-header">
        <div className="nav-shell">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#about">About</a>
            <div className="location-nav">
              <button
                onClick={() => setLocationsOpen(!locationsOpen)}
                aria-expanded={locationsOpen}
              >
                Locations <ChevronDown size={14} />
              </button>
              {locationsOpen && (
                <div className="location-menu">
                  <a href="#locations">Hougang</a>
                  <a href="#locations">View all locations</a>
                </div>
              )}
            </div>
            <a href="#contact">Contact</a>
          </nav>
          <a
            className="wa-button nav-wa"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} /> WhatsApp +65 9716 4488
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu />
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-drawer">
          <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X />
          </button>
          <Logo />
          <nav>
            {[
              "Home",
              "Services",
              "Gallery",
              "About",
              "Locations",
              "Contact",
            ].map((x) => (
              <a
                key={x}
                href={`#${x.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {x}
              </a>
            ))}
          </nav>
          <a className="wa-button" href={whatsapp}>
            <MessageCircle size={18} /> WhatsApp us
          </a>
        </div>
      )}
      <section className="hero" id="home" aria-labelledby="hero-title">
        <Image
          className="hero-cover"
          src="/bloom/hero-clean.png"
          alt="Bright interior of Bloom Hair Place with styling stations, greenery and the reception counter"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-text">
          <h1 id="hero-title">
            <em>Welcome to</em>
            <strong>Bloom Hair Place</strong>
          </h1>
          <p>Your style, your bloom</p>
        </div>
      </section>
      <section className="section cream" id="services">
        <SectionTitle>Our signature services</SectionTitle>
        <div className="service-grid">
          {services.map(({ icon: Icon, title, text }) => (
            <article className="service-card" key={title}>
              <span>
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section gallery-section" id="gallery">
        <div className="gallery-intro">
          <span className="eyebrow">Real client work</span>
          <h2>
            Made to
            <br />
            bloom
          </h2>
          <i className="mini-rule" />
          <p>Every style is thoughtfully crafted to bring out your best.</p>
          <button
            className="ghost-button"
            onClick={() => setLightbox("/bloom/hero.jpeg")}
          >
            View gallery
          </button>
        </div>
        <div className="gallery-grid">
          {[
            ["/bloom/ash.jpeg", "Ash blonde gradient colour"],
            ["/bloom/hero.jpeg", "Dark brown layered hairstyle"],
            ["/bloom/straight.jpeg", "Long straight brown hairstyle"],
          ].map(([src, alt], i) => (
            <button
              className={`gallery-img g${i + 1}`}
              key={src}
              onClick={() => setLightbox(src)}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 700px) 80vw, 28vw"
              />
            </button>
          ))}
        </div>
      </section>
      <section className="section cream pricing" id="prices">
        <SectionTitle>Pricing preview</SectionTitle>
        <div className="price-preview">
          {prices.map(([name, price, Icon]) => (
            <div className="price-item" key={name}>
              <span>
                <Icon />
              </span>
              <div>
                <h3>{name}</h3>
                <p>
                  from <strong>{price}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="price-note">
          All prices are subject to hair length and condition. Extra-long hair:
          additional $20++.
        </p>
        <button
          className="ghost-button"
          onClick={() => setPricesOpen(!pricesOpen)}
        >
          {pricesOpen ? "Close price list" : "View full price list"}
        </button>
        {pricesOpen && (
          <div className="full-prices">
            {priceGroups.map((group) => (
              <div className="price-table" key={group.title}>
                <h3>{group.title}</h3>
                <div className="table-head">
                  <span>Service</span>
                  <span>Short</span>
                  <span>Medium</span>
                  <span>Long</span>
                </div>
                {group.rows.map((row) => (
                  <div className="table-row" key={row[0]}>
                    {row.map((cell, i) => (
                      <span key={i}>{cell}</span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
            <Image
              className="length-chart"
              src="/bloom/length-chart.jpeg"
              alt="Bloom Hair Place hair length chart"
              width={1200}
              height={800}
            />
          </div>
        )}
      </section>
      <section className="section story" id="about">
        <div>
          <span className="eyebrow">A neighbourhood salon</span>
          <h2>
            Thoughtful care,
            <br />
            modern style.
          </h2>
          <p>
            Bloom Hair Place brings personalised haircare, transparent pricing
            and contemporary styling to the heart of Hougang. Every visit begins
            with listening—to your hair, your routine and the style you want to
            grow into.
          </p>
        </div>
        <video
          controls
          playsInline
          preload="metadata"
          aria-label="Ash blonde hairstyle showcase"
        >
          <source src="/bloom/showcase.mp4" type="video/mp4" />
        </video>
      </section>
      <section className="section cream reviews">
        <SectionTitle>Loved by our clients</SectionTitle>
        <div className="review-source"><b>G</b><span>Google Reviews</span></div>
        <div className="review-carousel">
          <button
            className="review-arrow previous"
            onClick={() => moveReviews(-1)}
            disabled={reviewPage === 0}
            aria-label="Show previous reviews"
          ><ChevronLeft /></button>
          <div
            className="review-rail"
            ref={reviewRail}
            onScroll={updateReviewPage}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") moveReviews(-1);
              if (event.key === "ArrowRight") moveReviews(1);
            }}
            tabIndex={0}
            aria-label="Customer reviews"
          >
            {reviews.map((review) => {
              const expanded = expandedReviews.has(review.name);
              const isLong = review.text.length > 260;
              return (
                <article className="review-card" key={review.name}>
                  <div className="review-card-top">
                    <div>
                      <h3>{review.name}</h3>
                      <span>{review.meta}</span>
                    </div>
                    <span className="review-date">{review.date}</span>
                  </div>
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={17} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p className={expanded ? "expanded" : ""}>{review.text}</p>
                  {isLong && (
                    <button className="review-more" onClick={() => toggleReview(review.name)}>
                      {expanded ? "Show less" : "Read more"}
                    </button>
                  )}
                  {review.tags.length > 0 && (
                    <div className="review-tags">
                      {review.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <button
            className="review-arrow next"
            onClick={() => moveReviews(1)}
            disabled={reviewPage >= reviewPageCount - 1}
            aria-label="Show next reviews"
          ><ChevronRight /></button>
        </div>
        <div className="review-dots" aria-label="Review pages">
          {Array.from({ length: reviewPageCount }).map((_, index) => (
            <button
              key={index}
              className={reviewPage === index ? "active" : ""}
              aria-label={`Go to review page ${index + 1}`}
              onClick={() => {
                const rail = reviewRail.current;
                rail?.scrollTo({ left: index * rail.clientWidth, behavior: "smooth" });
              }}
            />
          ))}
        </div>
        <a className="ghost-button review-link" href={googleReviews} target="_blank" rel="noreferrer">
          Read all Google reviews <ExternalLink size={14} />
        </a>
      </section>
      <section className="section locations" id="locations">
        <SectionTitle>Find your nearest Bloom</SectionTitle>
        <div className="location-layout">
          <article className="location-card">
            <div className="location-heading">
              <MapPin />
              <div>
                <span>Our first location</span>
                <h3>Hougang</h3>
              </div>
            </div>
            <p>
              446 Hougang Avenue 8,
              <br />
              #B1-1635, Singapore 530446
            </p>
            <div className="detail">
              <Phone size={16} />
              <a href="tel:+6562985207">+65 6298 5207</a>
            </div>
            <div className="detail">
              <Clock size={16} />
              Open daily · 11:00 AM–8:00 PM
            </div>
            <div className="location-actions">
              <a
                className="wa-button compact"
                href={directions}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ExternalLink size={14} />
              </a>
              <a className="ghost-button compact" href={whatsapp}>
                WhatsApp us
              </a>
            </div>
          </article>
          <div className="map-wrap">
            <iframe
              title="Map showing Bloom Hair Place in Hougang"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=446%20Hougang%20Avenue%208%20Singapore%20530446&output=embed"
            />
          </div>
        </div>
      </section>
      <section className="wa-strip">
        <MessageCircle />
        <div>
          <strong>WhatsApp +65 9716 4488</strong>
          <span>
            Chat with us for enquiries or to arrange your appointment.
          </span>
        </div>
        <a href={whatsapp}>Start a chat</a>
      </section>
      <footer id="contact">
        <Logo />
        <div>
          <p>
            <MapPin size={15} />
            Hougang, Singapore
          </p>
          <p>
            <Phone size={15} />
            +65 6298 5207
          </p>
          <p>
            <MessageCircle size={15} />
            +65 9716 4488
          </p>
          <p>
            <Clock size={15} />
            Daily, 11:00 AM–8:00 PM
          </p>
        </div>
        <div className="footer-links">
          <strong>Quick links</strong>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#prices">Prices</a>
          <a href="#locations">Locations</a>
        </div>
        <div className="socials">
          <strong>Follow us</strong>
          <div>
            <a
              href="https://www.instagram.com/bloom.hair.place/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <InstagramMark />
            </a>
            <a
              href="https://www.facebook.com/p/Bloom-hair-place-100067773873848/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FacebookMark />
            </a>
            <a
              href="https://www.tiktok.com/@bloom_hair_place"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <TikTokMark />
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle />
            </a>
          </div>
        </div>
        <small>© {new Date().getFullYear()} Bloom Hair Place. All rights reserved.</small>
      </footer>
      <a className="mobile-wa" href={whatsapp}>
        <MessageCircle />
        WhatsApp us
      </a>
      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button aria-label="Close gallery">
            <X />
          </button>
          <Image
            src={lightbox}
            alt="Bloom Hair Place client hairstyle"
            width={700}
            height={1000}
          />
        </div>
      )}
    </main>
  );
}
