
import { FaSearch } from 'react-icons/fa'
import bunner from '../../assets/bunner.png'
import TooltipButton from '../../components/TooltipButton'


function Hero() {
  return (
      <section className='h-screen bg-cover bg-center text-white relative' 
          style={{ backgroundImage: `url(${bunner})` }}>
          <div className=' md:pt-44 pt-24 text-center space-y-6 md:w-1/2 mx-auto px-2'>
              <h1 className='text-4xl lg:text-6xl font-medium lg:leading-tight leading-snug '>
                  Make your interior more
                  minimalistic & modern
              </h1>
              <p className='text-2xl font-normal lg:w-1/2 mx-auto'>
                  Turn your room with panto into a lot more minimalist and modern with ease and speed
              </p>
              {/* input fleid */}
              <div className='relative inline-block'>
                  <input className='w-full md:w-80 px-6 py-2  bg-white/25 rounded-full
                   border border-gray-400 focus:outline-none placeholder:text-white cursor-pointer'
                      type="text" placeholder='search furniture' />
                  <div className='absolute right-3 top-1/2 transform -translate-y-1/2 
                  p-2 bg-primary rounded-full'>
                      <FaSearch/> 
                  </div>
              </div>
          </div>
          {/* botto blur effect */}
          <div className='absolute inset-x-0 bottom-0 h-3/4 -mb-2 bg-gradient-to-t 
          from-white/70 via-transparent to-transparent blur-sm'/>
          {/* hover button for display tooltip box */}

          <div className='hidden xl:block absolute bottom-40 left-24 group '>
              <TooltipButton position='bottom' />
          </div>

          <div className='hidden xl:block absolute bottom-40 left-[500px] group '>
              <TooltipButton position='bottom' />
          </div>
          <div className='hidden xl:block absolute bottom-40 right-[500px] group '>
              <TooltipButton position='bottom' />
          </div>
          <div className='hidden xl:block absolute bottom-40 right-[100px] group '>
              <TooltipButton position='bottom' />
          </div>
    </section>
  )
}

export default Hero