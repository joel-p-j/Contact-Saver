import { IoIosContact } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import { FaAddressCard } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { useState } from "react";

const Card = ({ contacts,handleDelete }) => {
  const [favs, setFav] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites")) || [];
  });
  const handleFav = (contact) => {
    const isfavs = favs.find((fav) => fav.id === contact.id);
    let updatedfavs;
    if (isfavs) {
      updatedfavs = favs.filter((fav) => fav.id !== contact.id);
    } else {
      updatedfavs = [...favs, contact];
    }
    setFav(updatedfavs);
    localStorage.setItem("favourites", JSON.stringify(updatedfavs));
  };
  const isfav=(id)=>{
    return favs.some((fav)=>fav.id===id)
  }
 

  return (
    <div className="p-10 bg-gray-100 min-h-screen bg-gradient-to-r from-sky-200 to-sky-400">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contacts?.map((contact, index) => (
          <div
            className= "relative bg-white shadow-lg rounded-xl p-5 hover:scale-105 transition-transform duration-300"
            key={index}
          >
            <button onClick={()=>handleDelete(contact.id)} className="absolute top-3 right-3 text-green-800 hover:text-red-600"><FaTrash /></button>
            <div className="flex items-center gap-3 mb-3 text-2xl font-semibold text-gray-800">
              <IoIosContact className="text-sky-500" /> {contact.name}
            </div>
            <div className="flex items-center gap-3 mb-2 text-gray-700">
              <FaPhone className="text-green-500" /> {contact.number}
            </div>
            <div className="flex items-center gap-3 mb-4 text-gray-700">
              <FaAddressCard className="text-purple-500" /> {contact.address}
            </div>
            <button
              onClick={() => handleFav(contact)}
              className={`w-full py-2 rounded-lg transition-colors ${isfav(contact.id)? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-sky-500 hover:bg-sky-600 text-white"}`}
            >
              {
                isfav(contact.id)? "Remove from favourites":"Add to favourites"
              }
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
