import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Banner from './components/Banner'
import Experts from './components/Experts'
import NewLetter from './components/NewLetter'
import Plan from './components/Plan'
import Footer from './components/Footer'



function App() {

  return (
    <>
    <Header />
    <Banner />
   <Experts />
   <NewLetter />
   <Plan />
   <Footer />
    </>
  )
}

export default App
