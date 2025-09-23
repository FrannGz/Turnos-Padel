import React from 'react'
import Navbar from '../Navbar/Navbar'
import Cards from '../Cards/Cards'
import Tittle from '../../assets/predios-text.png';

const Sucursales = () => {
  return (
    <div>
      <Navbar />
      <div className='titulo-sucursales'>
        <img className='img-sucursales' src={Tittle} alt="" />
        </div>
      <div className='body-sucursales'><Cards /></div>
    </div>
  )
}

export default Sucursales
