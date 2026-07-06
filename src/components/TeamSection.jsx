// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faPaperPlane, faEnvelope } from "@fortawesome/free-solid-svg-line-icons";
// import { faFacebookF } from "@fortawesome/free-brands-svg-icons";

// const members = [
//   {
//     name: "រ៉ន ហង្សសុវល័ក្ខ",
//     role: "អ្នកអភិវឌ្ឍន៍កម្មវិធី",
//     photo: "https://i.pinimg.com/736x/17/56/f5/1756f5f463948571e94d022212f03b6e.jpg",
//   },
//   {
//     name: "ម៉ុន ណារា",
//     role: "អ្នករចនាចំណុចប្រទាក់",
//     photo: "https://ui-avatars.com/api/?name=Min+Nara&background=2c3a5e&color=fff&size=200",
//   },
//   {
//     name: "ត្រឿន សូលិតា",
//     role: "អ្នកគ្រប់គ្រងគម្រោង",
//     photo: "https://i.pinimg.com/736x/17/56/f5/1756f5f463948571e94d022212f03b6e.jpg",
//   },
//   {
//     name: "យីន សុរិយា",
//     role: "អ្នកអភិវឌ្ឍន៍ខាងក្រោយ",
//     photo: "https://i.pinimg.com/736x/17/56/f5/1756f5f463948571e94d022212f03b6e.jpg",
//   },
// ];

// function TeamSection() {
//   return (
//     <section className="max-w-5xl mx-auto px-6 py-16">
//       <h2 className="text-3xl font-bold text-[#1E2A47] text-center mb-10">
//         អភិវឌ្ឍន៍ដោយនិស្សិត
//       </h2>
//       <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
//         {members.map((member) => (
//           <div
//             key={member.name}
//             className="bg-[#1E2A47] rounded-lg overflow-hidden shadow-lg text-center"
//           >
//             <img
//               src={member.photo}
//               alt={member.name}
//               className="w-full h-40 object-cover"
//             />
//             <div className="p-4">
//               <h3 className="text-white font-semibold">{member.name}</h3>
//               <p className="text-gray-300 text-xs mb-3">{member.role}</p>
//               <div className="flex justify-center gap-4 text-gray-300">
//                 <a href="#" aria-label={`Telegram of ${member.name}`} className="hover:text-white">
//                   <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
//                 </a>
//                 <a href="#" aria-label={`Facebook of ${member.name}`} className="hover:text-white">
//                   <FontAwesomeIcon icon={faFacebookF} className="w-4 h-4" />
//                 </a>
//                 <a href="#" aria-label={`Email ${member.name}`} className="hover:text-white">
//                   <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default TeamSection;