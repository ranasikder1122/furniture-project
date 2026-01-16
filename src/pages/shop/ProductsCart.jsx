import React from 'react'
import { getImgurl } from '../../utils/getImageURL'
import Rating from '../../components/Rating'
import { FiPlus } from 'react-icons/fi'

function ProductsCart({product}) {
  return (
      <div>
          <div className='bg-[#FAFAFA]'>
              <img src={getImgurl(`${product.imageUrl}`)} alt="" />
      </div>
      <div className='p-6 bg-white dark:bg-black shadow-sm'>
        <h4 className=' text-base mb-1'>{product.category}</h4>
        <h3 className='font-semibold text-xl mb-2'>{product.name}</h3>
        <Rating rating={product.rating} />
        <div className='flex justify-between items-center mt-5'>
          <p className='text-secondary dark:text-white font-bold text-lg'>
            <sup>$</sup><span>{product.price}</span>
          </p>
          <button className='bg-secondary text-white p-2 rounded-full hover:bg-black/60'>
            <FiPlus/>
          </button>
         </div>
       </div>
         
    </div>
  )
}

export default ProductsCart