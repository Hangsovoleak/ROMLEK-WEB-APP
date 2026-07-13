import React, { useState } from "react";
import { FaFacebook } from "react-icons/fa";
import { BsTelegram } from "react-icons/bs";
import { LuMessageCircleMore } from "react-icons/lu";
import { RiInstagramFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { MdSms } from "react-icons/md";
const khmerFont = {
  fontFamily: "'Noto Sans Khmer', 'Khmer OS', system-ui, sans-serif",
};

const contactChannels = [
  {
    key: "sms",
    label: "SMS",
    value: "+855 12345678",
    icon: <MdSms />,
  },
  {
    key: "telegram",
    label: "Telegram",
    value: "+855 12345678",
    icon: <BsTelegram />,
  },
  {
    key: "facebook",
    label: "Facebook",
    value: "Romek",
    icon: <FaFacebook />,
  },
];

const socialIcons = [
  {
    key: "telegram",
    icon: <BsTelegram />,
  },
  {
    key: "facebook",
    icon: <FaFacebook />,
  },
  {
    key: "instagram",
    icon: <RiInstagramFill />,
  },
  {
    key: "twitter",
    icon: <FaTwitter />,
  },
  {
    key: "mail",
    icon: <IoMdMail />,
  },
];

export default function ContactUsForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneCode: "+855",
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
      <h1 className="text-center text-2xl md:text-3xl font-bold text-indigo-900 mb-10">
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
                  <option value="+855">+855</option>
                  <option value="+867">+867</option>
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
                ផ្ញើសារមកកាន់ពួកយើង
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
              បញ្ចូនសារ
            </button>
          </div>
        </form>

        {/* Right contact card */}
        <div className="w-full md:w-72 bg-indigo-900 rounded-2xl p-6 text-white">
          <p className="text-sm leading-relaxed mb-5">
            សួរស្តី! យើងនៅតែនៅទីនេះដើម្បី ជួយលោកអ្នក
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
          <p className="text-sm mb-3">ទំនាក់ទំនងមកកាន់ពួកយើង</p>{" "}
          <div className="flex items-center gap-3 justify-center">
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
