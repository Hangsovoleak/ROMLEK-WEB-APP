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
    <section className="bg-[#1E2A47] py-16">
      <div className="max-w-5xl mx-auto px-6">
        <h2
          className="font-bold text-white text-center mb-10"
          style={{
            fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            textShadow: "0 2px 10px rgba(0,0,0,0.45)",
          }}
        >
          វត្ថុបំណង
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {objectives.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-lg overflow-hidden shadow-lg"
            >
              <h3
                className="text-[#1E2A47] text-lg font-bold text-center py-4"
                style={{
                  fontFamily:
                    "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
                }}
              >
                {item.title}
              </h3>

              <div
                className="bg-[#1E2A47] text-gray-200 text-sm leading-loose text-center px-5 py-6"
                style={{
                  fontFamily:
                    "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
                }}
              >
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ObjectiveCard;