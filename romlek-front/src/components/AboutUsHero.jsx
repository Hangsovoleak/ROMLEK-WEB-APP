// import React from "react";
// import aboutHero from "../assets/about-hero.jpg";

// export default function AboutUsHero({
//   imageUrl = aboutHero,
//   title = "អំពីពួកយើង",
//   subtitle = "យើងជឿជាក់លើតម្លៃនៃការអាន និងការជម្រុញឲ្យកុមារស្គាល់ពិភពចំណេះដឹងតាមរយៈការចែករំលែកសៀវភៅ",
// }) {
//   return (
//     <section
//       className="relative w-full h-[320px] md:h-[380px] flex items-center justify-center overflow-hidden"
//       aria-label="About us"
//     >
//       {/* Background photo */}
//       <img
//         src={imageUrl}
//         alt=""
//         aria-hidden="true"
//         className="absolute inset-0 w-full h-full object-cover"
//       />

//       {/* Dark overlay */}
//       {/* <div className="absolute inset-0 bg-black/50" /> */}

//       {/* Optional gradient for even better contrast */}
//       <div className="absolute inset-0 hidden dark:block bg-gradient-to-t from-black/70 via-black/40 to-black/30" />

//       {/* Content */}
//       <div className="relative z-10 text-center px-6 max-w-3xl">
//         <h2
//           className="font-bold text-white"
//           style={{
//             fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
//             fontSize: "clamp(2rem, 5vw, 3rem)",
//             textShadow: "0 3px 12px rgba(0,0,0,0.6)",
//           }}
//         >
//           {title}
//         </h2>

//         <p
//           className="mt-4 text-white/95 leading-relaxed"
//           style={{
//             fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
//             fontSize: "clamp(1rem, 1.8vw, 1.1rem)",
//             textShadow: "0 2px 8px rgba(0,0,0,0.5)",
//           }}
//         >
//           {subtitle}
//         </p>
//       </div>
//     </section>
//   );
// }

import React from "react";
import aboutHero from "../assets/about-hero.png";

export default function AboutUsHero({
  imageUrl = aboutHero,
  title = "អំពីពួកយើង",
  subtitle = "យើងជឿជាក់លើតម្លៃនៃការអាន និងការជម្រុញឲ្យកុមារស្គាល់ពិភពចំណេះដឹងតាមរយៈការចែករំលែកសៀវភៅ",
}) {
  return (
    <section
      className="relative w-full h-[320px] md:h-[380px] flex items-center justify-center overflow-hidden"
      aria-label="About us"
    >
      {/* Background photo */}
      <img
        src={imageUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      {/* <div className="absolute inset-0 bg-black/50" /> */}

      {/* Optional gradient for even better contrast */}
      <div className="absolute inset-0 hidden dark:block bg-gradient-to-t from-black/70 via-black/40 to-black/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h2
          className="font-bold text-white"
          style={{
            fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            textShadow: "0 3px 12px rgba(0,0,0,0.6)",
          }}
        >
          {title}
        </h2>

        <p
          className="mt-4 text-white/95 leading-relaxed"
          style={{
            fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
            fontSize: "clamp(1rem, 1.8vw, 1.1rem)",
            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
