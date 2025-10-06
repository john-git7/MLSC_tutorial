
















// EXAMPLE CODE TO TAKE REFRENCE FROM U CAN GET A IDEA HOW TO DO 

















// import React, { useState } from 'react'
// import { Link } from 'react-router-dom'

// const Registration = () => {
//   const [currentStep, setCurrentStep] = useState(1)
//   const [formData, setFormData] = useState({
//     teamName: '',
//     teamLeader: {
//       name: '',
//       email: '',
//       phone: '',
//       college: '',
//       year: '',
//       department: ''
//     },
//     members: [
//       { name: '', email: '', phone: '', college: '', year: '', department: '' },
//       { name: '', email: '', phone: '', college: '', year: '', department: '' },
//       { name: '', email: '', phone: '', college: '', year: '', department: '' },
//       { name: '', email: '', phone: '', college: '', year: '', department: '' }
//     ],
//     domain: '',
//     experience: '',
//     expectations: '',
//     agreementAccepted: false
//   })

//   const domains = [
//     {
//       id: 'cybersecurity',
//       name: 'Cybersecurity',
//       icon: '🛡️',
//       description: 'Build secure systems and defend against digital threats',
//       color: 'from-red-500 to-red-700'
//     },
//     {
//       id: 'ai-ml',
//       name: 'AI & Machine Learning',
//       icon: '🤖',
//       description: 'Create intelligent solutions that learn and adapt',
//       color: 'from-blue-500 to-blue-700'
//     },
//     {
//       id: 'blockchain',
//       name: 'Blockchain',
//       icon: '⛓️',
//       description: 'Develop decentralized applications and smart contracts',
//       color: 'from-purple-500 to-purple-700'
//     },
//     {
//       id: 'cloud',
//       name: 'Cloud Technologies',
//       icon: '☁️',
//       description: 'Build scalable, distributed cloud-native solutions',
//       color: 'from-cyan-500 to-cyan-700'
//     },
//     {
//       id: 'secure-apps',
//       name: 'Secure App Development',
//       icon: '🔐',
//       description: 'Create applications with security-first architecture',
//       color: 'from-green-500 to-green-700'
//     }
//   ]

//   const handleInputChange = (section, index, field, value) => {
//     if (section === 'teamLeader') {
//       setFormData(prev => ({
//         ...prev,
//         teamLeader: { ...prev.teamLeader, [field]: value }
//       }))
//     } else if (section === 'members') {
//       setFormData(prev => ({
//         ...prev,
//         members: prev.members.map((member, i) => 
//           i === index ? { ...member, [field]: value } : member
//         )
//       }))
//     } else {
//       setFormData(prev => ({ ...prev, [field]: value }))
//     }
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     console.log('Registration Data:', formData)
//     // Here you would send data to your backend
//     alert('🎉 Team Assembled Successfully! Welcome to INNOVERGENCE XXV!')
//   }

//   const renderStepIndicator = () => (
//     <div className="flex justify-center mb-8">
//       <div className="flex space-x-4">
//         {[1, 2, 3, 4].map(step => (
//           <div
//             key={step}
//             className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
//               step === currentStep 
//                 ? 'bg-primary text-white mcu-glow' 
//                 : step < currentStep 
//                   ? 'bg-green-500 text-white' 
//                   : 'bg-gray-600 text-gray-300'
//             }`}
//           >
//             {step < currentStep ? '✓' : step}
//           </div>
//         ))}
//       </div>
//     </div>
//   )

//   const renderTeamInfo = () => (
//     <div className="space-y-6">
//       <h3 className="font-heading text-2xl font-bold text-highlight mb-4">Team Assembly</h3>
      
//       <div className="stark-panel rounded-xl p-6">
//         <label className="block font-body font-bold text-accent mb-2">Team Name *</label>
//         <input
//           type="text"
//           value={formData.teamName}
//           onChange={(e) => handleInputChange(null, null, 'teamName', e.target.value)}
//           className="w-full bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//           placeholder="Enter your superhero team name..."
//           required
//         />
//       </div>

//       <div className="stark-panel rounded-xl p-6">
//         <h4 className="font-heading text-lg font-bold text-highlight mb-4">Team Leader (Captain)</h4>
//         <div className="grid md:grid-cols-2 gap-4">
//           <input
//             type="text"
//             value={formData.teamLeader.name}
//             onChange={(e) => handleInputChange('teamLeader', null, 'name', e.target.value)}
//             className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//             placeholder="Full Name *"
//             required
//           />
//           <input
//             type="email"
//             value={formData.teamLeader.email}
//             onChange={(e) => handleInputChange('teamLeader', null, 'email', e.target.value)}
//             className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//             placeholder="Email Address *"
//             required
//           />
//           <input
//             type="tel"
//             value={formData.teamLeader.phone}
//             onChange={(e) => handleInputChange('teamLeader', null, 'phone', e.target.value)}
//             className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//             placeholder="Phone Number *"
//             required
//           />
//           <input
//             type="text"
//             value={formData.teamLeader.college}
//             onChange={(e) => handleInputChange('teamLeader', null, 'college', e.target.value)}
//             className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//             placeholder="College/University *"
//             required
//           />
//           <select
//             value={formData.teamLeader.year}
//             onChange={(e) => handleInputChange('teamLeader', null, 'year', e.target.value)}
//             className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//             required
//           >
//             <option value="">Select Year *</option>
//             <option value="1st">1st Year</option>
//             <option value="2nd">2nd Year</option>
//             <option value="3rd">3rd Year</option>
//             <option value="4th">4th Year</option>
//             <option value="postgrad">Post Graduate</option>
//           </select>
//           <input
//             type="text"
//             value={formData.teamLeader.department}
//             onChange={(e) => handleInputChange('teamLeader', null, 'department', e.target.value)}
//             className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//             placeholder="Department *"
//             required
//           />
//         </div>
//       </div>
//     </div>
//   )

//   const renderTeamMembers = () => (
//     <div className="space-y-6">
//       <h3 className="font-heading text-2xl font-bold text-highlight mb-4">Team Members (4 Additional Heroes)</h3>
      
//       {formData.members.map((member, index) => (
//         <div key={index} className="stark-panel rounded-xl p-6">
//           <h4 className="font-heading text-lg font-bold text-accent mb-4">Member {index + 1}</h4>
//           <div className="grid md:grid-cols-2 gap-4">
//             <input
//               type="text"
//               value={member.name}
//               onChange={(e) => handleInputChange('members', index, 'name', e.target.value)}
//               className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//               placeholder="Full Name *"
//               required
//             />
//             <input
//               type="email"
//               value={member.email}
//               onChange={(e) => handleInputChange('members', index, 'email', e.target.value)}
//               className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//               placeholder="Email Address *"
//               required
//             />
//             <input
//               type="tel"
//               value={member.phone}
//               onChange={(e) => handleInputChange('members', index, 'phone', e.target.value)}
//               className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//               placeholder="Phone Number *"
//               required
//             />
//             <input
//               type="text"
//               value={member.college}
//               onChange={(e) => handleInputChange('members', index, 'college', e.target.value)}
//               className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//               placeholder="College/University *"
//               required
//             />
//             <select
//               value={member.year}
//               onChange={(e) => handleInputChange('members', index, 'year', e.target.value)}
//               className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//               required
//             >
//               <option value="">Select Year *</option>
//               <option value="1st">1st Year</option>
//               <option value="2nd">2nd Year</option>
//               <option value="3rd">3rd Year</option>
//               <option value="4th">4th Year</option>
//               <option value="postgrad">Post Graduate</option>
//             </select>
//             <input
//               type="text"
//               value={member.department}
//               onChange={(e) => handleInputChange('members', index, 'department', e.target.value)}
//               className="bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//               placeholder="Department *"
//               required
//             />
//           </div>
//         </div>
//       ))}
//     </div>
//   )

//   const renderDomainSelection = () => (
//     <div className="space-y-6">
//       <h3 className="font-heading text-2xl font-bold text-highlight mb-4">Choose Your Battlefield</h3>
      
//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {domains.map((domain) => (
//           <div
//             key={domain.id}
//             onClick={() => handleInputChange(null, null, 'domain', domain.id)}
//             className={`cursor-pointer rounded-xl p-6 border-2 transition-all duration-300 hover:scale-105 ${
//               formData.domain === domain.id
//                 ? 'border-highlight bg-gradient-to-br ' + domain.color + ' text-white'
//                 : 'border-primary/50 glass-panel text-accent hover:border-highlight'
//             }`}
//           >
//             <div className="text-center">
//               <div className="text-4xl mb-3">{domain.icon}</div>
//               <h4 className="font-heading text-lg font-bold mb-2">{domain.name}</h4>
//               <p className="font-body text-sm opacity-90">{domain.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="stark-panel rounded-xl p-6 space-y-4">
//         <div>
//           <label className="block font-body font-bold text-accent mb-2">Team Experience Level</label>
//           <select
//             value={formData.experience}
//             onChange={(e) => handleInputChange(null, null, 'experience', e.target.value)}
//             className="w-full bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300"
//             required
//           >
//             <option value="">Select Experience Level *</option>
//             <option value="beginner">Beginner (0-1 years)</option>
//             <option value="intermediate">Intermediate (1-3 years)</option>
//             <option value="advanced">Advanced (3+ years)</option>
//           </select>
//         </div>

//         <div>
//           <label className="block font-body font-bold text-accent mb-2">What do you expect from INNOVERGENCE XXV?</label>
//           <textarea
//             value={formData.expectations}
//             onChange={(e) => handleInputChange(null, null, 'expectations', e.target.value)}
//             className="w-full bg-secondary/50 border-2 border-primary/50 rounded-lg px-4 py-3 text-accent focus:border-highlight focus:outline-none transition-colors duration-300 h-24"
//             placeholder="Share your expectations and goals..."
//             required
//           />
//         </div>
//       </div>
//     </div>
//   )

//   const renderConfirmation = () => (
//     <div className="space-y-6">
//       <h3 className="font-heading text-2xl font-bold text-highlight mb-4">Mission Briefing Confirmation</h3>
      
//       <div className="stark-panel rounded-xl p-6 space-y-4">
//         <div className="grid md:grid-cols-2 gap-4">
//           <div>
//             <strong className="text-highlight">Team Name:</strong>
//             <p className="text-accent">{formData.teamName}</p>
//           </div>
//           <div>
//             <strong className="text-highlight">Domain:</strong>
//             <p className="text-accent">{domains.find(d => d.id === formData.domain)?.name || 'Not selected'}</p>
//           </div>
//           <div>
//             <strong className="text-highlight">Team Leader:</strong>
//             <p className="text-accent">{formData.teamLeader.name}</p>
//           </div>
//           <div>
//             <strong className="text-highlight">Experience Level:</strong>
//             <p className="text-accent">{formData.experience}</p>
//           </div>
//         </div>
//       </div>

//       <div className="glass-panel rounded-xl p-6">
//         <h4 className="font-heading text-lg font-bold text-accent mb-4">Terms & Conditions</h4>
//         <div className="space-y-3 text-accent/90 font-body text-sm mb-4 max-h-32 overflow-y-auto">
//           <p>• Team must consist of exactly 5 members (1 leader + 4 members)</p>
//           <p>• All participants must be current students with valid student ID</p>
//           <p>• Teams must be present for the entire 24-hour duration</p>
//           <p>• Original work only - plagiarism will result in disqualification</p>
//           <p>• Mentors and resources will be provided during the event</p>
//           <p>• Winners will be selected by expert judges</p>
//           <p>• Internship opportunities subject to company evaluation</p>
//         </div>
        
//         <label className="flex items-center space-x-2 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={formData.agreementAccepted}
//             onChange={(e) => handleInputChange(null, null, 'agreementAccepted', e.target.checked)}
//             className="w-4 h-4 text-primary bg-secondary border-primary rounded focus:ring-highlight"
//             required
//           />
//           <span className="text-accent font-body">I accept the terms and conditions *</span>
//         </label>
//       </div>
//     </div>
//   )

//   return (
//     <div className="min-h-screen bg-secondary cosmic-bg pt-20 pb-12 px-4">
//       <div className="max-w-4xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="font-heading text-4xl md:text-6xl font-bold text-accent comic-shadow mb-4">
//             ASSEMBLE YOUR TEAM
//           </h1>
//           <p className="font-body text-xl text-accent/80 mb-8">
//             Register for INNOVERGENCE XXV - The Ultimate 24-Hour Coding Challenge
//           </p>
//           <div className="text-primary font-body">
//             Registration Deadline: <strong>October 8, 2025 (11:59 PM)</strong>
//           </div>
//         </div>

//         {renderStepIndicator()}

//         <form onSubmit={handleSubmit} className="space-y-8">
//           {currentStep === 1 && renderTeamInfo()}
//           {currentStep === 2 && renderTeamMembers()}
//           {currentStep === 3 && renderDomainSelection()}
//           {currentStep === 4 && renderConfirmation()}

//           {/* Navigation Buttons */}
//           <div className="flex justify-between items-center pt-8">
//             {currentStep > 1 ? (
//               <button
//                 type="button"
//                 onClick={() => setCurrentStep(prev => prev - 1)}
//                 className="bg-gray-600 hover:bg-gray-500 text-white font-body font-bold px-6 py-3 rounded-lg transition-colors duration-300"
//               >
//                 Previous
//               </button>
//             ) : (
//               <Link
//                 to="/"
//                 className="bg-gray-600 hover:bg-gray-500 text-white font-body font-bold px-6 py-3 rounded-lg transition-colors duration-300 inline-block"
//               >
//                 Back to Home
//               </Link>
//             )}

//             {currentStep < 4 ? (
//               <button
//                 type="button"
//                 onClick={() => setCurrentStep(prev => prev + 1)}
//                 className="bg-primary hover:bg-red-600 text-white font-body font-bold px-6 py-3 rounded-lg transition-colors duration-300 arc-reactor-pulse"
//               >
//                 Next Step
//               </button>
//             ) : (
//               <button
//                 type="submit"
//                 disabled={!formData.agreementAccepted}
//                 className="bg-highlight hover:bg-yellow-400 text-secondary font-body font-bold px-8 py-3 rounded-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed arc-reactor-pulse"
//               >
//                 🚀 ASSEMBLE TEAM
//               </button>
//             )}
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default Registration
