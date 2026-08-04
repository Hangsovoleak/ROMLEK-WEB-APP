import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const members = [
  {
    name: "រ៉ន ហង្សសុវល័ក្ខ",
    role: "Developer",
    photo: "https://i.pinimg.com/736x/17/56/f5/1756f5f463948571e94d022212f03b6e.jpg",
    description: "Backend specialist focused on scalable cloud architecture and database performance."
  },
  {
    name: "ម៉ុន ណារា",
    role: "Developer",
    photo: "https://i.pinimg.com/736x/c1/4a/7a/c14a7a952a63c8f721cf4d199e80979c.jpg",
    description: "Backend specialist focused on scalable cloud architecture and database performance."
  },
  {
    name: "ភឿន សូលីតា",
    role: "Developer",
    photo: "https://i.pinimg.com/736x/43/96/07/4396073e1cb438c94c986d705b33f92a.jpg",
    description: "Backend specialist focused on scalable cloud architecture and database performance."
  },
  {
    name: "យីន សុរិយា",
    role: "Developer",
    photo: "https://i.pinimg.com/1200x/35/3d/dc/353ddc2f2e2f29d7075ba5e672d6cfdf.jpg",
    description: "Backend specialist focused on scalable cloud architecture and database performance."
  },
];

function TeamSection() {
  const khmerFontClass = {
    fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
  };

  return (
    <section className="w-full bg-slate-50 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Title Container with adequate bottom padding to avoid overlap */}
        <div className="text-center mb-24">
          <h2
            className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
            style={khmerFontClass}
          >
            អភិវឌ្ឍន៍ដោយនិស្សិត
          </h2>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-x-6">
          {members.map((member) => (
            <div
              key={member.name}
              className="relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-lg dark:shadow-2xl pt-16 pb-6 px-5 flex flex-col justify-between items-center text-center transition-all duration-300 hover:-translate-y-1"
            >
              {/* Floating Avatar */}
              <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full ring-4 ring-white dark:ring-slate-900 shadow-md overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="w-full space-y-2">
                <h3
                  className="text-lg font-bold text-slate-900 dark:text-white leading-tight min-h-[2.5rem] flex items-center justify-center"
                  style={khmerFontClass}
                >
                  {member.name}
                </h3>

                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  ({member.role})
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-2">
                  {member.description}
                </p>
              </div>

              {/* Social Buttons */}
              <div className="flex justify-center items-center gap-3 pt-6 w-full">
                <a
                  href="#"
                  aria-label={`Github of ${member.name}`}
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors"
                >
                  <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
                </a>

                <a
                  href="#"
                  aria-label={`Telegram of ${member.name}`}
                  className="w-10 h-10 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center transition-colors"
                >
                  <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamSection;