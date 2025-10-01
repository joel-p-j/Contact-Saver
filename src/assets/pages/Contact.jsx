import React, { useEffect, useState } from 'react'
import Card from '../../components/Card'
import Search from '../../components/Search'
const Contact = () => {
    let [contacts,setContacts]=useState(JSON.parse(localStorage.getItem('contacts')) || [])
    let [filtered,setFiltered]=useState(contacts)
    
    useEffect(()=>{
      setFiltered(contacts)
    },[contacts])

  const handleDelete=(id)=>{
    const updated=contacts.filter((contact)=>contact.id!==id)
    setFiltered(updated)
    localStorage.setItem('contacts',JSON.stringify(updated))

    let favours=JSON.parse(localStorage.getItem('favourites'))
    const updatefavour=favours.filter((favour)=>favour.id!==id)
    localStorage.setItem('favourites',JSON.stringify(updatefavour))


      }
    
    const handlesearch=(query)=>{
      if (!query){
        setFiltered(contacts)
      }
      else{
        const lowerquery=query.toLowerCase()
        setFiltered(contacts.filter((contact)=>contact.name.toLowerCase().includes(lowerquery)))
      }
    }
  return (
    <div>
      <Search onsearch={handlesearch}/>
      <Card contacts={filtered} handleDelete={handleDelete}/>
      
    </div>
  )
}

export default Contact
