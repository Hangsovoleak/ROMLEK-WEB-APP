const features = [
  {
    text: "Donation",
    className: "left-[24%] top-[18px] sm:left-[28.5%] sm:top-[24px]",
  },
  {
    text: "Good Price",
    className: "right-[24%] top-[18px] sm:right-[28.5%] sm:top-[24px]",
  },
  {
    text: "Products",
    className: "left-[4%] top-[42%] sm:left-[13%] sm:top-[45%]",
  },
  {
    text: "Reusable",
    className: "right-[4%] top-[42%] sm:right-[13%] sm:top-[45%]",
  },
];

export default function CircleFeature() {
  return (
    <section className="relative h-[240px] w-full overflow-hidden bg-white sm:h-[270px]">
      {/* Arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <ellipse
          cx="500"
          cy="318"
          rx="445"
          ry="290"
          fill="none"
          stroke="#8EA0E8"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Labels */}
      {features.map((feature) => (
        <div
          key={feature.text}
          className={`absolute z-20 ${feature.className}`}
        >
          <div className="whitespace-nowrap rounded-[6px] border border-[#9CA8BD] bg-white px-4 py-2 text-[11px] text-[#27324A] shadow-[0_1px_2px_rgba(15,23,42,0.08)]">
            {feature.text}
          </div>
        </div>
      ))}

      {/* Center ring */}
      <div className="absolute left-1/2 top-[46px] z-10 h-[150px] w-[150px] -translate-x-1/2 sm:top-[54px] sm:h-[175px] sm:w-[175px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="absolute inset-0 h-full w-full"
        >
          <circle
            cx="90"
            cy="90"
            r="78"
            fill="white"
            stroke="#A8D8FB"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="17 15"
          />
          <circle
            cx="90"
            cy="90"
            r="78"
            fill="none"
            stroke="#2F4698"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="17 47"
            strokeDashoffset="-2"
          />
        </svg>

        <div className="absolute inset-[18px] flex items-center justify-center rounded-full bg-white">
          <img
            src="/src/assets/RomlekSticker.png"
            alt="Romlek logo"
            className="max-h-[95px] w-[115px] object-contain sm:w-[125px]"
          />
        </div>
      </div>
    </section>
  );
}
