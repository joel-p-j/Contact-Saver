import React, { useState } from 'react'

const Search = ({onsearch}) => {
    const [inputvalue,setInputvalue]=useState('')
    const handleinput=(e)=>{
        const newvalue=e.target.value
        setInputvalue(newvalue)
        onsearch(newvalue)
    }

  return (
      <div className="w-[100%] flex justify-center pt-10 bg-gray-100 bg-gradient-to-r from-sky-200 to-sky-400">
        <input
          onChange={handleinput}
          value={inputvalue}
          className="bg-sky-100 w-[60%] p-5 rounded-xl h-10"
          type="text"
          placeholder="search for contacts"
        />
    </div>
  )
}

export default Search
