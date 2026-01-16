import React from 'react'
import Button from '../../components/Button'
import materialOne from '../../assets/materialOne.png'
import materialtree from '../../assets/materialtree.png'
import materialTwo from '../../assets/materialTwo.png'


function Materials() {
  return (
      <section className='section-container my-24 flex flex-col md:flex-row items-center 
      justify-center md:gap-20 gap-8'>
          
          <div className='md:w-1/2 mx-auto space-y-5  '>
              <h3 className='uppercase text-lg text-primary mb-4 font-semibold'>Materials</h3>
              <h2 className='capitalize text-4xl font-bold 
              md:w-1/2'>Very serious materials for making furniture</h2>
              <p className='text-secondary dark:text-white lg:w-1/2 mb-4'>
                  Because panto was very serious about designing furniture for our
                  environment, using a very expensive and famous capital but at a
                  low price</p>
              <Button text='More Info' />
          </div>
          <div className='md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center gap-10'>
              <div className='space-y-6'>
                  <img className='' src={materialOne} alt="" />
                  <img className='' src={materialTwo} alt="" />
              </div >
              <div className='md:col-span-2 col-span-1'>
                  <img className='w-full md:h-[445px]' src={materialtree} alt="" />
              </div>
          </div>

      </section>
  )
}

export default Materials