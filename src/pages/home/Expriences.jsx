import React from 'react'
import Recting from '../../assets/Rectangle.png'
import Button from '../../components/Button'

function Expriences() {
  return (
    <section className='section-container my-24 flex flex-col md:flex-row items-center 
      justify-center md:gap-20 gap-8'>
      <div className='md:w-1/2 md:h-[541px]'>
        <img className='h-full w-full' src={Recting} alt="" />
      </div>
      <div className='md:w-1/2 mx-auto space-y-5  '>
        <h3 className='uppercase text-lg text-primary mb-4 font-semibold'>experiences</h3>
        <h2 className='capitalize text-4xl font-bold md:w-1/2'>we provide you the best experience</h2>
        <p className='text-secondary dark:text-white lg:w-2/3 mb-4'>
          You don’t have to worry about the result because all of these interiors are
          made by people who are professionals in their fields with an
          elegant and lucurious style and with premium quality materials</p>
        <Button text='More Info'/>
      </div>
      
      </section>
  )
}

export default Expriences