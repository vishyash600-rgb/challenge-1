import React from 'react'
import { createBrowserRouter, Route, RouterProvider } from 'react-router-dom'
import Mainpage from '../layouts/Mainpage'
import Login from '../layouts/components/pages/Login'
import Register from '../layouts/components/pages/Register'
import Authpage from '../layouts/Authpage'
import Home from '../layouts/components/pages/Home'

const Approutes = () => {
    let route = createBrowserRouter([
        {
            path:"/",
            element : <Authpage/>,
            children:[
                {
                    path:'',
                    element:<Login/>,
                },
                {
                    path:'register',
                    element:<Register/>,
                },
            ]
        },
        {
            path:"/home",
            element:<Mainpage/>,
            children:[
                {
                    path:'',
                    element:<Home/>,
                }
            ]
        }
    ])

  return <RouterProvider router={route}/>
    
}

export default Approutes
