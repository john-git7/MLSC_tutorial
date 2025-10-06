
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React from 'react'
// import { Link } from 'react-router-dom'

// const Footer = () => {
//   const quickLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'Register', path: '/register' },
//     { name: 'Timeline', path: '/#timeline' },
//     { name: 'Prizes', path: '/#prizes' },
//     { name: 'Sponsors', path: '/#sponsors' },
//     { name: 'FAQ', path: '/#faq' }
//   ]

//   const contactInfo = [
//     { label: 'Email', value: 'mlsc@kare.ac.in', icon: '📧' },
//     { label: 'Phone', value: '+91 98765 43210', icon: '📞' },
//     { label: 'Venue', value: '9th Block Seminar Hall, KARE', icon: '📍' },
//     { label: 'Date', value: 'Oct 11-12, 2025', icon: '📅' }
//   ]

//   const socialLinks = [
//     { name: 'Instagram', icon: '📱', url: '#' },
//     { name: 'LinkedIn', icon: '💼', url: '#' },
//     { name: 'Twitter', icon: '🐦', url: '#' },
//     { name: 'GitHub', icon: '💻', url: '#' },
//     { name: 'Discord', icon: '💬', url: '#' },
//     { name: 'YouTube', icon: '📺', url: '#' }
//   ]

//   const domains = [
//     'Cybersecurity', 'AI & ML', 'Blockchain', 'Cloud Technologies', 'Secure Apps'
//   ]

//   const partners = [
//     { name: 'Space Zee Tech', role: 'Internship Partner' },
//     { name: 'K7 Computing', role: 'Cybersecurity Partner' },
//     { name: 'KARE', role: 'Host Institution' },
//     { name: 'Microsoft Learn', role: 'Technology Partner' }
//   ]

//   return (
//     <footer className="bg-gradient-to-b from-black to-secondary relative overflow-hidden">
//       {/* Marvel-style credits background */}
//       <div className="absolute inset-0">
//         {/* Starfield effect */}
//         <div className="absolute inset-0 opacity-20">
//           {Array.from({length: 50}).map((_, i) => (
//             <div
//               key={i}
//               className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
//               style={{
//                 left: `${Math.random() * 100}%`,
//                 top: `${Math.random() * 100}%`,
//                 animationDelay: `${Math.random() * 3}s`,
//                 animationDuration: `${2 + Math.random() * 3}s`
//               }}
//             ></div>
//           ))}
//         </div>
        
//         {/* Marvel logo watermark */}
//         <div className="absolute bottom-10 right-10 opacity-5">
//           <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center">
//             <span className="font-heading text-6xl font-bold text-white">M</span>
//           </div>
//         </div>
//       </div>

//       <div className="relative z-10">
//         {/* Main Footer Content */}
//         <div className="max-w-7xl mx-auto px-4 py-16">
//           <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            
//             {/* INNOVERGENCE Info */}
//             <div className="lg:col-span-1">
//               <div className="mb-6">
//                 <h3 className="font-heading text-2xl font-bold text-accent comic-shadow mb-2">
//                   <span className="text-highlight">INNOVERGENCE</span><br/>
//                   <span className="text-primary">XXV</span>
//                 </h3>
//                 <p className="font-body text-accent/80 text-sm leading-relaxed">
//                   The ultimate 24-hour coding challenge organized by Microsoft Learn Student Chapter, 
//                   KARE. Where heroes are forged through innovation and collaboration.
//                 </p>
//               </div>
              
//               {/* Event Countdown */}
//               <div className="stark-panel rounded-lg p-4 mb-6">
//                 <div className="text-center">
//                   <div className="font-heading text-lg font-bold text-highlight mb-2">Mission Starts In</div>
//                   <div className="font-body text-accent text-sm">October 11, 2025 • 4:00 PM</div>
//                   <div className="font-body text-primary text-xs mt-1">Registration closes Oct 8</div>
//                 </div>
//               </div>
//             </div>

//             {/* Quick Links */}
//             <div>
//               <h4 className="font-heading text-lg font-bold text-highlight mb-4">Mission Navigation</h4>
//               <ul className="space-y-2">
//                 {quickLinks.map((link, index) => (
//                   <li key={index}>
//                     <Link 
//                       to={link.path}
//                       className="font-body text-accent/80 hover:text-highlight transition-colors duration-300 text-sm flex items-center space-x-2 group"
//                     >
//                       <span className="w-2 h-2 bg-primary rounded-full group-hover:bg-highlight transition-colors duration-300"></span>
//                       <span>{link.name}</span>
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
              
//               {/* Domains */}
//               <div className="mt-6">
//                 <h5 className="font-heading text-sm font-bold text-accent mb-3">Battlefields</h5>
//                 <div className="flex flex-wrap gap-1">
//                   {domains.map((domain, index) => (
//                     <span 
//                       key={index}
//                       className="bg-primary/20 text-accent font-body text-xs px-2 py-1 rounded border border-primary/30 hover:bg-primary/30 transition-colors duration-300"
//                     >
//                       {domain}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Contact Info */}
//             <div>
//               <h4 className="font-heading text-lg font-bold text-highlight mb-4">Mission Control</h4>
//               <ul className="space-y-3">
//                 {contactInfo.map((info, index) => (
//                   <li key={index} className="flex items-start space-x-3">
//                     <span className="text-lg">{info.icon}</span>
//                     <div>
//                       <div className="font-body text-accent/60 text-xs uppercase tracking-wide">
//                         {info.label}
//                       </div>
//                       <div className="font-body text-accent text-sm">
//                         {info.value}
//                       </div>
//                     </div>
//                   </li>
//                 ))}
//               </ul>

//               {/* Social Links */}
//               <div className="mt-6">
//                 <h5 className="font-heading text-sm font-bold text-accent mb-3">Connect with Heroes</h5>
//                 <div className="grid grid-cols-3 gap-2">
//                   {socialLinks.map((social, index) => (
//                     <a 
//                       key={index}
//                       href={social.url}
//                       className="bg-secondary/50 hover:bg-primary/20 border border-primary/30 rounded-lg p-2 text-center transition-all duration-300 hover:scale-105 group"
//                     >
//                       <div className="text-lg group-hover:scale-110 transition-transform duration-300">
//                         {social.icon}
//                       </div>
//                       <div className="font-body text-accent text-xs mt-1">{social.name}</div>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Partners & Credits */}
//             <div>
//               <h4 className="font-heading text-lg font-bold text-highlight mb-4">Allied Forces</h4>
//               <ul className="space-y-3 mb-6">
//                 {partners.map((partner, index) => (
//                   <li key={index} className="border-l-2 border-primary/50 pl-3">
//                     <div className="font-body text-accent text-sm font-semibold">
//                       {partner.name}
//                     </div>
//                     <div className="font-body text-accent/60 text-xs">
//                       {partner.role}
//                     </div>
//                   </li>
//                 ))}
//               </ul>

//               {/* Call to Action */}
//               <div className="glass-panel rounded-lg p-4">
//                 <h5 className="font-heading text-sm font-bold text-accent mb-2">Ready to Join?</h5>
//                 <p className="font-body text-accent/80 text-xs mb-3">
//                   Assemble your team of 5 heroes and register now!
//                 </p>
//                 <Link 
//                   to="/register"
//                   className="bg-primary hover:bg-red-600 text-white font-body font-bold text-xs px-4 py-2 rounded transition-colors duration-300 arc-reactor-pulse inline-block w-full text-center"
//                 >
//                   REGISTER NOW ⚡
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Credits Roll Section */}
//         <div className="border-t border-primary/20 bg-black/50 backdrop-blur-sm">
//           <div className="max-w-7xl mx-auto px-4 py-8">
//             {/* Marvel-style credits */}
//             <div className="text-center mb-6">
//               <div className="font-heading text-xl font-bold text-highlight mb-2">
//                 INNOVERGENCE XXV CREDITS
//               </div>
//               <div className="grid md:grid-cols-3 gap-4 text-center">
//                 <div>
//                   <div className="font-body text-accent/60 text-xs uppercase tracking-wide mb-1">Directed by</div>
//                   <div className="font-body text-accent text-sm">Microsoft Learn Student Chapter</div>
//                 </div>
//                 <div>
//                   <div className="font-body text-accent/60 text-xs uppercase tracking-wide mb-1">Produced by</div>
//                   <div className="font-body text-accent text-sm">KARE School of Computing</div>
//                 </div>
//                 <div>
//                   <div className="font-body text-accent/60 text-xs uppercase tracking-wide mb-1">Starring</div>
//                   <div className="font-body text-accent text-sm">Future Tech Heroes</div>
//                 </div>
//               </div>
//             </div>

//             {/* Copyright & Legal */}
//             <div className="border-t border-primary/10 pt-6">
//               <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
//                 <div className="text-center md:text-left">
//                   <div className="font-body text-accent/60 text-xs">
//                     © 2025 INNOVERGENCE XXV • Microsoft Learn Student Chapter, KARE
//                   </div>
//                   <div className="font-body text-accent/40 text-xs mt-1">
//                     All rights reserved • Built with ❤️ for innovation
//                   </div>
//                 </div>
                
//                 <div className="flex space-x-6 text-xs">
//                   <button className="font-body text-accent/60 hover:text-accent transition-colors duration-300">
//                     Privacy Policy
//                   </button>
//                   <button className="font-body text-accent/60 hover:text-accent transition-colors duration-300">
//                     Terms of Service
//                   </button>
//                   <button className="font-body text-accent/60 hover:text-accent transition-colors duration-300">
//                     Contact Us
//                   </button>
//                 </div>
//               </div>
              
//               {/* Final Marvel Quote */}
//               <div className="text-center mt-6">
//                 <div className="font-body text-accent/40 text-xs italic">
//                   "With great power comes great responsibility... to code." - Spider-Dev 🕷️
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }

// export default Footer
