import { useState } from "react";

const initialForm = {
  email: "",
  name: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Contact form:", form);

    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section className="relative flex min-h-[620px] w-full items-center justify-center overflow-hidden bg-[#fafaff] px-5 py-16 sm:px-8 md:py-20">
      {/* Small decorative background on the right */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
         left-[-90px] top-1/2
    h-[280px] w-[280px]
    -translate-y-1/2
    bg-contain bg-center bg-no-repeat
    opacity-45

          sm:right-[-70px]
          sm:h-[360px] sm:w-[360px]

          lg:right-[-40px]
          lg:h-[470px] lg:w-[470px]
          lg:opacity-70
        "
        style={{
          backgroundImage: "url('/src/assets/contact-icon.png')",
        }}
      />

      {/* Center contact form */}
      <div className="relative z-10 w-full max-w-xl">
        <div className="text-center">
          <h2 className="text-[34px] font-bold leading-tight text-[#111936] sm:text-[42px]">
            Let&apos;s Get in Touch
          </h2>

          <p className="mx-auto mt-3 max-w-md text-[16px] leading-7 text-gray-500">
            Send us a message and our team will get back to you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-[16px] font-semibold text-[#111936]"
            >
              Email
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
              autoComplete="email"
              required
              className="
                h-12 w-full rounded-[8px]
                border border-[#c7cad8]
                bg-white/95 px-4
                text-[16px] text-[#111936]
                outline-none transition
                placeholder:text-gray-400
                focus:border-[#33469b]
                focus:ring-4
                focus:ring-[#33469b]/10
              "
            />
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-[16px] font-semibold text-[#111936]"
            >
              Name
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full name"
              autoComplete="name"
              required
              className="
                h-12 w-full rounded-[8px]
                border border-[#c7cad8]
                bg-white/95 px-4
                text-[16px] text-[#111936]
                outline-none transition
                placeholder:text-gray-400
                focus:border-[#33469b]
                focus:ring-4
                focus:ring-[#33469b]/10
              "
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-[16px] font-semibold text-[#111936]"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows={6}
              required
              className="
                w-full resize-none rounded-[8px]
                border border-[#c7cad8]
                bg-white/95 px-4 py-3
                text-[16px] leading-7
                text-[#111936]
                outline-none transition
                placeholder:text-gray-400
                focus:border-[#33469b]
                focus:ring-4
                focus:ring-[#33469b]/10
              "
            />
          </div>

          <button
            type="submit"
            className="
              flex min-h-12 w-full
              items-center justify-center
              rounded-[8px] bg-[#33469b]
              px-5 text-[16px] font-semibold
              text-white transition
              hover:bg-[#293b89]
              focus:outline-none
              focus:ring-4
              focus:ring-[#33469b]/20
              active:scale-[0.99]
            "
          >
            Get in Touch
          </button>

          {submitted && (
            <p
              role="status"
              className="rounded-lg bg-green-50 px-4 py-3 text-center text-[16px] font-medium text-green-700"
            >
              Your message has been submitted successfully.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
