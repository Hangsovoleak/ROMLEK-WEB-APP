import { useState } from "react";
import { Link } from "react-router-dom";

import bagImage from "../assets/bag.jpg";
import heroImage from "../assets/hero.png";
import romlekSticker from "../assets/RomlekSticker.png";
import sdgImage from "../assets/sdg.jpg";
import sdgKidsImage from "../assets/sdgKids.png";
import watchImage from "../assets/watch.jpg";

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
    <section className="relative overflow-hidden bg-[#eef1ff]">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#cfd7ff]/70 blur-3xl" />

      <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
        <div className="max-w-xl">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#171a3b] shadow-sm">
            Share more. Waste less.
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#171a3b] sm:text-5xl lg:text-6xl">
            Build a stronger community by sharing what you no longer use.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            Romleak helps people donate, exchange, and discover useful items at
            fair prices while reducing waste in the community.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-xl bg-[#171a3b] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-950/15 transition hover:-translate-y-0.5 hover:bg-[#232750]"
            >
              Start sharing
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-xl border border-[#171a3b]/15 bg-white px-6 py-3.5 text-base font-semibold text-[#171a3b] transition hover:border-[#171a3b]/30 hover:bg-slate-50"
            >
              Learn more
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-8 rounded-[2.5rem] bg-[#cfd7ff] rotate-3" />
          <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-white shadow-2xl shadow-indigo-950/15">
            <img
              src={heroImage}
              alt="Romleak community donation"
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />
          </div>

          <div className="absolute -bottom-6 -left-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
            <p className="text-sm font-medium text-slate-500">Items shared</p>
            <p className="mt-1 text-2xl font-extrabold text-[#171a3b]">14K+</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCards() {
  const features = [
    {
      number: "01",
      title: "Donate useful items",
      description:
        "Give clothes, school supplies, and household items a second life.",
    },
    {
      number: "02",
      title: "Find fair-price products",
      description:
        "Discover affordable items that are still clean, useful, and in good condition.",
    },
    {
      number: "03",
      title: "Reduce community waste",
      description:
        "Reuse more products and reduce the number of items sent to landfill.",
    },
  ];

  return (
    <section className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How Romleak works"
          title="Simple sharing with a real community impact"
          description="Romleak connects people who have useful items with people who need them."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#171a3b] text-sm font-bold text-white">
                {feature.number}
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#171a3b]">
                {feature.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunityShowcase() {
  const images = [bagImage, sdgKidsImage, romlekSticker, watchImage, sdgImage];
  const rotations = [-8, -4, 0, 4, 8];

  return (
    <section className="overflow-hidden bg-slate-50 px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our community"
          title="Give useful products another purpose"
          description="Every shared product can save money, support another person, and reduce waste."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {images.map((image, index) => (
            <div
              key={image}
              className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg transition hover:-translate-y-2"
              style={{ transform: `rotate(${rotations[index]}deg)` }}
            >
              <img
                src={image}
                alt={`Romleak shared item ${index + 1}`}
                className="aspect-square w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    ["14K+", "Products shared"],
    ["10K+", "Monthly visitors"],
    ["20K+", "Community members"],
  ];

  return (
    <section className="bg-[#171a3b] px-6 py-14 text-white lg:px-10">
      <div className="mx-auto grid max-w-5xl gap-8 text-center sm:grid-cols-3">
        {stats.map(([value, label]) => (
          <div key={label}>
            <p className="text-4xl font-extrabold sm:text-5xl">{value}</p>
            <p className="mt-2 text-base text-white/70">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductGallery() {
  const products = [
    {
      image: bagImage,
      title: "Reusable bag",
      category: "Accessories",
    },
    {
      image: watchImage,
      title: "Classic watch",
      category: "Personal items",
    },
    {
      image: sdgKidsImage,
      title: "Learning materials",
      category: "Education",
    },
    {
      image: sdgImage,
      title: "Community resources",
      category: "Donation",
    },
  ];

  return (
    <section className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Available items
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#171a3b] sm:text-4xl">
              Start your first donation
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
              Browse products that are still useful and ready for a new owner.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex w-fit rounded-xl border border-slate-300 px-5 py-3 text-base font-semibold text-[#171a3b] transition hover:bg-slate-50"
          >
            View all products
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.title}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-sm font-medium text-slate-500">
                  {product.category}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#171a3b]">
                  {product.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    {
      name: "Sokha",
      text: "Romleak made it easy for me to give away items that were still useful instead of throwing them away.",
    },
    {
      name: "Davy",
      text: "I found affordable school materials for my family, and the process was simple to understand.",
    },
    {
      name: "Sophea",
      text: "The platform helps our community share more and waste less. I really like the idea.",
    },
  ];

  return (
    <section className="bg-[#eef1ff] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Community feedback"
          title="What people say about Romleak"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-3xl bg-white p-7 shadow-sm"
            >
              <div
                className="text-lg tracking-widest text-amber-400"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>
              <p className="mt-5 text-base leading-7 text-slate-600">
                “{review.text}”
              </p>
              <p className="mt-6 font-bold text-[#171a3b]">{review.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ email: "", name: "", message: "" });

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Contact form:", form);
  }

  return (
    <section className="px-6 py-20 lg:px-10" id="contact">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-[#171a3b] shadow-xl lg:grid-cols-2">
        <div className="p-8 text-white sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">
            Contact us
          </p>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Let’s build a more generous community together.
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-white/70">
            Send us your question, feedback, or partnership idea. We will get
            back to you as soon as possible.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 bg-white p-8 sm:p-12"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="text-sm font-semibold text-slate-800"
            >
              Name
            </label>
            <input
              id="contact-name"
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Full name"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-[#171a3b] focus:ring-2 focus:ring-[#171a3b]/10"
              required
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="text-sm font-semibold text-slate-800"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  email: event.target.value,
                }))
              }
              placeholder="example@gmail.com"
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-[#171a3b] focus:ring-2 focus:ring-[#171a3b]/10"
              required
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="text-sm font-semibold text-slate-800"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              value={form.message}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  message: event.target.value,
                }))
              }
              placeholder="Write your message..."
              rows={5}
              className="mt-2 w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-[#171a3b] focus:ring-2 focus:ring-[#171a3b]/10"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#171a3b] px-5 py-3.5 text-base font-semibold text-white transition hover:bg-[#232750]"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#11132d] px-6 py-12 text-white lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-2xl font-extrabold">Romleak</p>
          <p className="mt-4 max-w-sm text-base leading-7 text-white/65">
            A community platform for donating, sharing, and finding useful
            products at fair prices.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Quick links</h3>
          <nav className="mt-4 flex flex-col gap-3 text-base text-white/65">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <Link to="/about" className="hover:text-white">
              About
            </Link>
            <Link to="/products" className="hover:text-white">
              Products
            </Link>
            <Link to="/events" className="hover:text-white">
              Events
            </Link>
          </nav>
        </div>

        <div>
          <h3 className="font-bold">Stay updated</h3>
          <div className="mt-4 flex overflow-hidden rounded-xl bg-white">
            <input
              type="email"
              aria-label="Email for updates"
              placeholder="Enter your email"
              className="min-w-0 flex-1 px-4 py-3 text-base text-slate-900 outline-none"
            />
            <button
              type="button"
              className="bg-indigo-100 px-4 text-sm font-bold text-[#171a3b] hover:bg-indigo-200"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Romleak. All rights reserved.</span>
        <span>Share more. Waste less.</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <FeatureCards />
      <CommunityShowcase />
      <Stats />
      <ProductGallery />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
