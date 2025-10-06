
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 


















// import React from 'react'

// const About = () => {

//   const domains = [
//     {
//       title: "Cybersecurity",
//       icon: "🛡️",
//       description: "Build secure systems and defend against digital threats",
//       color: "from-red-500 to-red-700"
//     },
//     {
//       title: "AI & Machine Learning",
//       icon: "🤖",
//       description: "Create intelligent solutions that learn and adapt",
//       color: "from-blue-500 to-blue-700"
//     },
//     {
//       title: "Blockchain",
//       icon: "⛓️",
//       description: "Develop decentralized applications and smart contracts",
//       color: "from-purple-500 to-purple-700"
//     },
//     {
//       title: "Cloud Technologies",
//       icon: "☁️",
//       description: "Build scalable, distributed cloud-native solutions",
//       color: "from-cyan-500 to-cyan-700"
//     },
//     {
//       title: "Secure App Development",
//       icon: "🔐",
//       description: "Create applications with security-first architecture",
//       color: "from-green-500 to-green-700"
//     }
//   ]

//   const highlights = [
//     { label: "Duration", value: "24 Hours", icon: "⏱️" },
//     { label: "Team Size", value: "5 Members", icon: "👥" },
//     { label: "Credits", value: "2 Experiential Electives", icon: "🎓" },
//     { label: "Internships", value: "Top Teams", icon: "💼" }
//   ]

//   return (
//     <section className="py-20 px-4 bg-secondary relative overflow-hidden">
//       {/* HUD Grid Background */}
//       <div className="absolute inset-0 opacity-10">
//         <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
//           {Array.from({length: 144}).map((_, i) => (
//             <div key={i} className="border border-primary/20"></div>
//           ))}
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <div className="inline-block">
//             <h2 className="font-heading text-4xl md:text-6xl font-bold text-accent comic-shadow mb-4">
//               MISSION BRIEFING
//             </h2>
//             <div className="h-1 bg-gradient-to-r from-primary to-highlight mx-auto w-32 mcu-glow"></div>
//           </div>
//         </div>

//         {/* Main Info Panel */}
//         <div className="stark-panel rounded-xl p-8 mb-12 border border-primary/30">
//           <div className="grid lg:grid-cols-2 gap-8 items-center">
//             <div>
//               <h3 className="font-heading text-3xl md:text-4xl font-bold text-highlight mb-4">
//                 INNOVERGENCE XXV
//               </h3>
//               <p className="font-body text-lg text-accent/90 mb-6 leading-relaxed">
//                 The Microsoft Learn Student Chapter (MLSC), School of Computing, proudly presents 
//                 a 24-Hour Hackathon designed to foster innovation, collaboration, and problem-solving 
//                 among students.
//               </p>
              
//               <div className="space-y-3">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-highlight rounded-full animate-pulse"></div>
//                   <span className="font-body text-accent">
//                     <strong className="text-highlight">Date:</strong> 11.10.2025 (4:00 PM) to 12.10.2025 (5:00 PM)
//                   </span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-highlight rounded-full animate-pulse"></div>
//                   <span className="font-body text-accent">
//                     <strong className="text-highlight">Venue:</strong> 9th Block Seminar Hall, KARE
//                   </span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-highlight rounded-full animate-pulse"></div>
//                   <span className="font-body text-accent">
//                     <strong className="text-highlight">Organized by:</strong> Microsoft Learn Student Chapter
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Highlights Grid */}
//             <div className="grid grid-cols-2 gap-4">
//               {highlights.map((item, index) => (
//                 <div 
//                   key={index}
//                   className="glass-panel rounded-lg p-4 text-center hover:scale-105 transition-transform duration-300"
//                 >
//                   <div className="text-3xl mb-2">{item.icon}</div>
//                   <div className="font-heading text-xl font-bold text-highlight mb-1">
//                     {item.value}
//                   </div>
//                   <div className="font-body text-sm text-accent/80">
//                     {item.label}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Domains Section */}
//         <div className="mb-12">
//           <h3 className="font-heading text-3xl font-bold text-center text-accent mb-8">
//             BATTLEFIELDS <span className="text-primary">(DOMAINS)</span>
//           </h3>
          
//           <div className="overflow-x-auto pb-4">
//             <div className="flex space-x-6 min-w-max px-4">
//               {domains.map((domain, index) => (
//                 <div 
//                   key={index}
//                   className="flex-shrink-0 w-80 relative group"
//                 >
//                   <div className={`bg-gradient-to-br ${domain.color} rounded-xl p-6 h-48 flex flex-col justify-between transform hover:scale-105 transition-all duration-300 hover:shadow-2xl`}>
//                     <div>
//                       <div className="text-4xl mb-3">{domain.icon}</div>
//                       <h4 className="font-heading text-xl font-bold text-white mb-2">
//                         {domain.title}
//                       </h4>
//                       <p className="font-body text-white/90 text-sm">
//                         {domain.description}
//                       </p>
//                     </div>
//                     <div className="flex justify-end">
//                       <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
//                         <span className="text-white font-bold">→</span>
//                       </div>
//                     </div>
//                   </div>
                  
//                   {/* Hover Effect */}
//                   <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Mission Objectives */}
//         <div className="stark-panel rounded-xl p-8">
//           <h3 className="font-heading text-2xl font-bold text-highlight mb-6 text-center">
//             MISSION OBJECTIVES
//           </h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 mcu-glow">
//                 <span className="text-2xl">🚀</span>
//               </div>
//               <h4 className="font-heading text-lg font-bold text-accent mb-2">INNOVATE</h4>
//               <p className="font-body text-accent/80 text-sm">
//                 Develop cutting-edge solutions to real-world problems
//               </p>
//             </div>
            
//             <div className="text-center">
//               <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 mcu-glow">
//                 <span className="text-2xl">🤝</span>
//               </div>
//               <h4 className="font-heading text-lg font-bold text-accent mb-2">COLLABORATE</h4>
//               <p className="font-body text-accent/80 text-sm">
//                 Work as a team to combine diverse skills and perspectives
//               </p>
//             </div>
            
//             <div className="text-center">
//               <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 mcu-glow">
//                 <span className="text-2xl">🏆</span>
//               </div>
//               <h4 className="font-heading text-lg font-bold text-accent mb-2">EXCEL</h4>
//               <p className="font-body text-accent/80 text-sm">
//                 Showcase technical expertise and win exciting opportunities
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default About
