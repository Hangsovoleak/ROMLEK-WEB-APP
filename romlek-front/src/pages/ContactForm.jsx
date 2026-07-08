import React, { useState } from "react";

const khmerFont = {
  fontFamily: "'Noto Sans Khmer', 'Khmer OS', system-ui, sans-serif",
};

const contactChannels = [
  {
    key: "sms",
    label: "SMS",
    value: "+855 12345678",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    key: "telegram",
    label: "Telegram",
    value: "+855 12345678",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M22 2 11 13" />
        <path d="M22 2 15 22l-4-9-9-4 20-7z" />
      </svg>
    ),
  },
  {
    key: "facebook",
    label: "Facebook",
    value: "romvek",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6C16.4 3.55 15.5 3.5 14.4 3.5c-2.3 0-3.9 1.4-3.9 4v2.4H8v3.1h2.5V21h3z" />
      </svg>
    ),
  },
];

const socialIcons = [
  {
    key: "telegram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M22 2 11 13" />
        <path d="M22 2 15 22l-4-9-9-4 20-7z" />
      </svg>
    ),
  },
  {
    key: "facebook",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6C16.4 3.55 15.5 3.5 14.4 3.5c-2.3 0-3.9 1.4-3.9 4v2.4H8v3.1h2.5V21h3z" />
      </svg>
    ),
  },
  {
    key: "instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    key: "twitter",
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.3 1.7-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.3 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.1 4.1 0 0 1-1.9.1c.5 1.6 2 2.8 3.8 2.9A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.2 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" />
      </svg>
    ),
  },
  {
    key: "mail",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

export default function ContactUsForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneCode: "+885",
    phone: "",
    message: "",
  });

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", form);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-400 transition-colors";

  return (
    <div className="min-h-screen bg-gray-50 py-14 px-4" style={khmerFont}>
      <h1 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-10">
        ទំនាក់ទំនងមកកាន់ពួកយើង
      </h1>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6 items-start">
        {/* Left form card */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8"
        >
          <h2 className="text-indigo-900 font-semibold text-base mb-6">
            ការផ្ញើសារអុីមែល
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <label className="block text-sm text-start text-gray-700 mb-1.5">
                នាមខ្លួន
              </label>
              <input
                type="text"
                placeholder="បញ្ចូលនាមខ្លួន"
                value={form.firstName}
                onChange={handleChange("firstName")}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm text-start text-gray-700 mb-1.5">
                នាមត្រកូល
              </label>
              <input
                type="text"
                placeholder="បញ្ចូលនាមត្រកូល"
                value={form.lastName}
                onChange={handleChange("lastName")}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm text-start text-gray-700 mb-1.5">
                អុីមែល
              </label>
              <input
                type="email"
                placeholder="បញ្ចូលអុីមែល"
                value={form.email}
                onChange={handleChange("email")}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm text-start text-gray-700 mb-1.5">
                លេខទូរស័ព្ទ
              </label>
              <div className="flex gap-2">
                <select
                  value={form.phoneCode}
                  onChange={handleChange("phoneCode")}
                  className="rounded-lg border border-gray-200 bg-white px-2 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-400 transition-colors"
                >
                  <option value="+885">+885</option>
                  <option value="+855">+855</option>
                  <option value="+1">+1</option>
                </select>
                <input
                  type="tel"
                  placeholder="បញ្ចូលលេខទូរស័ព្ទ"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm text-start text-gray-700 mb-1.5">
                សារ
              </label>
              <textarea
                placeholder="បញ្ចូលសារ"
                value={form.message}
                onChange={handleChange("message")}
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          <div className="mt-6">
            <button
              type="submit"
              className="rounded-lg bg-indigo-900 hover:bg-indigo-800 active:scale-[0.98] text-white text-sm font-medium px-8 py-2.5 transition-all"
            >
              ផ្ញើសារ
            </button>
          </div>
        </form>

        {/* Right contact card */}
        <div className="w-full md:w-72 bg-indigo-900 rounded-2xl p-6 text-white">
          <p className="text-sm leading-relaxed mb-5">
            សួស្ដី! យើងនៅតែនៅទីនេះដើម្បីជួយអ្នក
          </p>

          <div className="flex flex-col gap-3">
            {contactChannels.map((c) => (
              <div
                key={c.key}
                className="flex items-center gap-3 bg-indigo-800/60 hover:bg-indigo-800 rounded-xl px-3.5 py-3 transition-colors"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-700 text-white shrink-0">
                  {c.icon}
                </span>
                <div className="leading-tight">
                  <p className="text-xs text-indigo-200">{c.label}</p>
                  <p className="text-sm font-medium">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-indigo-700 my-5" />

          <p className="text-sm mb-3">ចំនាក់ទំនងមកកាន់ពួកយើង</p>

          <div className="flex items-center gap-3">
            {socialIcons.map((s) => (
              <a
                key={s.key}
                href="#"
                className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-700 hover:bg-indigo-600 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
