import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home/Home'
import Sucursales from './components/Sucursales/Sucursales'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='body'>
      {/* <Home /> */}
      <Sucursales />
     </div>
    </>
  )
}

export default App
