import { useState } from "react";
import { Link } from "react-router-dom";

const quickLinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Products",
    path: "/products",
  },
  {
    label: "Events",
    path: "/events",
  },
  {
    label: "Contact",
    path: "/contents",
  },
  {
    label: "Privacy",
    path: "/privacy",
  },
];

const socialLinks = [
  {
    label: "FB",
    name: "Facebook",
    href: "https://facebook.com",
  },
  {
    label: "TW",
    name: "Twitter",
    href: "https://twitter.com",
  },
  {
    label: "LI",
    name: "LinkedIn",
    href: "https://linkedin.com",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email.");
      return;
    }

    setMessage("Thank you for subscribing.");
    setEmail("");
  };

  return (
    <footer className="border-t-[3px] border-[#8c52ff] bg-[#34469b] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:gap-16 lg:px-12 lg:py-16">
        {/* Brand */}
        <div>
          <Link to="/" aria-label="Go to homepage" className="inline-flex">
            <img
              src="/src/assets/RomlekSticker.png"
              alt="Romlek logo"
              className="h-auto w-[110px] object-contain"
            />
          </Link>

          <p className="mt-8 max-w-sm text-[16px] leading-7 text-white/90">
            We are an online donation and sharing platform dedicated to bringing
            communities closer together through reusable products and support.
          </p>

          <div className="mt-9 flex items-center gap-10">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="text-[17px] font-bold text-white transition hover:text-[#a8d8fb]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="text-[20px] font-semibold">Quick Link&apos;s</h2>

          <nav
            aria-label="Footer navigation"
            className="mt-6 flex flex-col gap-3"
          >
            {quickLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="w-fit text-[16px] text-white/90 transition hover:translate-x-1 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Subscribe */}
        <div>
          <h2 className="text-[20px] font-semibold">For Every Update&apos;s</h2>

          <form onSubmit={handleSubscribe} className="mt-7">
            <div className="flex overflow-hidden rounded-[7px] border border-white bg-transparent">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>

              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                placeholder="Enter Email..."
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[16px] text-white outline-none placeholder:text-white/60"
              />

              <button
                type="submit"
                className="shrink-0 bg-white px-5 py-3 text-[14px] font-bold text-[#111936] transition hover:bg-[#eef1ff] sm:px-6"
              >
                SUBSCRIBE
              </button>
            </div>

            {message && (
              <p role="status" className="mt-3 text-[16px] text-white/80">
                {message}
              </p>
            )}
          </form>

          <p className="mt-24 text-[16px] text-white/90 lg:mt-28">
            © {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
