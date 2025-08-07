import React from 'react'
import NavBar from './Componets/NavBar'
import { Form, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import NgoFooter from './Componets/Footer'
import AboutUs from './pages/AboutUs'
import VolFrom from './pages/FomrVol'

function App() {
  return (
    <div>
      <NavBar></NavBar>

      <Routes>
        <Route path='/home' element={<Home></Home>}></Route>
        <Route path='/about' element={<AboutUs></AboutUs>}></Route>
        <Route path='/form' element={<VolFrom></VolFrom>}></Route>
      </Routes>
      <NgoFooter></NgoFooter>

    </div>
  )
}

export default App
