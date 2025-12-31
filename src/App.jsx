import { useState } from 'react'
import Header from './components/Header'
import Hero from   './components/Hero'
import About from   './components/About' 
import HowItWorks from   './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Contact  from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {

  return (
    <>
   <Header />
   <Hero />
   <About />
     <HowItWorks />
     <Testimonials />
     <Contact />
      <Footer />

    </>
  )
}

export default App
