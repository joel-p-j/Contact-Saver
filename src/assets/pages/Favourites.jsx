import { IoIosContact } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import { FaAddressCard } from "react-icons/fa";
import React, { useEffect, useState } from 'react'

const Favourites = () => {
  const [favslists,setFavslists]=useState([])
  const handlefavlist=()=>{
    let favour=JSON.parse(localStorage.getItem('favourites'))
    setFavslists(favour)
  }

  useEffect(()=>{
    handlefavlist()
  },[])
  return (
   <div className="min-h-screen bg-gradient-to-r from-sky-200 to-sky-400">
      <h1 className='text-center font-bold text-3xl pt-10 text-red-500'>Favourite List</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 p-5'>

      {

        favslists?.map((favslist,index)=>(
          <div className='bg-sky-100 shadow-lg rounded-xl p-5 hover:scale-105 transition-transform duration-300' key={index}>
                      <div className='flex items-center gap-3 mb-3 text-2xl font-semibold text-gray-800'>
                        <IoIosContact className='text-sky-500' /> {favslist.name}
                      </div>
                      <div className='flex items-center gap-3 mb-2 text-gray-700'>
                        <FaPhone className='text-green-500' /> {favslist.number}
                      </div>
                      <div className='flex items-center gap-3 mb-4 text-gray-700'>
                        <FaAddressCard className='text-purple-500' /> {favslist.address}
                      </div>
                    
                    </div>
        ))
      }
              </div>

    </div>
  )
}

export default Favourites
