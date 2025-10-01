import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='bg-sky-800 p-5 shadow-md'>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <h1 className='text-white font-extrabold text-2xl md:text-3xl tracking-wide'>
          Contact Saver
        </h1>

        <div className='flex gap-6 md:gap-8 text-white font-semibold text-lg'>
          <Link 
            to='/' 
            className='hover:text-yellow-300 transition-colors duration-200'
          >
            Contacts
          </Link>
          <Link 
            to='/favourites' 
            className='hover:text-yellow-300 transition-colors duration-200'
          >
            Favourites
          </Link>
          <Link 
            to='/add' 
            className='hover:text-yellow-300 transition-colors duration-200'
          >
            Add Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
