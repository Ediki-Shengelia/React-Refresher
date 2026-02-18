import {path} from '../routes/web'
import React from 'react'
import {Outlet,Link} from 'react-router-dom'
const MainLayout = () => {
  return (
    <>
     <nav>
        <Link to={path.home}>Home</Link>
        <Link to={path.login}>Login</Link>
        <Link to={path.register}>Register</Link>
        </nav> 
        <hr />
        <Outlet/>
    </>
  )
}

export default MainLayout
