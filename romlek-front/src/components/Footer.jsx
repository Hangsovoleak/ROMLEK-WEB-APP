import Romlek from "../assets/RomlekSticker.png";

export default function Footer() {
  return (
    <footer className="bg-[#0d0d1a] text-white">
      {/* Main footer content */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 lg:gap-10 items-start">
        {/* Column 1: Brand */}
        <div className="flex flex-col gap-4 text-center lg:text-left">
          <img
            src={Romlek}
            alt="Romlek"
            className="h-20 w-20 sm:h-32 sm:w-32 lg:h-40 lg:w-40 object-contain mx-auto lg:mx-0"
          />
          <p className="text-sm text-gray-400 leading-relaxed max-w-[260px] sm:max-w-[220px] mx-auto lg:mx-0">
            ជាគេហទំព៍រដែលជួយផ្សបផ្សាយការចែករំលែកដល់មនុស្សដែលកំពុងត្រូវការរបស់ប្រើប្រាស់.
          </p>
          {/* Social icons */}
          <div className="flex gap-3 mt-2 justify-center lg:justify-start">
            {["f", "t", "w", "p"].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 rounded-full border border-gray-600 flex items-center justify-center text-xs font-bold text-gray-300 hover:bg-white hover:text-[#0d0d1a] transition-colors"
              >
                {icon.toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-3 text-center lg:text-left">
          <p className="font-bold text-white text-sm uppercase tracking-wider mb-1 mt-16">
            តំណភ្ជាប់
          </p>
          <div className="h-0.5 w-8 bg-red-500 mb-2 mx-auto lg:mx-0" />
          {["ទំព័រដើម", "អំំពីយើង", "ទំនាក់ទំនង", "ឯកជនភាព"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Column 3: Newsletter */}
        <div className="flex flex-col gap-3 text-center lg:text-left">
          <p className="font-bold text-white text-sm uppercase tracking-wider mb-1 mt-16">
            តាមដានជាមួយយើង
          </p>
          <div className="h-0.5 w-8 bg-red-500 mb-2 mx-auto lg:mx-0" />
          <p className="text-sm text-gray-400 leading-relaxed max-w-[280px] sm:max-w-none mx-auto lg:mx-0">
            ជាវដើម្បីទទួលបានការធ្វើបច្ចុប្បន្នភាពមុនគេ
          </p>
          <div className="flex items-center border border-gray-600 rounded-sm overflow-hidden mt-2 w-full max-w-xs sm:max-w-sm mx-auto lg:mx-0">
            <span className="pl-3 text-gray-400 text-sm">✉</span>
            <input
              type="email"
              placeholder="បញ្ចូលអុីមែលអ្នក"
              className="flex-1 min-w-0 bg-transparent text-sm text-white placeholder-gray-500 px-3 py-2 outline-none"
            />
            <button className="px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors text-sm shrink-0">
              →
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
