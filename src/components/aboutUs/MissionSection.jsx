function MissionSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-8">
      <h2
        className="font-bold mb-6 text-start"
        style={{
          color: "var(--text-h)",
          fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
          fontSize: "clamp(2rem, 5vw, 3rem)",
        }}
      >
        បេសកកម្ម
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        <p
          className="leading-loose text-justify"
          style={{
            color: "var(--text)",
            fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
          }}
        >
          ផ្តល់នូវបទពិសោធន៍ប្រើប្រាស់ដ៏ល្អឥតខ្ចោះ តាមរយៈការរចនាចំណុចប្រទាក់ដែលងាយស្រួល
          ប្រើប្រាស់ សម្រាប់អ្នកគ្រប់វ័យ និងគ្រប់កម្រិតជំនាញបច្ចេកទេស។ យើងប្តេជ្ញាថែរក្សា
          គុណភាព និងភាពត្រឹមត្រូវនៃខ្លឹមសារជានិច្ច។
        </p>

        <p
          className="leading-loose text-justify"
          style={{
            color: "var(--text)",
            fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
          }}
        >
          លើកកម្ពស់ការសហការរវាងសមាជិកសហគមន៍ តាមរយៈឧបករណ៍ និងមុខងារដែលអនុញ្ញាតឱ្យ
          មានការចែករំលែក និងផ្លាស់ប្តូរគំនិតយ៉ាងរលូន ដើម្បីជំរុញការអភិវឌ្ឍប្រកបដោយ
          និរន្តរភាព។
        </p>
      </div>
    </section>
  );
}

export default MissionSection;