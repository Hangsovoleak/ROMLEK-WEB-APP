import {
  IoFlashOutline,
  IoTimeOutline,
  IoDocumentTextOutline,
} from "react-icons/io5";

const statistics = [
  {
    value: "14K+",
    label: "products",
  },
  {
    value: "10K+",
    label: "monthly reviews",
  },
  {
    value: "20K+",
    label: "users",
  },
];

const activityItems = [
  {
    icon: IoFlashOutline,
    text: "No fee to start fundraising",
  },
  {
    icon: IoTimeOutline,
    text: "1 donation made every second",
  },
  {
    icon: IoDocumentTextOutline,
    text: "Fundraisers started daily",
  },
];

function ActivitySeparator() {
  return (
    <div
      aria-hidden="true"
      className="hidden h-px w-14 border-t border-dashed border-white/50 md:block lg:w-20"
    />
  );
}

export default function CommunityStats() {
  return (
    <section className="w-full bg-white">
      {/* Main statistics area */}
      <div className="mx-auto flex min-h-[280px] max-w-6xl flex-col items-center justify-center px-5 py-14 text-center sm:px-8 md:min-h-[310px] md:py-16">
        <h2 className="max-w-3xl text-[24px] font-bold leading-tight text-[#101735] sm:text-[28px] md:text-[32px]">
          Where we donating and sharing between our community
        </h2>

        <div className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 md:mt-14">
          {statistics.map((statistic) => (
            <div
              key={statistic.label}
              className="flex flex-col items-center justify-center"
            >
              <p className="text-[30px] font-extrabold leading-none text-[#101735] sm:text-[32px]">
                {statistic.value}
              </p>

              <p className="mt-2 text-[16px] font-semibold text-gray-500">
                {statistic.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom activity strip */}
      <div className="w-full bg-[#34469c]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-5 py-5 text-white sm:px-8 md:min-h-[68px] md:flex-row md:gap-4 md:py-3">
          {activityItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.text} className="contents">
                <div className="flex items-center justify-center gap-2 text-center">
                  <Icon className="shrink-0 text-[19px] text-white" />

                  <span className="text-[16px] font-medium text-white/90">
                    {item.text}
                  </span>
                </div>

                {index < activityItems.length - 1 && <ActivitySeparator />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
