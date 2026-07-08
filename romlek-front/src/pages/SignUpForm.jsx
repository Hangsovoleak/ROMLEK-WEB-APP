import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUpForm() {
  // 1. Declared states for every unique input field
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Quick validation check before submitting
    if (password !== confirmPassword) {
      alert("លេខសម្ងាត់មិនត្រូវគ្នាទេ! (Passwords do not match)");
      return;
    }

    console.log({ firstName, lastName, phone, email, password });
  };

  return (
    <div className="py-12 flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-indigo-900 mb-6">
          បង្កើតគណនី
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm text-slate-700 text-start mb-1.5">
              នាមឈ្មោះ
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="បញ្ចូលនាមឈ្មោះ"
              className="w-full rounded-full border px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-slate-700 text-start mb-1.5">
              នាមត្រកូល
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="បញ្ចូលនាមត្រកូល"
              className="w-full rounded-full border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-slate-700 text-start mb-1.5">
              លេខទូរសព្ទ
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="បញ្ចូលលេខទូរសព្ទ"
              className="w-full rounded-full border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-slate-700 text-start mb-1.5">
              អុីមែល
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="បញ្ចូលអ៊ីមែល"
              className="w-full rounded-full border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-slate-700 text-start mb-1.5">
              លេខសម្ងាត់
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="បញ្ចូលលេខសម្ងាត់"
              className="w-full rounded-full border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-slate-700 text-start mb-1.5">
              ផ្ទៀងផ្ទាត់លេខសម្ងាត់
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="ផ្ទៀងផ្ទាត់លេខសម្ងាត់របស់អ្នក"
              className="w-full rounded-full border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-indigo-900 py-2.5 text-sm font-medium text-white hover:bg-indigo-800 transition-colors"
          >
            បង្កើតគណនី
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-600">
          មានគណនីរួចរាល់{" "}
          <Link
            to="/login"
            className="text-indigo-900 font-medium hover:underline ml-1"
          >
            ចូលគណនី
          </Link>
        </p>
      </div>
    </div>
  );
}
