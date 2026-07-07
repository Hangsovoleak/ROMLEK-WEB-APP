import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF } from "@fortawesome/free-brands-svg-icons";

const members = [
  {
    name: "រ៉ន ហង្សសុវល័ក្ខ",
    role: "Developer",
    photo: "https://i.pinimg.com/736x/17/56/f5/1756f5f463948571e94d022212f03b6e.jpg",
  },
  {
    name: "ម៉ុន ណារា",
    role: "Developer",
    photo: "https://i.pinimg.com/736x/c1/4a/7a/c14a7a952a63c8f721cf4d199e80979c.jpg",
  },
  {
    name: "ភឿន សូលីតា",
    role: "Developer",
    photo: "https://i.pinimg.com/736x/43/96/07/4396073e1cb438c94c986d705b33f92a.jpg",
  },
  {
    name: "យីន សុរិយា",
    role: "Developer",
    photo: "https://i.pinimg.com/1200x/35/3d/dc/353ddc2f2e2f29d7075ba5e672d6cfdf.jpg",
  },
];

function TeamSection() {
  return (
    <section
      className="max-w-5xl mx-auto px-6 py-16"
      style={{
        fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
      }}
    >
      <h2
        className="text-3xl font-bold text-center mb-10"
        style={{ color: "var(--text-h)" }}
      >
        អភិវឌ្ឍន៍ដោយនិស្សិត
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {members.map((member) => (
          <div
            key={member.name}
            className="rounded-lg overflow-hidden shadow-lg text-center transition-all duration-300"
            style={{
              background: "var(--card-bg)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow)",
            }}
          >
            <img
              src={member.photo}
              alt={member.name}
              className="w-full h-40 object-cover"
            />

            <div className="p-4">
              <h3
                className="font-semibold"
                style={{ color: "var(--text-h)" }}
              >
                {member.name}
              </h3>

              <p
                className="text-xs mb-3"
                style={{ color: "var(--text-muted)" }}
              >
                {member.role}
              </p>

              <div
                className="flex justify-center gap-4"
                style={{ color: "var(--text-muted)" }}
              >
                <a
                  href="#"
                  aria-label={`Telegram of ${member.name}`}
                  className="hover:opacity-80 transition-opacity"
                >
                  <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
                </a>

                <a
                  href="#"
                  aria-label={`Facebook of ${member.name}`}
                  className="hover:opacity-80 transition-opacity"
                >
                  <FontAwesomeIcon icon={faFacebookF} className="w-4 h-4" />
                </a>

                <a
                  href="#"
                  aria-label={`Email ${member.name}`}
                  className="hover:opacity-80 transition-opacity"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TeamSection;