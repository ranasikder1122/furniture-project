import React, { useState } from 'react'
import { products } from '../../utils/products'
import ProductsCart from './ProductsCart'
import Button from '../../components/Button';

function Products({ headLine}) {
    const categories = ['Chair', 'Beds', 'Sofa', 'Lamp'];
    const [selectedCategory, setSelectedCategory] = useState('Chair');
    const [visibleProduct, setVisibleProduct] = useState(4);
    const loadMoreProduct = ()=>{
        setVisibleProduct((prev)=> prev + 4)
    }
    const filteredProducts = products.filter((product) => product.category === selectedCategory);
  return (
      <div>
          <div className='section-container'>
              <h2 className='text-4xl font-bold text-center my-8'>{headLine}</h2>
              {/* category tabs */}
              <div className='bg-[#1E1E1E1E] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mt-16 '>
                  <div className='flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4'>
                      {
                          categories.map((category, index) => (
                              <button onClick={() => {
                                  setSelectedCategory(category); 
                                  setVisibleProduct(4);
                              }}
                                  className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-primary
                                     hover:text-white ${setSelectedCategory === category ? 'bg-white text-primary':'text-secondary'}`}
                                  key={index}>{category}</button>
                          ))
                      }
             </div>
              </div>
              {/* products grid */}
              <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-16'>
                  {
                      filteredProducts.slice(0, visibleProduct).map((product, index) => (
                          <ProductsCart key={index} product={product} />
                     ))
                  }
              </div>
              {/* load more btn */}
              {
                  visibleProduct < filteredProducts.length && (
                      <div onClick={ loadMoreProduct } className='flex justify-center mt-12 text-lg font-bold'>
                          <Button  text='View All'/>
                      </div>
                  )
              }
            </div>
    </div>
  )
}

export default Products