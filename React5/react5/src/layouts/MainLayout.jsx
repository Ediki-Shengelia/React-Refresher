import React from 'react'
import {Outlet,Link} from 'react-router-dom'
import { paths } from '../routes/path'
const MainLayout = () => {
  return (
    <>
      <nav>
        <Link to={paths.home}>Home</Link>
        <Link to={paths.dashboard}>Dashboard</Link>
      </nav>
      <hr />
      <Outlet/>
    </>
  )
}

export default MainLayout
