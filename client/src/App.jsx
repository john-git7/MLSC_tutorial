import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Registration from './Pages/Registration'
// import AdminLogin from './Pages/AdminLogin'
// import AdminDashboard from './Pages/AdminDashboard'
// import TeamLogin from './Pages/TeamLogin'
// import TeamDashboard from './Pages/TeamDashboard'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-secondary cosmic-bg">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Registration />} />
          {/* <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/team/login" element={<TeamLogin />} />
          <Route path="/team/dashboard" element={<TeamDashboard />} /> */}
        </Routes>
      </div>
    </Router>
  )
}

export default App
