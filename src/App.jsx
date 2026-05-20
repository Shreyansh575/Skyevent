import React from 'react'
import Navbar from './navigation/Navbar'
import Landing from './Pages/Landing'
import Login from './Pages/Login'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Events from './Pages/Events'
import AuthPage from './Pages/Authpage'

const App = () => {
  return (
    <div className='h-screen '>
      <Navbar/>
      
      {/* <Login/> */}

      <Routes>
        <Route path='/' element={<Landing/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/events' element={<Events/>} />
        <Route path='/auth' element={<AuthPage/>} />
      </Routes>
    </div>
  )
}

export default App
