import { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    // Changed "min-h-screen" to a clean padding-vertical wrapper so it centers beautifully between your Navbar and Footer
    <div className="py-12 flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-2xl border  bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-indigo-900 mb-6">
          ចូលគណនី
        </h1>

        {/* Changed <div> to <form> so HTML handles submission correctly */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm text-slate-700 text-start mb-1.5">
              អ៊ីមែល
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="បញ្ចូលអ៊ីមែល"
              className="w-full rounded-full border px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 outline-none  focus:ring-2 focus:ring-blue-400"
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

          {/* Changed type to "submit" and removed onClick since the <form onSubmit> takes care of it */}
          <button
            type="submit"
            className="w-full rounded-full bg-indigo-900 py-2.5 text-sm font-medium text-white hover:bg-indigo-800 transition-colors"
          >
            ចូលគណនី
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-600">
          មិនទាន់មានគណនី?{" "}
          <Link
            to="/signup"
            className="text-indigo-900 font-medium hover:underline"
          >
            បង្កើតគណនី
          </Link>
        </p>
      </div>
    </div>
  );
}
