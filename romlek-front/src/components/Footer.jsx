// // import Romlek from "../assets/RomlekSticker.png";
// // import ITE from "../assets/ITE.png";

// // export default function Footer() {
// //   return (
// //     <footer className="bg-[#2B3a89] text-white py-10">
// //       <div className="max-w-6xl mx-auto w-full gap-8 px-8 grid grid-cols-[2fr_1fr_2fr] md:grid grid-cols-2 sm:grid grid-cols-1col ">
// //         {/* Left Column: Logos & Info */}
// //         <div className="flex flex-col gap-4">
// //           {/* Logos side by side, same size */}
// //           <div className="flex gap-4 items-center">
// //             <img
// //               src={Romlek}
// //               alt="Romlek"
// //               className="h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 object-contain"
// //             />
// //             <img
// //               src={ITE}
// //               alt="ITE"
// //               className="h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 object-contain"
// //             />
// //           </div>

// //           <div>
// //             <p className="text-start text-sm leading-relaxed">
// //               This is an online donate product platform use as benefit
// //             </p>
// //             <p className="text-start text-sm leading-relaxed">
// //               for all the people who needed to use
// //             </p>
// //           </div>

// //           <div className="flex gap-4 text-sm font-semibold">
// //             <a href="#" className="hover:underline">
// //               FB
// //             </a>
// //             <a href="#" className="hover:underline">
// //               TW
// //             </a>
// //             <a href="#" className="hover:underline">
// //               LI
// //             </a>
// //           </div>
// //         </div>

// //         {/* mid lane */}
// //         <div className="flex flex-col gap-3 m-12 text-start ">
// //           <p className="font-bold">Quick Links</p>
// //           <a>Home</a>
// //           <a>Plant type</a>
// //           <a>Contact</a>
// //           <a>Privacy</a>
// //         </div>
// //         {/* bottom lane*/}
// //         <div className=" flex flex-col ">
// //           <p className="font-bold text-base my-10">For every updates</p>
// //           <div className="flex ml-36 ">
// //             <input
// //               type="email"
// //               placeholder="Enter your email"
// //               className="bg-[#2B3a89] border border-white rounded-sm  text-sm px-4 py-2"
// //             ></input>
// //             <button className="bg-white text-blue-800 font-bold text-xs hover:bg-blue-600 px-3 py-2">
// //               Subcribe
// //             </button>
// //           </div>
// //           <p className="text-sm text-blue-200 mt-20">© All right reserve</p>
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // }

// import Romlek from "../assets/RomlekSticker.png";
// import ITE from "../assets/ITE.png";

// export default function Footer() {
//   return (
//     <footer className="bg-[#2B3a89] text-white py-10">
//       <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_2fr] gap-8 px-6 sm:px-8">
//         <div className="flex flex-col gap-4 ml-6 md:ml-4">
//           <div className="flex gap-4 items-center">
//             <img
//               src={Romlek}
//               alt="Romlek"
//               className="h-32 w-32 lg:h-40 lg:w-40 object-contain"
//             />
//             <img
//               src={ITE}
//               alt="ITE"
//               className="h-32 w-32 lg:h-40 lg:w-40 object-contain"
//             />
//           </div>

//           <div className="max-w-sm">
//             <p className="text-start text-sm leading-relaxed">
//               This is an online donate product platform use as benefit for all
//               the people who needed to use
//             </p>
//           </div>

//           <div className="flex gap-4 text-sm font-semibold mt-2">
//             <a href="#" className="hover:underline">
//               FB
//             </a>
//             <a href="#" className="hover:underline">
//               TW
//             </a>
//             <a href="#" className="hover:underline">
//               LI
//             </a>
//           </div>
//         </div>

//         {/* Column 2: Quick Links */}
//         <div className="flex flex-col gap-3 lg:ml-24 md:ml-64 md:mt-10 ">
//           <p className="font-bold text-lg ">Quick Links</p>
//           <a
//             href="#"
//             className="hover:underline text-sm text-gray-200 hover:text-white"
//           >
//             Home
//           </a>
//           <a
//             href="#"
//             className="hover:underline text-sm text-gray-200 hover:text-white"
//           >
//             Plant type
//           </a>
//           <a
//             href="#"
//             className="hover:underline text-sm text-gray-200 hover:text-white"
//           >
//             Contact
//           </a>
//           <a
//             href="#"
//             className="hover:underline text-sm text-gray-200 hover:text-white"
//           >
//             Privacy
//           </a>
//         </div>
//         {/* Bottom lane */}
//         <div className=" md:col-span-2 lg:col-span-1 flex flex-col items-center ">
//           <p className="font-bold text-base my-10">For every updates</p>
//           <div className="flex lg:ml-36 ml-10  ">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="bg-[#2B3a89] border border-white rounded-sm  text-sm px-4 py-2"
//             ></input>
//             <button className="bg-white text-blue-800 font-bold text-xs hover:bg-blue-600 px-3 py-2">
//               Subcribe
//             </button>
//           </div>
//           <p className="text-sm text-blue-200 mt-20">© All right reserve</p>
//         </div>
//       </div>
//     </footer>
//   );
// }

import Romlek from "../assets/RomlekSticker.png";

export default function Footer() {
  return (
    <footer className="bg-[#0d0d1a] text-white">
      {/* Main footer content */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
        {/* Column 1: Brand */}
        <div className="flex flex-col gap-4">
          <img src={Romlek} alt="Romlek" className="h-40 w-40 object-contain" />
          <p className="text-sm text-gray-400 leading-relaxed max-w-[220px]">
            ជាគេហទំព៍រដែលជួយផ្សបផ្សាយការចែករំលែកដល់មនុស្សដែលកំពុងត្រូវការរបស់ប្រើប្រាស់.
          </p>
          {/* Social icons */}
          <div className="flex gap-3 mt-2">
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
        <div className="flex flex-col gap-3 mt-16">
          <p className="font-bold text-white text-sm uppercase tracking-wider mb-1">
            តំណភ្ជាប់
          </p>
          <div className="h-0.5 w-8 bg-red-500 mb-2" />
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
        <div className="flex flex-col gap-3 mt-16">
          <p className="font-bold text-white text-sm uppercase tracking-wider mb-1">
            តាមដានជាមួយយើង
          </p>
          <div className="h-0.5 w-8 bg-red-500 mb-2" />
          <p className="text-sm text-gray-400 leading-relaxed">
            ជាវដើម្បីទទួលបានការធ្វើបច្ចុប្បន្នភាពមុនគេ
          </p>
          <div className="flex items-center border border-gray-600 rounded-sm overflow-hidden mt-2">
            <span className="pl-3 text-gray-400 text-sm">✉</span>
            <input
              type="email"
              placeholder="បញ្ចូលអុីមែលអ្នក"
              className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 px-3 py-2 outline-none"
            />
            <button className="px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors text-sm">
              →
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
