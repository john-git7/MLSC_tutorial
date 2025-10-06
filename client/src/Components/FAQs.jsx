
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React, { useState } from 'react'

// const FAQs = () => {
//   const [openFAQ, setOpenFAQ] = useState(null)

//   const faqs = [
//     {
//       id: 1,
//       question: "Who can participate in INNOVERGENCE XXV?",
//       answer: "All current students from any college/university can participate. You need a valid student ID and must form a team of exactly 5 members. Whether you're a beginner or advanced coder, there's a place for you in this 24-hour coding adventure!",
//       character: "🦸‍♂️",
//       bubbleColor: "from-blue-500 to-blue-700"
//     },
//     {
//       id: 2,
//       question: "What are the 5 domains I can choose from?",
//       answer: "Choose your battlefield wisely! The 5 domains are: Cybersecurity (defend against digital threats), AI & Machine Learning (create intelligent solutions), Blockchain (build decentralized apps), Cloud Technologies (scalable solutions), and Secure App Development (security-first architecture).",
//       character: "🤖",
//       bubbleColor: "from-purple-500 to-purple-700"
//     },
//     {
//       id: 3,
//       question: "When is the registration deadline?",
//       answer: "Registration closes on October 8, 2025 at 11:59 PM. Don't wait until the last minute - assemble your team early! The hackathon begins on October 11, 2025 at 4:00 PM and runs for 24 hours until October 12, 2025 at 5:00 PM.",
//       character: "⏰",
//       bubbleColor: "from-red-500 to-red-700"
//     },
//     {
//       id: 4,
//       question: "What are the prizes and internship opportunities?",
//       answer: "Winners get more than just glory! 1st Place wins internships with Space Zee Tech Chennai + ₹25,000, 2nd Place gets K7 Computing internships + ₹15,000, 3rd Place receives recognition awards + ₹10,000. Plus special awards for innovation, teamwork, and technical excellence!",
//       character: "🏆",
//       bubbleColor: "from-yellow-500 to-orange-500"
//     },
//     {
//       id: 5,
//       question: "Do I need to bring my own laptop and equipment?",
//       answer: "Yes! Bring your own laptop, chargers, and any development tools you prefer. We'll provide WiFi, workspace, refreshments, and technical support. Make sure your laptop is ready for 24 hours of intense coding - charge those batteries!",
//       character: "💻",
//       bubbleColor: "from-green-500 to-green-700"
//     },
//     {
//       id: 6,
//       question: "Will there be mentors and technical support?",
//       answer: "Absolutely! Industry experts and mentors will be available throughout the 24 hours to guide you. Whether you're stuck on a bug, need architecture advice, or want to brainstorm ideas, our mentor network from Space Zee Tech, K7 Computing, and MLSC will support you.",
//       character: "🧠",
//       bubbleColor: "from-cyan-500 to-cyan-700"
//     },
//     {
//       id: 7,
//       question: "What should I expect during the 24-hour hackathon?",
//       answer: "Get ready for an epic coding marathon! Starting with problem statement reveal at 4 PM, you'll have 24 hours to build your solution. We provide midnight checkpoint sessions, refreshments, and technical support. Final submissions and presentations happen on Day 2 from 4-5 PM.",
//       character: "🚀",
//       bubbleColor: "from-indigo-500 to-indigo-700"
//     },
//     {
//       id: 8,
//       question: "How will projects be judged?",
//       answer: "Projects are evaluated by expert judges from industry partners based on: Innovation & Creativity, Technical Implementation, Problem-solving approach, Team Presentation, and Real-world applicability. Each team gets 5 minutes to present their solution followed by Q&A.",
//       character: "👨‍⚖️",
//       bubbleColor: "from-pink-500 to-pink-700"
//     },
//     {
//       id: 9,
//       question: "Can I form a team with students from different colleges?",
//       answer: "Yes! Cross-college teams are encouraged. Diversity brings different perspectives and skills. Just ensure all 5 members are current students with valid IDs. Use our community channels to find team members if you don't have a complete team yet.",
//       character: "🤝",
//       bubbleColor: "from-teal-500 to-teal-700"
//     },
//     {
//       id: 10,
//       question: "What if I'm a beginner - can I still participate?",
//       answer: "Absolutely! INNOVERGENCE XXV welcomes all skill levels. We have mentors specifically to help beginners, learning resources, and the team environment means you can learn from experienced teammates. Mark your experience level during registration for appropriate support.",
//       character: "🌟",
//       bubbleColor: "from-amber-500 to-amber-700"
//     }
//   ]

//   const toggleFAQ = (id) => {
//     setOpenFAQ(openFAQ === id ? null : id)
//   }

//   return (
//     <section className="py-20 px-4 bg-gradient-to-b from-secondary to-black relative overflow-hidden">
//       {/* Comic book background pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div style={{
//           backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ED1D24' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
//           backgroundSize: '60px 60px'
//         }} className="w-full h-full"></div>
//       </div>

//       <div className="max-w-6xl mx-auto relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="font-heading text-4xl md:text-6xl font-bold text-accent comic-shadow mb-4">
//             MISSION INTEL
//           </h2>
//           <p className="font-body text-xl text-accent/80 max-w-3xl mx-auto mb-8">
//             Got questions about INNOVERGENCE XXV? Our heroes have the answers!
//           </p>
//           <div className="h-1 bg-gradient-to-r from-primary to-highlight mx-auto w-40 mcu-glow"></div>
//         </div>

//         {/* FAQ Grid */}
//         <div className="grid lg:grid-cols-2 gap-6">
//           {faqs.map((faq, index) => (
//             <div key={faq.id} className="relative">
//               {/* Speech Bubble */}
//               <div 
//                 className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
//                   openFAQ === faq.id ? 'scale-105' : ''
//                 }`}
//                 onClick={() => toggleFAQ(faq.id)}
//               >
//                 {/* Main Bubble */}
//                 <div className={`bg-gradient-to-br ${faq.bubbleColor} rounded-3xl p-6 relative comic-panel border-4 border-white shadow-lg`}>
//                   {/* Speech bubble tail */}
//                   <div 
//                     className={`absolute ${
//                       index % 2 === 0 ? 'left-8 -bottom-4' : 'right-8 -bottom-4'
//                     } w-8 h-8 bg-gradient-to-br ${faq.bubbleColor} transform rotate-45 border-r-4 border-b-4 border-white`}
//                   ></div>
                  
//                   {/* Question Header */}
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="flex-1 pr-4">
//                       <h3 className="font-heading text-lg font-bold text-white mb-2">
//                         {faq.question}
//                       </h3>
//                     </div>
//                     <div className="flex-shrink-0">
//                       <div className="text-2xl">{faq.character}</div>
//                     </div>
//                   </div>

//                   {/* Answer (expandable) */}
//                   <div className={`overflow-hidden transition-all duration-500 ${
//                     openFAQ === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
//                   }`}>
//                     <div className="border-t-2 border-white/30 pt-4 mt-4">
//                       <p className="text-white/95 font-body leading-relaxed">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Expand/Collapse Indicator */}
//                   <div className="flex justify-center mt-4">
//                     <div className={`w-6 h-6 bg-white/20 rounded-full flex items-center justify-center transition-transform duration-300 ${
//                       openFAQ === faq.id ? 'rotate-180' : ''
//                     }`}>
//                       <span className="text-white text-sm">▼</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Character Avatar */}
//                 <div className={`absolute ${
//                   index % 2 === 0 ? 'left-2 -bottom-8' : 'right-2 -bottom-8'
//                 } w-16 h-16 bg-secondary rounded-full border-4 border-white flex items-center justify-center text-2xl shadow-lg`}>
//                   {faq.character}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Still have questions? */}
//         <div className="text-center mt-20">
//           <div className="stark-panel rounded-2xl p-8 max-w-2xl mx-auto">
//             <h3 className="font-heading text-2xl font-bold text-highlight mb-4">
//               Still Need Help? 🤔
//             </h3>
//             <p className="font-body text-accent/90 mb-6">
//               Can't find the answer you're looking for? Our MLSC team is here to help!
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <button className="bg-primary hover:bg-red-600 text-white font-body font-bold px-6 py-3 rounded-lg transition-colors duration-300 arc-reactor-pulse">
//                 📧 Contact MLSC
//               </button>
//               <button className="bg-cyan-500 hover:bg-cyan-400 text-secondary font-body font-bold px-6 py-3 rounded-lg transition-colors duration-300">
//                 💬 Join Community
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Quick Tips */}
//         <div className="mt-16">
//           <h3 className="font-heading text-2xl font-bold text-center text-highlight mb-8">
//             QUICK MISSION TIPS ⚡
//           </h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="glass-panel rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
//               <div className="text-4xl mb-3">🎯</div>
//               <h4 className="font-heading text-lg font-bold text-accent mb-2">Start Early</h4>
//               <p className="font-body text-accent/80 text-sm">
//                 Register before October 8th and start planning your project approach
//               </p>
//             </div>
            
//             <div className="glass-panel rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
//               <div className="text-4xl mb-3">👥</div>
//               <h4 className="font-heading text-lg font-bold text-accent mb-2">Team Balance</h4>
//               <p className="font-body text-accent/80 text-sm">
//                 Mix different skills: frontend, backend, design, and domain expertise
//               </p>
//             </div>
            
//             <div className="glass-panel rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
//               <div className="text-4xl mb-3">🚀</div>
//               <h4 className="font-heading text-lg font-bold text-accent mb-2">Stay Focused</h4>
//               <p className="font-body text-accent/80 text-sm">
//                 Choose one domain, plan your MVP, and execute with precision
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default FAQs
