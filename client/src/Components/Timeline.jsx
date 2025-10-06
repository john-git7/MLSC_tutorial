
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React, { useState } from 'react'

// const Timeline = () => {
//   const [flippedCards, setFlippedCards] = useState(new Set())

//   const timelineEvents = [
//     {
//       id: 1,
//       phase: "RECRUITMENT",
//       title: "Registration Opens",
//       date: "September 15, 2025",
//       time: "12:00 PM",
//       description: "Assemble your team of 5 heroes and choose your battlefield domain",
//       icon: "📝",
//       status: "completed",
//       color: "from-green-500 to-green-700",
//       details: [
//         "Team registration begins",
//         "Domain selection available",
//         "5 members per team maximum",
//         "Student verification required"
//       ]
//     },
//     {
//       id: 2,
//       phase: "PREPARATION",
//       title: "Registration Deadline",
//       date: "October 8, 2025",
//       time: "11:59 PM",
//       description: "Last call for heroes to join the ultimate coding challenge",
//       icon: "⏰",
//       status: "active",
//       color: "from-yellow-500 to-orange-500",
//       details: [
//         "Final submissions accepted",
//         "Team verification complete",
//         "Domain assignments finalized",
//         "Welcome kit distribution"
//       ]
//     },
//     {
//       id: 3,
//       phase: "BRIEFING",
//       title: "Opening Ceremony",
//       date: "October 11, 2025",
//       time: "3:30 PM - 4:00 PM",
//       description: "Mission briefing and rules explanation at 9th Block Seminar Hall",
//       icon: "🎤",
//       status: "upcoming",
//       color: "from-blue-500 to-blue-700",
//       details: [
//         "Welcome address by MLSC",
//         "Problem statements revealed",
//         "Mentor introductions",
//         "Q&A session"
//       ]
//     },
//     {
//       id: 4,
//       phase: "BATTLE BEGINS",
//       title: "Hackathon Starts",
//       date: "October 11, 2025",
//       time: "4:00 PM",
//       description: "24-hour coding marathon begins! Time to save the world with code",
//       icon: "💻",
//       status: "upcoming",
//       color: "from-red-500 to-red-700",
//       details: [
//         "24-hour coding begins",
//         "Access to development resources",
//         "Mentor support available",
//         "Refreshments provided"
//       ]
//     },
//     {
//       id: 5,
//       phase: "MIDNIGHT FUEL",
//       title: "Midnight Checkpoint",
//       date: "October 12, 2025",
//       time: "12:00 AM",
//       description: "Mid-mission status check and energy boost for the heroes",
//       icon: "🌙",
//       status: "upcoming",
//       color: "from-purple-500 to-indigo-600",
//       details: [
//         "Progress presentations",
//         "Midnight snacks served",
//         "Technical support available",
//         "Motivation boost session"
//       ]
//     },
//     {
//       id: 6,
//       phase: "FINAL HOUR",
//       title: "Submission Deadline",
//       date: "October 12, 2025",
//       time: "4:00 PM",
//       description: "Final submissions and project demonstrations",
//       icon: "🚀",
//       status: "upcoming",
//       color: "from-cyan-500 to-teal-600",
//       details: [
//         "Project submissions close",
//         "Final testing period",
//         "Presentation preparation",
//         "Demo setup assistance"
//       ]
//     },
//     {
//       id: 7,
//       phase: "JUDGMENT",
//       title: "Presentations",
//       date: "October 12, 2025",
//       time: "4:00 PM - 5:00 PM",
//       description: "Teams present their solutions to the panel of judges",
//       icon: "👥",
//       status: "upcoming",
//       color: "from-orange-500 to-red-500",
//       details: [
//         "5-minute team presentations",
//         "Judge Q&A sessions", 
//         "Live demonstrations",
//         "Audience voting"
//       ]
//     },
//     {
//       id: 8,
//       phase: "VICTORY",
//       title: "Results & Awards",
//       date: "October 12, 2025", 
//       time: "5:00 PM",
//       description: "Announcing winners and distributing legendary rewards",
//       icon: "🏆",
//       status: "upcoming",
//       color: "from-yellow-400 to-yellow-600",
//       details: [
//         "Winner announcements",
//         "Internship offer letters",
//         "Prize distribution ceremony",
//         "Closing ceremony"
//       ]
//     }
//   ]

//   const toggleCard = (cardId) => {
//     setFlippedCards(prev => {
//       const newSet = new Set(prev)
//       if (newSet.has(cardId)) {
//         newSet.delete(cardId)
//       } else {
//         newSet.add(cardId)
//       }
//       return newSet
//     })
//   }

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'completed': return 'bg-green-500'
//       case 'active': return 'bg-yellow-500 animate-pulse'
//       case 'upcoming': return 'bg-gray-500'
//       default: return 'bg-gray-500'
//     }
//   }

//   return (
//     <section className="py-20 px-4 bg-secondary relative overflow-hidden">
//       {/* Comic book dots pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
//           {Array.from({length: 400}).map((_, i) => (
//             <div key={i} className="w-1 h-1 bg-primary rounded-full"></div>
//           ))}
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="font-heading text-4xl md:text-6xl font-bold text-accent comic-shadow mb-4">
//             MISSION TIMELINE
//           </h2>
//           <p className="font-body text-xl text-accent/80 max-w-3xl mx-auto mb-8">
//             Follow the epic journey from recruitment to victory in INNOVERGENCE XXV
//           </p>
//           <div className="h-1 bg-gradient-to-r from-primary to-highlight mx-auto w-40 mcu-glow"></div>
//         </div>

//         {/* Timeline */}
//         <div className="relative">
//           {/* Central Timeline Line */}
//           <div className="absolute left-1/2 transform -translate-x-0.5 w-1 h-full bg-gradient-to-b from-primary via-highlight to-primary hidden lg:block"></div>

//           <div className="space-y-12">
//             {timelineEvents.map((event, index) => (
//               <div key={event.id} className="relative">
//                 {/* Timeline Node */}
//                 <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
//                   <div className={`w-12 h-12 rounded-full ${getStatusColor(event.status)} flex items-center justify-center border-4 border-secondary shadow-lg`}>
//                     <span className="text-white text-xl">{event.icon}</span>
//                   </div>
//                 </div>

//                 {/* Comic Panel Card */}
//                 <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:ml-auto'}`}>
//                   <div 
//                     className={`comic-panel cursor-pointer transition-all duration-500 hover:shadow-2xl ${
//                       flippedCards.has(event.id) ? 'transform rotate-0 scale-105' : ''
//                     }`}
//                     onClick={() => toggleCard(event.id)}
//                   >
//                     {!flippedCards.has(event.id) ? (
//                       // Front of card
//                       <div className={`bg-gradient-to-br ${event.color} p-6 rounded-lg`}>
//                         <div className="flex items-start justify-between mb-4">
//                           <div className="flex-1">
//                             <div className="text-white/80 font-body text-sm font-bold mb-1">
//                               {event.phase}
//                             </div>
//                             <h3 className="font-heading text-2xl font-bold text-white mb-2">
//                               {event.title}
//                             </h3>
//                             <div className="text-white/90 font-body text-sm mb-2">
//                               📅 {event.date}
//                             </div>
//                             <div className="text-white/90 font-body text-sm mb-3">
//                               🕐 {event.time}
//                             </div>
//                           </div>
//                           <div className="text-4xl ml-4">
//                             {event.icon}
//                           </div>
//                         </div>
                        
//                         <p className="text-white/90 font-body text-sm mb-4">
//                           {event.description}
//                         </p>
                        
//                         <div className="flex justify-between items-center">
//                           <div className={`px-3 py-1 rounded-full text-xs font-bold ${
//                             event.status === 'completed' ? 'bg-green-500 text-white' :
//                             event.status === 'active' ? 'bg-yellow-500 text-black animate-pulse' :
//                             'bg-white/20 text-white'
//                           }`}>
//                             {event.status.toUpperCase()}
//                           </div>
//                           <div className="text-white/60 text-xs font-body">
//                             Click to flip →
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       // Back of card with details
//                       <div className={`bg-gradient-to-br ${event.color} p-6 rounded-lg`}>
//                         <div className="flex items-center justify-between mb-4">
//                           <h3 className="font-heading text-xl font-bold text-white">
//                             Mission Details
//                           </h3>
//                           <button 
//                             onClick={(e) => {
//                               e.stopPropagation()
//                               toggleCard(event.id)
//                             }}
//                             className="text-white/60 hover:text-white text-sm"
//                           >
//                             ← Back
//                           </button>
//                         </div>
                        
//                         <div className="space-y-3">
//                           {event.details.map((detail, idx) => (
//                             <div key={idx} className="flex items-start space-x-2">
//                               <div className="w-2 h-2 bg-white/80 rounded-full mt-2 flex-shrink-0"></div>
//                               <span className="text-white/90 font-body text-sm">{detail}</span>
//                             </div>
//                           ))}
//                         </div>
                        
//                         <div className="mt-4 pt-4 border-t border-white/20">
//                           <div className="text-white/60 font-body text-xs text-center">
//                             Phase: {event.phase} | Status: {event.status.toUpperCase()}
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Call to Action */}
//         <div className="text-center mt-16">
//           <div className="stark-panel rounded-2xl p-8 max-w-2xl mx-auto">
//             <h3 className="font-heading text-2xl font-bold text-highlight mb-4">
//               Ready for the Mission? ⚡
//             </h3>
//             <p className="font-body text-accent/90 mb-6">
//               Registration closes on October 8th! Don't miss your chance to be part of INNOVERGENCE XXV
//             </p>
//             <button className="bg-primary hover:bg-red-600 text-white font-body font-bold px-8 py-3 rounded-lg transition-colors duration-300 arc-reactor-pulse">
//               REGISTER YOUR TEAM
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Timeline
