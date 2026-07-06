import React from "react";
import aboutHero from "../assets/about-hero.jpg";
/**
 * AboutUsHero
 *
 * A full-width hero banner for an "About Us" page: background photo,
 * dark overlay for text contrast, centered Khmer headline + subtitle,
 * and a thin footer strip.
 *
 * Usage:
 *   <AboutUsHero
 *     imageUrl="/images/about-hero.jpg"
 *     title="អំពីពួកយើង"
 *     subtitle="យើងកម្មសិទ្ធជឿជាក់លើតម្លៃនៃការអាន និងការជម្រុញសមត្ថភាពនៃការចាំបានៈ ការចែករំលែកជីវិតគំនិតឲ្យកូនៗ"
 *   />
 */
export default function AboutUsHero({
  imageUrl = aboutHero,
  title = "អំពីពួកយើង",
  subtitle = "យើងជឿជាក់លើតម្លៃនៃការអាន និងការជម្រុញឲ្យកុមារស្គាល់ពិភពចំណេះដឹងតាមរយៈការចែករំលែកសៀវភៅ",
}) {
  return (
    <section
      className="relative w-full h-[320px] md:h-[380px] flex items-center justify-center overflow-hidden"
      aria-label="About us"
    >
      {/* Background photo */}
      <img
        src={imageUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover brightness-100"
      />

      {/* Dark overlay for text contrast */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1
          className="text-[#192048] font-bold tracking-wide"
          style={{
            fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            textShadow: "0 2px 10px rgba(0,0,0,0.45)",
          }}
        >
          {title}
        </h1>
        <p
          className="mt-3 text-white/90 leading-relaxed"
          style={{
            fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
            fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)",
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Bottom accent strip */}
      <div className="absolute bottom-0 left-0 w-full h-3 bg-neutral-100" />
    </section>
  );
}