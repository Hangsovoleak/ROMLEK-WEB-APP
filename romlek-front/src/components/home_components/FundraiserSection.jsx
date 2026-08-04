const images = [
  {
    src: "/src/assets/give.jpg",
    rotate: "-20deg",
    top: "90px",
    left: "5%",
  },
  {
    src: "/src/assets/family.jpg",
    rotate: "-10deg",
    top: "40px",
    left: "22%",
  },
  {
    src: "/src/assets/Wagnific.jpg",
    rotate: "0deg",
    top: "15px",
    left: "40%",
  },
  {
    src: "/src/assets/downloadd.jpg",
    rotate: "10deg",
    top: "40px",
    left: "58%",
  },
  {
    src: "/src/assets/2kids.jpg",
    rotate: "20deg",
    top: "90px",
    left: "75%",
  },
];

export default function FundraiserSection() {
  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Small Badge */}
        <div className="flex justify-center mb-8">
          <span className="bg-[#2F3B93] text-white text-sm px-6 py-2 rounded-lg font-medium">
            ស្វែងរកអង្គការ
          </span>
        </div>

        {/* Arc Images */}
        <div className="relative h-[260px] w-full max-w-5xl mx-auto">
          {images.map((item, index) => (
            <div
              key={index}
              className="absolute"
              style={{
                left: item.left,
                top: item.top,
                transform: `rotate(${item.rotate})`,
              }}
            >
              <img
                src={item.src}
                alt=""
                className="w-[170px] h-[120px] object-cover rounded-[26px] shadow-lg"
              />
            </div>
          ))}
        </div>

        {/* Title */}
        <div className="text-center mt-2">
          <h2 className="text-[56px] leading-tight font-bold text-[#1E2758]">
            Where successful
            <br />
            fundraisers start
          </h2>
        </div>
      </div>
    </section>
  );
}
