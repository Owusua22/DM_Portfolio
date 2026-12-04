"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import { TESTIMONIALS } from "@/data/site";

const ACCENT_ORANGE = "rgb(230, 127, 31)";
const ACCENT_EMERALD = "rgb(26, 120, 100)";
const AUTOPLAY_DELAY_MS = 6000;

/* 5-Star Rating SVG Component */
function StarRating() {
  return (
    <div
      style={{
        display: "flex",
        gap: "4px",
        marginBottom: "16px",
        color: ACCENT_ORANGE,
      }}
      aria-label="5 out of 5 stars"
    >
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.209l8.2-1.191L12 .587z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const total = TESTIMONIALS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  // Autoplay with pause-on-hover and reduced-motion support
  useEffect(() => {
    if (total <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_DELAY_MS);

    return () => window.clearInterval(timer);
  }, [total, isPaused, activeIndex]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      id="testimonials"
      className="testimonials section"
      style={{
        padding: "100px 0",
        backgroundColor: "#f4f8f7",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Atmospheric Glowing Mesh Orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(26, 120, 100, 0.08), transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "320px",
          height: "320px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(230, 127, 31, 0.06), transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <SectionTitle
        title="Testimonials"
        description="Hear directly from the founders, operators, and brands scaling their conversion channels with my digital strategy."
      />

      {/* Styled Responsive CSS Layout Overrides */}
      <style>{`
        .testimonial-carousel-viewport {
          overflow: hidden;
          width: 100%;
          position: relative;
        }
        .testimonial-carousel-track {
          display: flex;
          align-items: stretch;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .testimonial-carousel-slide {
          flex: 0 0 100%;
          min-width: 100%;
          box-sizing: border-box;
          padding: 12px 10px 28px;
          display: flex;
        }
        .premium-testimonial-card {
          width: 100%;
          background: #ffffff;
          border: 1.5px solid rgba(26, 120, 100, 0.06);
          border-radius: 28px;
          padding: 56px;
          box-shadow: 0 20px 45px rgba(20, 58, 52, 0.05), 0 4px 15px rgba(0, 0, 0, 0.01);
          position: relative;
          transition: transform 0.35s cubic-bezier(0.165, 0.84, 0.44, 1), border-color 0.35s ease, box-shadow 0.35s ease;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .premium-testimonial-card:hover {
          transform: translateY(-4px);
          border-color: rgba(230, 127, 31, 0.18);
          box-shadow: 0 28px 55px rgba(20, 58, 52, 0.09);
        }
        .testimonial-watermark-quote {
          position: absolute;
          right: 40px;
          bottom: 20px;
          color: rgba(26, 120, 100, 0.04);
          font-family: Georgia, serif;
          font-size: 160px;
          line-height: 1;
          font-weight: 900;
          pointer-events: none;
          user-select: none;
          transition: color 0.3s ease;
        }
        .premium-testimonial-card:hover .testimonial-watermark-quote {
          color: rgba(230, 127, 31, 0.06);
        }
        .testimonial-nav-btn {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: 1.5px solid rgba(26, 120, 100, 0.15);
          background-color: #ffffff;
          color: rgb(20, 58, 52);
          display: grid;
          place-items: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(20, 58, 52, 0.03);
          transition: all 0.25s cubic-bezier(0.165, 0.84, 0.44, 1);
          padding: 0;
        }
        .testimonial-nav-btn:hover,
        .testimonial-nav-btn:focus-visible {
          border-color: ${ACCENT_ORANGE};
          color: #ffffff;
          background-color: ${ACCENT_ORANGE};
          outline: none;
        }
        .testimonial-nav-btn.prev:hover {
          transform: translateX(-2px);
        }
        .testimonial-nav-btn.next:hover {
          transform: translateX(2px);
        }
        .testimonial-dot-btn {
          border: none;
          padding: 0;
          height: 8px;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        @media (prefers-reduced-motion: reduce) {
          .testimonial-carousel-track {
            transition: none;
          }
        }
        @media (max-width: 767px) {
          .testimonial-carousel-slide {
            padding: 8px 4px 20px;
          }
          .premium-testimonial-card {
            padding: 32px 22px;
            border-radius: 22px;
          }
          .testimonial-watermark-quote {
            font-size: 100px;
            right: 20px;
            bottom: 10px;
          }
        }
      `}</style>

      <div
        className="container"
        data-aos="fade-up"
        data-aos-delay="100"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Constrained Centered Outer Grid Container */}
        <div
          style={{ maxWidth: "820px", margin: "0 auto", position: "relative" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          {/* Clipped Carousel Viewport */}
          <div
            className="testimonial-carousel-viewport"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="testimonial-carousel-track"
              style={{
                transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
              }}
            >
              {TESTIMONIALS.map((testimonial, idx) => (
                <div
                  className="testimonial-carousel-slide"
                  key={testimonial.name}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${total}`}
                  aria-hidden={idx !== activeIndex}
                  itemScope
                  itemType="https://schema.org/Review"
                >
                  <div className="premium-testimonial-card">
                    {/* Quotation Watermark */}
                    <span
                      className="testimonial-watermark-quote"
                      aria-hidden="true"
                    >
                      &rdquo;
                    </span>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        textAlign: "left",
                        height: "100%",
                      }}
                    >
                      {/* Interactive Trust Metric stars */}
                      <StarRating />

                      {/* Client Review Headline */}
                      <h3
                        style={{
                          fontSize: "clamp(1.25rem, 3.5vw, 1.6rem)",
                          fontWeight: "900",
                          color: "#111827",
                          marginBottom: "16px",
                          lineHeight: "1.3",
                          letterSpacing: "-0.5px",
                        }}
                        itemProp="name"
                      >
                        &ldquo;{testimonial.title}&rdquo;
                      </h3>

                      {/* Compact High-Hierarchy Copy */}
                      <blockquote
                        style={{
                          fontSize: "clamp(0.95rem, 2.5vw, 1.08rem)",
                          lineHeight: "1.8",
                          color: "#4b5563",
                          margin: "0 0 30px 0",
                          fontWeight: "500",
                          position: "relative",
                          zIndex: 1,
                          flexGrow: 1,
                        }}
                        itemProp="reviewBody"
                      >
                        {testimonial.text}
                      </blockquote>

                      {/* Author Profile Information */}
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "18px",
                          marginTop: "auto",
                        }}
                        itemProp="author"
                        itemScope
                        itemType="https://schema.org/Person"
                      >
                        {/* Profile Image container with dynamic visual offsets */}
                        <div style={{ position: "relative" }}>
                          <span
                            style={{
                              position: "absolute",
                              inset: "-4px",
                              borderRadius: "50%",
                              border: `1.5px dashed ${ACCENT_ORANGE}`,
                              opacity: 0.5,
                              transform: "rotate(-15deg)",
                            }}
                            aria-hidden="true"
                          />
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            itemProp="image"
                            style={{
                              width: "56px",
                              height: "56px",
                              borderRadius: "50%",
                              objectFit: "cover",
                              border: "3px solid #ffffff",
                              boxShadow: "0 8px 20px rgba(20,58,52,0.12)",
                              display: "block",
                              position: "relative",
                              zIndex: 1,
                            }}
                          />
                        </div>

                        <div>
                          <cite
                            style={{
                              display: "block",
                              fontStyle: "normal",
                              fontWeight: "900",
                              fontSize: "16px",
                              color: "#111827",
                              letterSpacing: "-0.2px",
                            }}
                            itemProp="name"
                          >
                            {testimonial.name}
                          </cite>
                          <span
                            style={{
                              display: "block",
                              fontSize: "12px",
                              color: ACCENT_EMERALD,
                              fontWeight: "800",
                              textTransform: "uppercase",
                              letterSpacing: "1px",
                              marginTop: "2px",
                            }}
                          >
                            {testimonial.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav Controls */}
          {total > 1 && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 10px",
                marginTop: "8px",
              }}
            >
              {/* Clickable Pagination Indicators */}
              <div
                style={{ display: "flex", gap: "8px", alignItems: "center" }}
                role="tablist"
                aria-label="Choose a testimonial"
              >
                {TESTIMONIALS.map((testimonial, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={testimonial.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View testimonial from ${testimonial.name}`}
                      onClick={() => goTo(idx)}
                      className="testimonial-dot-btn"
                      style={{
                        width: isActive ? "28px" : "8px",
                        backgroundColor: isActive
                          ? ACCENT_ORANGE
                          : "rgba(230, 127, 31, 0.28)",
                      }}
                    />
                  );
                })}
              </div>

              {/* Symmetrical Arrow Controls */}
              <div style={{ display: "flex", gap: "12px" }}>
                <button
                  type="button"
                  onClick={goPrev}
                  className="testimonial-nav-btn prev"
                  aria-label="Previous Testimonial"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="testimonial-nav-btn next"
                  aria-label="Next Testimonial"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
