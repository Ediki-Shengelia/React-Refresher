import {  useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import Auth from './components/Auth'
import Form from './components/Form'

function App() {

  const [user,setUser]=useState([
    {id:1,   
      username:"Ediki",
      location:"zugdidi",
      number:"+995555123",},

    {
      id:2,
       username:"mariami",
      location:"Tbilisi",
      number:"+9955512323",
    },
    {id:3,
        username:"Valeri",
      location:"qutaisi",
      number:"+99557883",
    }
  ]);
  return <div>
    {/* {user.map((user)=>{
      return <Card
        key={user.id}
        username={user.username}
        location={user.location}
        number={user.number}
      />
    })}    */}

    {/* <Auth/> */}
    <Form/>
  </div>
}

export default App
