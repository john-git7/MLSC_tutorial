
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React, { useState, useEffect } from 'react'
// import { Link, useLocation } from 'react-router-dom'

// const Navbar = () => {
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
//   const location = useLocation()

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50)
//     }

//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'Register', path: '/register' },
//     { name: 'Team Login', path: '/team/login' },
//     { name: 'Admin', path: '/admin/login' }
//   ]

//   return (
//     <nav 
//       className={`fixed top-0 w-full z-50 transition-all duration-500 ${
//         isScrolled 
//           ? 'bg-primary/95 backdrop-blur-md mcu-glow border-b border-highlight/20' 
//           : 'bg-transparent'
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-2">
//             <div className="font-heading text-2xl font-bold text-accent comic-shadow">
//               <span className="text-primary">MLSC</span> 
//               <span className="text-highlight">HACKATHON</span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 className={`font-body font-medium transition-all duration-300 hover:text-highlight ${
//                   location.pathname === link.path
//                     ? 'text-highlight border-b-2 border-highlight'
//                     : 'text-accent hover:scale-105'
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className="text-accent hover:text-highlight focus:outline-none"
//             >
//               <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path 
//                   strokeLinecap="round" 
//                   strokeLinejoin="round" 
//                   strokeWidth={2} 
//                   d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div className="md:hidden bg-secondary/95 backdrop-blur-md border-t border-highlight/20">
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.name}
//                   to={link.path}
//                   onClick={() => setIsMobileMenuOpen(false)}
//                   className={`block px-3 py-2 font-body font-medium transition-colors duration-300 ${
//                     location.pathname === link.path
//                       ? 'text-highlight bg-primary/20'
//                       : 'text-accent hover:text-highlight hover:bg-primary/10'
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   )
// }

// export default Navbar
