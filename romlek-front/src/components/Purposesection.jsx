function PurposeSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-14">
      <h2
        className="text-start font-bold mb-8"
        style={{
          color: "var(--text-h)",
          fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
          fontSize: "clamp(2rem, 5vw, 3rem)",
        }}
      >
        គោលបំណង
      </h2>

      <p
        className="text-justify leading-loose"
        style={{
          color: "var(--text)",
          fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
          fontSize: "1.15rem",
          lineHeight: "2.2",
        }}
      >
        គេហទំព័រនេះត្រូវបានបង្កើតឡើងក្នុងគោលបំណងជួយសម្រួលដល់និស្សិត
        និងអ្នកចាប់អារម្មណ៍ក្នុងការស្វែងរកព័ត៌មាន ចែករំលែកចំណេះដឹង
        និងភ្ជាប់ទំនាក់ទំនងគ្នាទៅវិញទៅមក។ តាមរយៈវេទិកានេះ
        អ្នកប្រើប្រាស់អាចទទួលបានធនធានចាំបាច់សម្រាប់ការសិក្សា ការងារ
        និងការអភិវឌ្ឍខ្លួនឯងប្រកបដោយប្រសិទ្ធភាព។
      </p>
    </section>
  );
}

export default PurposeSection;
