import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './Styles/main.css'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'

function App() {

  return (
    <>
    <Navbar/>
    <Home/>
    </>
  )
}

export default App
