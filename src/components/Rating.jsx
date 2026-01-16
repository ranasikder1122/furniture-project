import React from 'react'
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

function Rating({ rating }) {
    const totalStars = 5;
  return (
      <div className='flex space-x-1'>
          {
              Array.from({ length: totalStars }, (_, index) => {
                  const startIndex = index + 1;
                  return startIndex <= rating ? (<AiFillStar
                      className='text-yellow-500' key={index} />) : (<AiOutlineStar
                        className='text-gray-400'  key={index} />)
              })
      }
        </div>
  )
}

export default Rating