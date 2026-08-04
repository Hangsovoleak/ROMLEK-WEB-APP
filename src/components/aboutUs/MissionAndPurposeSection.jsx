import React from "react";
import { Target, Compass, BookOpen, ShieldCheck, Users, Lightbulb } from "lucide-react";

export default function MissionAndPurposeSection() {
  const khmerFontClass = {
    fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
  };

  const values = [
    {
      icon: <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "គុណភាពអាន",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "ភាពត្រឹមត្រូវ",
    },
    {
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "សហគមន៍",
    },
    {
      icon: <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "ការអភិវឌ្ឍ",
    },
  ];

  return (
    <section className="relative w-full py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto text-center">
        {/* Top Header Tag & Title */}
        <p
          className="text-xs uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 mb-2"
          style={khmerFontClass}
        >
          អំពីយើង
        </p>
        <h2
          className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-12 leading-snug"
          style={khmerFontClass}
        >
          អត្តសញ្ញាណ គោលបំណង និង បេសកកម្ម
        </h2>

        {/* Card Container Structure */}
        <div className="relative pt-6">
          
          {/* Floating Top Banner Card (Values / Icons Bar) */}
          <div className="relative z-20 max-w-3xl mx-auto bg-blue-600 dark:bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-600/10 dark:shadow-none p-6 sm:p-8 transform -mb-10 transition-colors duration-300 border border-blue-500/30 dark:border-none">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-center">
              {values.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2.5 group cursor-pointer"
                >
                  <div className="p-2.5 rounded-xl bg-white/15 group-hover:bg-white/25 dark:bg-white/20 dark:group-hover:bg-white/30 transition-all duration-200 shadow-inner">
                    {item.icon}
                  </div>
                  <span
                    className="text-xs sm:text-sm font-semibold text-blue-50"
                    style={khmerFontClass}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content Card */}
          {/* Light Mode: Clean White Card with Subtle Border/Shadow | Dark Mode: Blue BG */}
          <div className="relative z-10 bg-white dark:bg-blue-950/80 rounded-3xl shadow-xl shadow-slate-200/60 dark:shadow-2xl border border-slate-200 dark:border-blue-800/60 pt-16 pb-10 px-6 sm:px-12 text-left transition-colors duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-blue-800/70">
              
              {/* Left Side: Purpose (គោលបំណង) */}
              <div className="space-y-4 pt-4 md:pt-0">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/60 border border-blue-100 dark:border-blue-700/50 text-blue-600 dark:text-blue-300 shadow-sm dark:shadow-none">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                    style={khmerFontClass}
                  >
                    គោលបំណង
                  </h3>
                </div>
                <p
                  className="text-slate-600 dark:text-blue-100/90 text-sm sm:text-base leading-relaxed text-justify"
                  style={khmerFontClass}
                >
                  គេហទំព័រនេះត្រូវបានបង្កើតឡើងក្នុងគោលបំណងជួយសម្រួលដល់និស្សិត
                  និងអ្នកចាប់អារម្មណ៍ក្នុងការស្វែងរកព័ត៌មាន ចែករំលែកចំណេះដឹង
                  និងភ្ជាប់ទំនាក់ទំនងគ្នាទៅវិញទៅមក។ តាមរយៈវេទិកានេះ
                  អ្នកប្រើប្រាស់អាចទទួលបានធនធានចាំបាច់សម្រាប់ការសិក្សា
                  ការងារ និងការអភិវឌ្ឍខ្លួនឯងប្រកបដោយប្រសិទ្ធភាព។
                </p>
              </div>

              {/* Right Side: Mission (បេសកកម្ម) */}
              <div className="space-y-4 pt-8 md:pt-0 md:pl-12">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/60 border border-blue-100 dark:border-blue-700/50 text-blue-600 dark:text-blue-300 shadow-sm dark:shadow-none">
                    <Compass className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                    style={khmerFontClass}
                  >
                    បេសកកម្ម
                  </h3>
                </div>
                <p
                  className="text-slate-600 dark:text-blue-100/90 text-sm sm:text-base leading-relaxed text-justify"
                  style={khmerFontClass}
                >
                  ផ្តល់នូវបទពិសោធន៍ប្រើប្រាស់ដ៏ល្អឥតខ្ចោះ តាមរយៈការរចនាចំណុចប្រទាក់ដែលងាយស្រួលប្រើប្រាស់
                  សម្រាប់អ្នកគ្រប់វ័យ និងគ្រប់កម្រិតជំនាញបច្ចេកទេស។ យើងប្តេជ្ញាថែរក្សាគុណភាព
                  និងភាពត្រឹមត្រូវនៃខ្លឹមសារជានិច្ច ព្រមទាំងលើកកម្ពស់ការសហការ និងការផ្លាស់ប្តូរគំនិតក្នុងសហគមន៍។
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}