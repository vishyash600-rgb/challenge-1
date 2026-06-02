import React from 'react'
import { Outlet } from 'react-router-dom'
import Home from './components/pages/Home'
import Navbar from './components/pages/Navbar'

const Mainpage = () => {
  return (
    <div>
        <Navbar/>
        <div>
             <Home/>
        </div>
    
    </div>
  )
}

export default Mainpage
