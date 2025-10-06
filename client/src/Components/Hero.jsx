
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React, { useEffect, useRef, useState } from 'react'
// import { Link } from 'react-router-dom'

// const Hero = () => {
//   const heroRef = useRef(null)
//   const titleRef = useRef(null)
//   const [timeLeft, setTimeLeft] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0
//   })

//   // Countdown Timer Logic
//   useEffect(() => {
//     const targetDate = new Date('2025-10-11T16:00:00').getTime() // INNOVERGENCE XXV starts 11.10.2025 4:00 PM

//     const timer = setInterval(() => {
//       const now = new Date().getTime()
//       const distance = targetDate - now

//       if (distance > 0) {
//         setTimeLeft({
//           days: Math.floor(distance / (1000 * 60 * 60 * 24)),
//           hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//           minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
//           seconds: Math.floor((distance % (1000 * 60)) / 1000)
//         })
//       } else {
//         clearInterval(timer)
//       }
//     }, 1000)

//     return () => clearInterval(timer)
//   }, [])

//   // GSAP Animation Effects (would require GSAP installation)
//   useEffect(() => {
//     // Title animation - letters sliding in
//     const title = titleRef.current
//     if (title) {
//       const letters = title.querySelectorAll('.letter')
//       letters.forEach((letter, index) => {
//         letter.style.animationDelay = `${index * 0.1}s`
//       })
//     }
//   }, [])

//   const splitText = (text) => {
//     return text.split('').map((char, index) => (
//       <span 
//         key={index} 
//         className="letter inline-block opacity-0 animate-[slideInUp_0.6s_ease-out_forwards]"
//         style={{ animationDelay: `${index * 0.05}s` }}
//       >
//         {char === ' ' ? '\u00A0' : char}
//       </span>
//     ))
//   }

//   return (
//     <section 
//       ref={heroRef}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden cosmic-bg"
//     >
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0">
//         <div className="absolute top-20 left-10 w-2 h-2 bg-highlight rounded-full animate-pulse"></div>
//         <div className="absolute top-40 right-20 w-1 h-1 bg-accent rounded-full animate-pulse delay-1000"></div>
//         <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-primary rounded-full animate-pulse delay-500"></div>
//         <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-highlight rounded-full animate-pulse delay-700"></div>
//       </div>

//       <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
//         {/* Main Title */}
//         <h1 
//           ref={titleRef}
//           className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold text-accent mb-6 comic-shadow"
//         >
//           <div className="mb-2">
//             {splitText('MLSC')}
//           </div>
//           <div className="text-primary">
//             {splitText('HACKATHON')}
//           </div>
//           <div className="text-highlight text-4xl md:text-6xl lg:text-7xl">
//             {splitText('2025')}
//           </div>
//         </h1>

//         {/* Subtitle */}
//         <p className="font-body text-lg md:text-xl text-accent/90 mb-8 max-w-3xl mx-auto">
//           Assemble your team for the ultimate coding challenge. Build, innovate, and save the world with technology.
//         </p>

//         {/* Countdown Timer - Infinity Stone Style */}
//         <div className="mb-10">
//           <h3 className="font-heading text-2xl md:text-3xl text-highlight mb-6 infinity-glow">
//             TIME STONE COUNTDOWN
//           </h3>
//           <div className="flex justify-center space-x-4 md:space-x-8">
//             {Object.entries(timeLeft).map(([unit, value]) => (
//               <div key={unit} className="text-center">
//                 <div className="bg-gradient-to-b from-highlight to-yellow-600 text-secondary font-heading text-3xl md:text-5xl font-bold px-4 py-2 rounded-lg infinity-glow border-2 border-highlight/50">
//                   {String(value).padStart(2, '0')}
//                 </div>
//                 <div className="text-accent/80 font-body text-sm md:text-base mt-2 uppercase">
//                   {unit}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* CTA Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//           <Link 
//             to="/register"
//             className="bg-primary hover:bg-red-600 text-accent font-body font-bold px-8 py-4 rounded-lg transition-all duration-300 arc-reactor-pulse hover:scale-105 border-2 border-primary hover:border-highlight"
//           >
//             ASSEMBLE YOUR TEAM
//           </Link>
//           <button className="bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-secondary font-body font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105">
//             LEARN MORE
//           </button>
//         </div>

//         {/* Marvel Logo Animation Placeholder */}
//         <div className="mt-16 flex justify-center">
//           <div className="w-20 h-20 bg-gradient-to-br from-primary to-red-800 rounded-full flex items-center justify-center text-accent font-heading text-2xl font-bold mcu-glow">
//             M
//           </div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-accent/60 animate-bounce">
//         <div className="w-6 h-10 border-2 border-accent/60 rounded-full flex justify-center">
//           <div className="w-1 h-3 bg-accent/60 rounded-full mt-2 animate-pulse"></div>
//         </div>
//         <p className="text-sm mt-2 font-body">Scroll Down</p>
//       </div>
//     </section>
//   )
// }

// export default Hero
