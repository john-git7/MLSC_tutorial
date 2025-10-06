import React from 'react'
import Hero from '../Components/Hero'
import About from '../Components/About'
import Timeline from '../Components/Timeline'
import Prizes from '../Components/Prizes'
import Sponsors from '../Components/Sponsors'
import FAQs from '../Components/FAQs'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <Timeline />
      <Prizes />
      <Sponsors />
      <FAQs />
      <Footer />
    </main>
  )
}

export default Home
