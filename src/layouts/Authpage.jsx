import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/pages/Navbar'

const Authpage = () => {
  return (
    <div>
        <div >
        <Navbar/>
        </div>
        <div>
       <Outlet/>
        </div>
     
    </div>
  )
}

export default Authpage
