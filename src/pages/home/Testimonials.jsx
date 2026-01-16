import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Navigation } from 'swiper/modules';
import { reviews } from '../../utils/reviews';
import Rating from '../../components/Rating';
import 'swiper/css/navigation';

function Testimonials() {
  return (
      <section className='section-container px-8'>
          <div className='text-center mb-12 space-y-5'>
              <h3 className='uppercase text-lg text-primary mb-4 font-semibold'>Testimonials</h3>
              <h2 className='capitalize text-4xl font-bold mb-4 '>
                  Our Client Reviews </h2>
          </div>
          {/* review cards */}
          <Swiper
              slidesPerView={1}
              spaceBetween={10}
              pagination={{
                  clickable: true,
              }}
              breakpoints={{
            
                  640: {
                      slidesPerView: 1,
                      spaceBetween: 20,
                  },
                  768: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                  },
                  1024: {
                      slidesPerView: 3,
                      spaceBetween: 20,
                  },
              }}
              modules={[Pagination,Navigation]}
              navigation={true}
              className="mySwiper"
          >
              {
                  reviews.map((review, index) => (
                      <SwiperSlide key={index} className='bg-no-repeat bg-cover rounded-lg'
                          style={{ backgroundImage: `url(${review.coverImg})` }}>
                          <div className='md:h-[547px] flex justify-center items-center mb-4'>
                              <div className='mt-16 mb-5 bg-white border rounded-xl
                               md:w-4/5 w-full p-4 relative '>
                                  <img
                                      src={review.image}

                                      className="size-20 absolute -top-5 left-1/2 -translate-x-1/2 rounded-full 
                                      ring-2 ring-primary object-cover"
                                  />
                                  <div className='mt-16 text-center'>
                                      <h3 className='text-lg font-semibold dark:text-black'>{review.name}</h3>
                                      <p className='mt-3 dark:text-black'>Verified Customer</p>
                                      <p className='text-gray-500 dark:text-black mb-4'>"{review.review}"</p>
                                      <div className='w-full mx-auto mb-2 flex items-center justify-center text-center'>
                                          <Rating rating={review.rating}/>
                                      </div>
                                  </div>
                             </div>
                          </div>
                      </SwiperSlide>
                      
                  ))
              }
              
          </Swiper>
      </section >
  )
}

export default Testimonials