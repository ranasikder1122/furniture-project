import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'
import {  Link } from 'react-router-dom'

function Footer() {
  return (
      <footer className="  bg-secondary-bg text-black  dark:bg-gray-800 dark:text-white pt-20 mt-5 pb-5">
          <div className="section-container grid grid-cols-1 gap-8 px-8 sm:grid-cols-2 md:grid-cols-5 ">
              {/*logo and details  */}
              <div className="md:col-span-2">
                  <h2 className="text-2xl font-bold mb-4">
                      <Link to='/'>Panto</Link>
                  </h2>
                  <p className=" md:mr-12">
                      YourCompany is dedicated to providing the best quality products to enhance your home and
                      lifestyle. We combine style and comfort to transform your living spaces into modern sanctuaries.
                  </p>
              </div>
              {/* service div */}
              <div>
                  <h2 className='text-xl font-semibold mb-4 '>
                      Service
                  </h2>
                  <ul className='space-y-2'>
                      <li>
                          <Link to='/' className='hover:text-primary'>Email marketing</Link>
                      </li>
                      <li>
                          <Link to='/' className='hover:text-primary'>Campaigns</Link>
                      </li>
                      <li>
                          <Link to='/' className='hover:text-primary'>Branding</Link>
                      </li>
                 
                  </ul>
              </div>
              <div>
                  <h2 className='text-xl font-semibold mb-4 '>
                      Furniture
                  </h2>
                  <ul className='space-y-2'>
                      <li>
                          <Link to='/' className='hover:text-primary'>Beds</Link>
                      </li>
                      <li>
                          <Link to='/' className='hover:text-primary'>chairs</Link>
                      </li>
                      <li>
                          <Link to='/' className='hover:text-primary'>All</Link>
                      </li>

                  </ul>
              </div>
              <div>
                  <h2 className='text-xl font-semibold mb-4 '>
                      Follow us
                  </h2>
                  <ul className='space-y-2'>
                      <li>
                          <Link to='/' className='hover:text-primary flex gap-2'>
                          <FaFacebookF className='mt-0.5'/> <span>Facebok</span>
                          </Link>
                      </li>
                      <li>
                          <Link to='/' className='hover:text-primary flex gap-2'>
                              <FaTwitter className='mt-0.5' /> <span>Twitter</span>
                          </Link>
                      </li>
                      <li>
                          <Link to='/' className='hover:text-primary flex gap-2'>
                              <FaInstagram className='mt-0.5' /> <span>Instagram</span>
                          </Link>
                      </li>

                  </ul>
              </div>
              
          </div>
          {/* coppyRight */}
          <div className='mt-12 section-container flex flex-col sm:flex-row sm:justify-between sm:items-center 
          sm:text-center gap-4 text-left text-black dark:bg-gray-800 dark:text-white border-t border-gray-300 pt-4'>
              <p>
               Coppyright   &coppy; {new Date().getFullYear()}
              </p>
              <div className='flex items-center  gap-4'>
                  <Link to='/'>Terms & Conditions</Link>
                  <Link to='/'>Privacy Policy</Link>
              </div>
          </div>
          
    </footer>
  )
}

export default Footer