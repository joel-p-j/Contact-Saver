import React, { useEffect, useState } from 'react'

const Addcontact = () => {

    const [formdata,setFormdata]=useState({
        id: Date.now(),
        name:'',
        number:'',
        address:''
    })
   
    const handleInput=(e)=>{
        const {name,value}=e.target
        setFormdata({...formdata,[name]:value})
    }

    
    let storedContacts=JSON.parse(localStorage.getItem('contacts'))||[]

    if (!Array.isArray(storedContacts)){
        storedContacts=[]
    }
    const onSubmit=(e)=>{
        e.preventDefault()
        storedContacts.push(formdata)
        localStorage.setItem('contacts',JSON.stringify(storedContacts))
                clearfield()

    }

    const clearfield=()=>{
        setFormdata({
        name:'',
        number:'',
        address:''
    })
        return
    }


  return (
   <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-sky-200 to-sky-400">
  <form onSubmit={onSubmit} className="w-[90%] md:w-[50%] lg:w-[35%] bg-white shadow-2xl rounded-2xl p-8 flex flex-col gap-6">
    <h1 className="text-2xl font-bold text-center text-sky-600 tracking-wide border-b pb-3">
      ADD CONTACT
    </h1>

    <input name='name' value={formdata.name} onChange={handleInput}
      className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none transition duration-200"
      type="text"
      placeholder="Enter Name"
    />
    <input name='number' value={formdata.number} onChange={handleInput}
      className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none transition duration-200"
      type="number"
      placeholder="Enter Number"
    />
    <input name='address' value={formdata.address} onChange={handleInput}
      className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none transition duration-200"
      type="text"
      placeholder="Enter Address"
    />

    <button
      className="bg-gradient-to-r from-green-400 to-green-500 text-white py-2 rounded-lg font-semibold hover:from-green-500 hover:to-green-600 transition duration-300 shadow-md"
      type="submit"
    >
      ADD
    </button>
  </form>
</div>

  )
}

export default Addcontact
