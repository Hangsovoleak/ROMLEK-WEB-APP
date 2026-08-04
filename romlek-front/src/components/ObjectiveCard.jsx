const objectives = [
  {
    title: "តម្រូវការ",
    description:
      "ស្វែងយល់ពីតម្រូវការជាក់ស្តែងរបស់អ្នកប្រើប្រាស់ និងសហគមន៍ ដើម្បីរចនាដំណោះស្រាយឱ្យសមស្រប។",
  },
  {
    title: "ការចែករំលែក",
    description:
      "បង្កើតបរិយាកាសសម្រាប់ការចែករំលែកចំណេះដឹង បទពិសោធន៍ និងធនធានរវាងសមាជិកទាំងអស់។",
  },
  {
    title: "ផលប្រយោជន៍",
    description:
      "ធានាថាអ្នកប្រើប្រាស់គ្រប់រូបទទួលបានផលប្រយោជន៍ជាក់ស្តែង ពីព័ត៌មាន និងសេវាកម្មដែលបានផ្តល់ជូន។",
  },
];

function ObjectiveCard() {
  return (
    <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className="text-center font-bold text-white mb-14"
          style={{
            fontFamily:
              "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
            fontSize: "clamp(2rem,5vw,3rem)",
            textShadow: "0 0 20px rgba(96,165,250,.35)",
          }}
        >
          វត្ថុបំណង
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {objectives.map((item) => (
            <div
              key={item.title}
              className="
                group
                rounded-2xl
                border border-slate-700/60
                bg-slate-900/80
                backdrop-blur-md
                shadow-2xl
                overflow-hidden
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-blue-500/60
                hover:shadow-blue-500/20
              "
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-700 to-indigo-700 py-5">
                <h3
                  className="text-center text-xl font-bold text-white"
                  style={{
                    fontFamily:
                      "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
                  }}
                >
                  {item.title}
                </h3>
              </div>

              {/* Body */}
              <div
                className="px-6 py-8 text-center text-slate-300 leading-loose"
                style={{
                  fontFamily:
                    "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
                }}
              >
                {item.description}
              </div>

              {/* Bottom Accent */}
              <div className="h-1 w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ObjectiveCard;