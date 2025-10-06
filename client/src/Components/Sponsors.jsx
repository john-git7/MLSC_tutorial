
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React, { useState, useEffect } from 'react'

// const Sponsors = () => {
//   const [activeHologram, setActiveHologram] = useState(0)

//   const sponsors = {
//     title: [
//       {
//         id: 1,
//         name: "Space Zee Tech",
//         location: "Chennai",
//         type: "Internship Partner",
//         description: "Leading technology company offering exclusive internship opportunities for top-performing teams",
//         logo: "🚀",
//         color: "from-blue-500 to-cyan-500",
//         website: "spacezetec.com",
//         offerings: [
//           "Internship Opportunities",
//           "Technical Mentorship", 
//           "Industry Exposure",
//           "Career Guidance"
//         ]
//       },
//       {
//         id: 2,
//         name: "K7 Computing",
//         location: "India",
//         type: "Cybersecurity Partner",
//         description: "Cybersecurity experts providing internships and mentorship in secure application development",
//         logo: "🛡️",
//         color: "from-red-500 to-orange-500",
//         website: "k7computing.com",
//         offerings: [
//           "Security Internships",
//           "Cybersecurity Training",
//           "Expert Mentorship",
//           "Industry Certifications"
//         ]
//       }
//     ],
//     hosting: [
//       {
//         id: 3,
//         name: "KARE",
//         location: "Krishnankoil",
//         type: "Host Institution",
//         description: "Kalasalingam Academy of Research and Education - Our prestigious host institution",
//         logo: "🏛️",
//         color: "from-green-500 to-teal-500",
//         website: "kalasalingam.ac.in",
//         offerings: [
//           "Venue & Infrastructure",
//           "Academic Support",
//           "Student Resources",
//           "Facility Management"
//         ]
//       },
//       {
//         id: 4,
//         name: "Microsoft Learn",
//         location: "Global",
//         type: "Technology Partner",
//         description: "Empowering the next generation of developers through student chapters worldwide",
//         logo: "💼",
//         color: "from-blue-600 to-indigo-600",
//         website: "learn.microsoft.com",
//         offerings: [
//           "Learning Resources",
//           "Cloud Credits",
//           "Developer Tools",
//           "Community Support"
//         ]
//       }
//     ],
//     community: [
//       {
//         id: 5,
//         name: "MLSC KARE",
//         location: "School of Computing",
//         type: "Organizing Chapter",
//         description: "Microsoft Learn Student Chapter at KARE - Organizing this incredible hackathon",
//         logo: "👨‍💻",
//         color: "from-purple-500 to-pink-500",
//         website: "mlsc.kare.ac.in",
//         offerings: [
//           "Event Organization",
//           "Student Community",
//           "Technical Workshops",
//           "Networking Events"
//         ]
//       },
//       {
//         id: 6,
//         name: "Tech Community",
//         location: "Various",
//         type: "Supporting Partners",
//         description: "Local tech communities and organizations supporting innovation",
//         logo: "🌐",
//         color: "from-yellow-500 to-orange-500",
//         website: "#",
//         offerings: [
//           "Community Support",
//           "Networking",
//           "Knowledge Sharing",
//           "Collaboration"
//         ]
//       }
//     ]
//   }

//   const allSponsors = [...sponsors.title, ...sponsors.hosting, ...sponsors.community]

//   // Auto-rotate hologram effect
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveHologram(prev => (prev + 1) % allSponsors.length)
//     }, 4000)

//     return () => clearInterval(interval)
//   }, [allSponsors.length])

//   const getSponsorCategory = (sponsorId) => {
//     if (sponsors.title.find(s => s.id === sponsorId)) return 'title'
//     if (sponsors.hosting.find(s => s.id === sponsorId)) return 'hosting'
//     return 'community'
//   }

//   const getCategoryTitle = (category) => {
//     switch(category) {
//       case 'title': return 'TITLE PARTNERS'
//       case 'hosting': return 'HOST & TECHNOLOGY'
//       case 'community': return 'COMMUNITY PARTNERS'
//       default: return 'PARTNERS'
//     }
//   }

//   return (
//     <section className="py-20 px-4 bg-gradient-to-b from-black to-secondary relative overflow-hidden">
//       {/* S.H.I.E.L.D Grid Background */}
//       <div className="absolute inset-0">
//         <div className="grid grid-cols-8 grid-rows-8 h-full w-full opacity-5">
//           {Array.from({length: 64}).map((_, i) => (
//             <div key={i} className="border border-cyan-400 relative">
//               <div className="absolute inset-2 border border-cyan-400/30"></div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Floating hologram particles */}
//       <div className="absolute inset-0">
//         <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-pulse hologram-flicker"></div>
//         <div className="absolute top-40 right-32 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-1000"></div>
//         <div className="absolute bottom-40 left-1/4 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse delay-500"></div>
//         <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-blue-300 rounded-full animate-ping delay-700"></div>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-16">
//           <h2 className="font-heading text-4xl md:text-6xl font-bold text-accent comic-shadow mb-4">
//             ALLIED FORCES
//           </h2>
//           <p className="font-body text-xl text-accent/80 max-w-3xl mx-auto mb-8">
//             Powered by our strategic partners who make INNOVERGENCE XXV possible
//           </p>
//           <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto w-40 mcu-glow"></div>
//         </div>

//         {/* Hologram Display */}
//         <div className="mb-16">
//           <div className="shield-panel rounded-3xl p-8 max-w-4xl mx-auto">
//             <div className="grid md:grid-cols-2 gap-8 items-center">
//               {/* Hologram Visualization */}
//               <div className="relative">
//                 <div className="aspect-square bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full flex items-center justify-center relative overflow-hidden hologram-flicker">
//                   {/* Scanning lines */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-transparent via-cyan-400/20 to-transparent animate-pulse"></div>
                  
//                   {/* Active sponsor display */}
//                   <div className={`text-center transform transition-all duration-1000 ${activeHologram >= 0 ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
//                     <div className="text-6xl mb-4 animate-pulse">
//                       {allSponsors[activeHologram]?.logo}
//                     </div>
//                     <h3 className="font-heading text-2xl font-bold text-cyan-300 mb-2">
//                       {allSponsors[activeHologram]?.name}
//                     </h3>
//                     <div className="text-cyan-400/80 font-body text-sm">
//                       {allSponsors[activeHologram]?.location}
//                     </div>
//                   </div>

//                   {/* Hologram border effect */}
//                   <div className="absolute inset-4 border-2 border-cyan-400/30 rounded-full animate-ping"></div>
//                   <div className="absolute inset-8 border border-cyan-400/50 rounded-full"></div>
//                 </div>
//               </div>

//               {/* Sponsor Details */}
//               <div className="text-center md:text-left">
//                 <div className="inline-block px-4 py-2 bg-cyan-500/20 rounded-full mb-4">
//                   <span className="text-cyan-300 font-body text-sm font-bold">
//                     {getCategoryTitle(getSponsorCategory(allSponsors[activeHologram]?.id))}
//                   </span>
//                 </div>
                
//                 <h3 className="font-heading text-3xl font-bold text-accent mb-2">
//                   {allSponsors[activeHologram]?.name}
//                 </h3>
                
//                 <div className="text-highlight font-body text-lg mb-4">
//                   {allSponsors[activeHologram]?.type}
//                 </div>
                
//                 <p className="text-accent/90 font-body mb-6">
//                   {allSponsors[activeHologram]?.description}
//                 </p>

//                 <div className="space-y-2">
//                   {allSponsors[activeHologram]?.offerings.map((offering, index) => (
//                     <div key={index} className="flex items-center space-x-2">
//                       <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
//                       <span className="text-accent/80 font-body text-sm">{offering}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Sponsor Categories Grid */}
//         <div className="space-y-12">
//           {Object.entries(sponsors).map(([category, categorySponsors]) => (
//             <div key={category}>
//               <h3 className="font-heading text-2xl font-bold text-center text-highlight mb-8">
//                 {getCategoryTitle(category)}
//               </h3>
              
//               <div className="grid md:grid-cols-2 gap-6">
//                 {categorySponsors.map((sponsor) => (
//                   <div
//                     key={sponsor.id}
//                     className={`glass-panel rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
//                       activeHologram === allSponsors.findIndex(s => s.id === sponsor.id) ? 'ring-2 ring-cyan-400' : ''
//                     }`}
//                     onClick={() => setActiveHologram(allSponsors.findIndex(s => s.id === sponsor.id))}
//                   >
//                     <div className="flex items-start space-x-4">
//                       <div className={`w-16 h-16 bg-gradient-to-br ${sponsor.color} rounded-xl flex items-center justify-center text-2xl`}>
//                         {sponsor.logo}
//                       </div>
                      
//                       <div className="flex-1">
//                         <h4 className="font-heading text-lg font-bold text-accent mb-1">
//                           {sponsor.name}
//                         </h4>
//                         <div className="text-highlight font-body text-sm mb-2">
//                           {sponsor.type}
//                         </div>
//                         <div className="text-accent/70 font-body text-xs">
//                           📍 {sponsor.location}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Partnership CTA */}
//         <div className="text-center mt-16">
//           <div className="shield-panel rounded-2xl p-8 max-w-2xl mx-auto">
//             <h3 className="font-heading text-2xl font-bold text-cyan-300 mb-4">
//               Join Our Alliance 🤝
//             </h3>
//             <p className="font-body text-accent/90 mb-6">
//               Interested in partnering with INNOVERGENCE? Contact us to become part of the next chapter
//             </p>
//             <button className="bg-cyan-500 hover:bg-cyan-400 text-secondary font-body font-bold px-8 py-3 rounded-lg transition-colors duration-300 hologram-flicker">
//               PARTNER WITH US
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Sponsors
