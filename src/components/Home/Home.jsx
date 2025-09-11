import React from 'react'
import Navbar from '../Navbar/Navbar'
import SignIn from '../SignIn.jsx/SignIn'

const Home = () => {
  return (
    <div>
        <Navbar />
        <div className='body-home'><SignIn /></div>
        
    </div>
  )
}

export default Home
