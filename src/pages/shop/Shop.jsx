import React from 'react'
import bunner from '../../assets/bunner.png'
import Products from './Products'
import Materials from '../home/Materials'

function Shop() {
  return (
    <section className='min-h-screen'>
      {/* banner */}
      <div className='w-full h-[400px] bg-cover bg-center flex items-center justify-center text-white '
        style={{ backgroundImage: `url(${bunner})` }}>
          <h1 className='text-4xl font-bold'>Shop Our Products</h1>
      </div>
      <Products headLine="What's Your Choice" />
    </section>
  )
}

export default Shop