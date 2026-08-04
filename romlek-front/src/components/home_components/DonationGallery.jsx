const galleryImages = [
  {
    src: "/src/assets/Rectangle 44.png",
    alt: "Team members placing their hands together",
    className: "col-span-2",
  },
  {
    src: "/src/assets/Rectangle 48.png",
    alt: "Volunteers helping members of the community",
    className: "col-span-1",
  },
  {
    src: "/src/assets/Rectangle 47.png",
    alt: "Person holding a positive message in public",
    className: "col-span-1",
  },
  {
    src: "/src/assets/type4.jpg.png",
    alt: "Community housing building",
    className: "col-span-1",
  },
  {
    src: "/src/assets/Rectangle 46.png",
    alt: "Hand placing clothing inside a donation box",
    className: "col-span-1",
  },
  {
    src: "/src/assets/Rectangle 45.png",
    alt: "Community members standing together in a circle",
    className: "col-span-2",
  },
];

export default function DonationGallery() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[28px] font-bold leading-tight text-[#171923] sm:text-[34px]">
            Start Your First Donation
          </h2>

          <p className="mt-3 text-[16px] text-gray-500">
            Get the best price products that still in good condition
          </p>
        </div>

        {/* Image grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {galleryImages.map((image, index) => (
            <div
              key={image.src}
              className={`group relative overflow-hidden rounded-[16px] bg-gray-100 ${
                image.className
              } ${
                index < 3 ? "h-[190px] sm:h-[230px]" : "h-[180px] sm:h-[220px]"
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
              />

              {/* Soft hover overlay */}
              <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
