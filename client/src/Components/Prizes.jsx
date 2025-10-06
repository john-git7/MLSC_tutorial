
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React, { useState } from 'react'

// const Prizes = () => {
//   const [hoveredPrize, setHoveredPrize] = useState(null)

//   const prizes = [
//     {
//       id: 1,
//       rank: "1st Place",
//       artifact: "Infinity Gauntlet",
//       icon: "💎",
//       title: "ULTIMATE POWER",
//       mainReward: "Internship Opportunity",
//       company: "Space Zee Tech, Chennai",
//       additionalRewards: [
//         "Certificate of Excellence",
//         "Trophy & Medal",
//         "Cash Prize ₹25,000",
//         "Mentorship Program"
//       ],
//       description: "Harness the power of all six stones and shape the future of technology",
//       gradient: "from-purple-600 via-blue-600 to-cyan-500",
//       glow: "shadow-purple-500/50",
//       borderColor: "border-purple-400"
//     },
//     {
//       id: 2,
//       rank: "2nd Place",
//       artifact: "Mjolnir",
//       icon: "⚡",
//       title: "WORTHY CHAMPION",
//       mainReward: "Internship Opportunity", 
//       company: "K7 Computing",
//       additionalRewards: [
//         "Certificate of Achievement",
//         "Trophy & Medal",
//         "Cash Prize ₹15,000",
//         "Industry Networking"
//       ],
//       description: "Only those worthy of thunder can lift this legendary hammer",
//       gradient: "from-blue-600 via-cyan-500 to-blue-400",
//       glow: "shadow-blue-500/50",
//       borderColor: "border-blue-400"
//     },
//     {
//       id: 3,
//       rank: "3rd Place",
//       artifact: "Captain's Shield",
//       icon: "🛡️",
//       title: "DEFENDER'S HONOR",
//       mainReward: "Recognition Award",
//       company: "MLSC & KARE",
//       additionalRewards: [
//         "Certificate of Participation",
//         "Trophy & Medal", 
//         "Cash Prize ₹10,000",
//         "Course Credits"
//       ],
//       description: "Stand as the first line of defense against impossible odds",
//       gradient: "from-red-600 via-white to-blue-600",
//       glow: "shadow-red-500/50",
//       borderColor: "border-red-400"
//     }
//   ]

//   const specialAwards = [
//     {
//       title: "Best Innovation",
//       icon: "🧠",
//       description: "Most creative and original solution",
//       reward: "Special Recognition + Goodies"
//     },
//     {
//       title: "Best Team Collaboration",
//       icon: "🤝",
//       description: "Outstanding teamwork and coordination",
//       reward: "Team Spirit Award + Certificates"
//     },
//     {
//       title: "Best Technical Implementation",
//       icon: "⚙️",
//       description: "Superior coding and technical execution",
//       reward: "Technical Excellence Badge"
//     },
//     {
//       title: "People's Choice",
//       icon: "❤️",
//       description: "Most liked project by audience",
//       reward: "Popular Vote Trophy"
//     }
//   ]

//   return (
//     <section className="py-20 px-4 bg-gradient-to-b from-secondary to-black relative overflow-hidden">
//       {/* Cosmic Background Effects */}
//       <div className="absolute inset-0">
//         <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute top-3/4 right-1/4 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
//         <div className="absolute bottom-1/4 left-1/3 w-28 h-28 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="font-heading text-4xl md:text-6xl font-bold text-accent comic-shadow mb-4">
//             LEGENDARY REWARDS
//           </h2>
//           <p className="font-body text-xl text-accent/80 max-w-3xl mx-auto mb-8">
//             Claim your place among the heroes and unlock exclusive internship opportunities with leading tech companies
//           </p>
//           <div className="h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-red-500 mx-auto w-40 mcu-glow"></div>
//         </div>

//         {/* Main Prizes */}
//         <div className="grid lg:grid-cols-3 gap-8 mb-16">
//           {prizes.map((prize) => (
//             <div
//               key={prize.id}
//               className={`relative group cursor-pointer transform transition-all duration-500 hover:scale-105 ${
//                 hoveredPrize === prize.id ? 'z-20' : 'z-10'
//               }`}
//               onMouseEnter={() => setHoveredPrize(prize.id)}
//               onMouseLeave={() => setHoveredPrize(null)}
//             >
//               {/* Prize Card */}
//               <div className={`bg-gradient-to-br ${prize.gradient} rounded-2xl p-8 h-full border-2 ${prize.borderColor} ${prize.glow} hover:shadow-2xl transition-all duration-500`}>
//                 {/* Rank Badge */}
//                 <div className="absolute -top-4 -right-4 bg-highlight text-secondary font-heading font-bold px-4 py-2 rounded-full text-sm">
//                   {prize.rank}
//                 </div>

//                 {/* Artifact Icon */}
//                 <div className="text-center mb-6">
//                   <div className="text-6xl mb-4 animate-pulse">{prize.icon}</div>
//                   <h3 className="font-heading text-2xl font-bold text-white mb-2">
//                     {prize.artifact}
//                   </h3>
//                   <div className="font-body text-lg text-white/90 font-semibold">
//                     {prize.title}
//                   </div>
//                 </div>

//                 {/* Main Reward */}
//                 <div className="bg-white/20 rounded-xl p-4 mb-4 backdrop-blur-sm">
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-white mb-1">🎯</div>
//                     <div className="font-heading text-lg font-bold text-white">
//                       {prize.mainReward}
//                     </div>
//                     <div className="font-body text-white/90 text-sm">
//                       {prize.company}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Additional Rewards */}
//                 <div className="space-y-2 mb-4">
//                   {prize.additionalRewards.map((reward, index) => (
//                     <div key={index} className="flex items-center space-x-2">
//                       <div className="w-2 h-2 bg-white rounded-full"></div>
//                       <span className="font-body text-white/90 text-sm">{reward}</span>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Description */}
//                 <p className="font-body text-white/80 text-sm italic text-center">
//                   "{prize.description}"
//                 </p>

//                 {/* Hover Glow Effect */}
//                 <div className={`absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Special Awards */}
//         <div className="stark-panel rounded-2xl p-8">
//           <h3 className="font-heading text-3xl font-bold text-highlight text-center mb-8">
//             SPECIAL RECOGNITION AWARDS
//           </h3>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {specialAwards.map((award, index) => (
//               <div
//                 key={index}
//                 className="glass-panel rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300 group"
//               >
//                 <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
//                   {award.icon}
//                 </div>
//                 <h4 className="font-heading text-lg font-bold text-accent mb-2">
//                   {award.title}
//                 </h4>
//                 <p className="font-body text-accent/80 text-sm mb-3">
//                   {award.description}
//                 </p>
//                 <div className="font-body text-highlight text-xs font-semibold">
//                   {award.reward}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Call to Action */}
//         <div className="text-center mt-12">
//           <div className="inline-block bg-gradient-to-r from-primary to-red-600 rounded-2xl p-8">
//             <h3 className="font-heading text-2xl font-bold text-white mb-4">
//               Ready to Claim Your Destiny? ⚡
//             </h3>
//             <p className="font-body text-white/90 mb-6">
//               Join INNOVERGENCE XXV and compete for these legendary rewards
//             </p>
//             <button className="bg-highlight text-secondary font-body font-bold px-8 py-3 rounded-lg hover:bg-yellow-400 transition-colors duration-300 arc-reactor-pulse">
//               ASSEMBLE YOUR TEAM NOW
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Prizes
