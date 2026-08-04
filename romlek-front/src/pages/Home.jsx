import { useState } from "react";
import { Link } from "react-router-dom";

import bagImage from "../assets/bag.jpg";
import heroImage from "../assets/Group 106.png";
import romlekSticker from "../assets/RomlekSticker.png";
import sdgImage from "../assets/sdg.jpg";
import sdgKidsImage from "../assets/sdgKids.png";
import watchImage from "../assets/watch.jpg";
import FundraiserSection from "../components/home_components/FundraiserSection";
import CircleFeature from "../components/home_components/CircleFeature";
import DonationGallery from "../components/home_components/DonationGallery";
import CommunityStats from "../components/home_components/CommunityStats";
import CustomerReviews from "../components/home_components/CustomerReviews";
import ContactSection from "../components/home_components/ContactSection";
import Footer from "../components/Footer";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <span className="inline-flex rounded-full bg-[#eef1ff] px-4 py-2 text-sm font-semibold text-[#171a3b]">
          {eyebrow}
        </span>
      ) : null}

      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#171a3b] sm:text-4xl">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
      ) : null}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-x-2 border-t-2 border-[#0c8ce9] bg-[#f0f9ff]">
      {/* Decorative curved line at the top */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 90"
        fill="none"
        className="pointer-events-none absolute left-[49%] top-0 z-0 h-[70px] w-[220px] -translate-x-1/2 sm:h-[80px] sm:w-[260px]"
      >
        <path
          d="M7 -13C5 7 11 18 34 23C55 28 91 24 118 30C150 37 163 51 163 88"
          stroke="#0D2F59"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </svg>

      {/* Decorative curved line on the right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 130 320"
        fill="none"
        className="pointer-events-none absolute -right-3 top-9 z-0 h-[290px] w-[118px] sm:right-0 sm:top-10 sm:h-[310px] sm:w-[130px]"
      >
        <path
          d="M87 -15C45 8 28 31 42 57C54 79 98 85 100 118C102 147 60 160 52 190C44 220 63 243 96 258C119 269 125 284 127 321"
          stroke="#0D2F59"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto grid min-h-[318px] max-w-[1100px] grid-cols-1 items-center gap-8 px-7 py-12 sm:grid-cols-[0.9fr_1.1fr] sm:px-14 sm:py-8 lg:min-h-[450px] lg:px-20">
        {/* Left content */}
        <div className="order-2 mx-auto w-full max-w-[310px] text-center sm:order-1 sm:mx-0 sm:max-w-[360px] sm:text-left">
          <h1
            className="text-[18px] font-bold leading-[1.55] text-[#172b55] lg:text-[27px]"
            style={{
              fontFamily:
                '"Noto Sans Khmer", "Khmer OS Battambang", sans-serif',
            }}
          >
            រួមគ្នាបង្កើតសហគមន៍មួយដែលរឹងមាំ
            <br />
            ដោយការបរិច្ចាគសម្ភារៈរបស់អ្នក
          </h1>

          <Link
            to="/products"
            className="mt-6 inline-flex h-[34px] w-[160px] items-center justify-center rounded-[7px] bg-[#2d4298] text-[10px] font-medium text-white transition duration-200 hover:bg-[#223477] focus:outline-none focus:ring-4 focus:ring-[#2d4298]/20 lg:mt-8 lg:h-[44px] lg:w-[205px] lg:text-[13px]"
          >
            start donate with romleak
          </Link>
        </div>

        {/* Right illustration */}
        <div className="order-1 flex items-center justify-center sm:order-2">
          <img
            src={heroImage}
            alt="People donating and sharing items through Romleak"
            className="relative z-10 h-auto w-[240px] object-contain sm:w-[265px] lg:w-[390px]"
          />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <FundraiserSection />
      <CircleFeature />
      <CommunityStats />
      <DonationGallery />
      <CustomerReviews />
      <ContactSection />
    </main>
  );
}
