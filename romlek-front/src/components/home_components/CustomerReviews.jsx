import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Alina Meow",
    avatar: "/src/assets/Ellipse 2.png",
    rating: 5,
    message:
      "They are selling a good quality plants. I’m planning to buy more.",
  },
  {
    id: 2,
    name: "Alina Meow",
    avatar: "/src/assets/Ellipse 2.png",
    rating: 5,
    message:
      "They are selling a good quality plants. I’m planning to buy more.",
  },
  {
    id: 3,
    name: "Alina Meow",
    avatar: "/src/assets/Ellipse 2.png",
    rating: 5,
    message:
      "They are selling a good quality plants. I’m planning to buy more.",
  },
];

function ReviewCard({ review }) {
  return (
    <article className="relative pt-3">
      <div className="relative min-h-[230px] overflow-hidden rounded-b-[42px] rounded-t-[38px] border-2 border-gray-200 bg-[#334495] px-6 pb-8 pt-12 shadow-sm">
        {/* Curved top decoration */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 45"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 top-0 h-[34px] w-full"
        >
          <path
            d="M0,20 C55,0 135,29 200,16 C275,2 335,0 400,20 L400,0 L0,0 Z"
            fill="white"
          />
        </svg>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white/70 bg-white">
              <img
                src={review.avatar}
                alt={`${review.name} profile`}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-[17px] font-bold text-white">
                {review.name}
              </h3>

              <div
                className="mt-1 flex items-center gap-1"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar
                    key={index}
                    className={`text-[14px] ${
                      index < review.rating
                        ? "text-yellow-300"
                        : "text-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-9 text-[16px] leading-6 text-white/95">
            {review.message}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function CustomerReviews() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section title */}
        <div className="relative mx-auto w-fit px-5 py-2">
          <span className="absolute bottom-0 left-0 h-8 w-px bg-[#9CA4B8]" />
          <span className="absolute bottom-0 left-0 h-px w-10 bg-[#9CA4B8]" />

          <span className="absolute right-0 top-0 h-8 w-px bg-[#9CA4B8]" />
          <span className="absolute right-0 top-0 h-px w-10 bg-[#9CA4B8]" />

          <h2 className="text-center text-[28px] font-bold text-[#111936] sm:text-[34px]">
            Customer Review
          </h2>
        </div>

        {/* Review cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
