
import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { RiShoppingCartFill } from "react-icons/ri";
import { FaBars } from 'react-icons/fa';
import { FaTimes } from "react-icons/fa";


const navItemss = [
    { path: '/', label: 'Furniture' },
    { path: '/shop', label: 'Shop' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' }
]

const NavItems = ({toggleMenu}) => {
    return (
        <ul className='flex flex-col md:flex-row items-center md:space-x-8 gap-8'>
            {
                navItemss.map((item,index) => (
                    <li onClick={toggleMenu} key={index}>
                        <NavLink className={({ isActive}) =>
                            isActive
                                ? 'text-primary font-bold'
                                : 'hover:text-primary'
                                 } to={item.path}>{item.label}</NavLink>
                 </li>
             ))   
           }
        </ul>
    )
}

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const toggleMenu = () => {
        setIsMenuOpen(previousState =>!previousState)
    }
    const [isScrolled, setIsScrolled] = useState(false);
    // when Scroll ,apply bg-color to navbar
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.addEventListener('scroll', handleScroll);
        }
    },[])

  return (
      <header className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ease-in-out 
      ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent text-white'}`}>
          <nav className='container mx-auto max-w-screen-2xl  
                    flex justify-between items-center py-6 px-4'>
              {/* logo */}
              <Link className='font-bold' to='/'>Panto</Link>
              
              {/* hamburger menu for phone */}
               
              <div onClick={toggleMenu} className='md:hidden text-xl cursor-pointer hover:text-primary'>
                  {
                      isMenuOpen ? null : <FaBars />
                  }
              </div>
                   
              {/* desktop menu items */}
              <div className='hidden md:flex'>
                  <NavItems/>
              </div>
              {/* phone menu items */}

              <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 
                text-white flex flex-col items-center justify-center transition-transform space-y-8 transform
                  ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden `}>
                  <div className='cursor-pointer absolute top-4 right-4 text-xl' onClick={toggleMenu}>
                      < FaTimes />
                  </div>
                  <NavItems toggleMenu={ toggleMenu} />
                </div>
              
              {/* cart icon */}
              <div className='hidden md:block cursor-pointer relative'>
                  <RiShoppingCartFill />
                  <sup className='absolute top-0-right-3 left-2 bg-primary text-white w-4 h-4
                  rounded-full flex items-center justify-center text-xs'>0</sup>
              </div>
          </nav>
      </header>
  )
}

export default NavBar