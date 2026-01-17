import { IoIosContact } from "react-icons/io";
import { FaPhone, FaTrash } from "react-icons/fa6";
import { FaAddressCard } from "react-icons/fa";
import { useEffect, useState } from "react";

const Card = ({ contacts, handleDelete }) => {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const storedFavs =
      JSON.parse(localStorage.getItem("favourites")) || [];
    setFavs(storedFavs);
  }, []);

  const isFavourite = (id) => {
    return favs.some((fav) => fav.id === id);
  };

  const handleFavourite = (contact) => {
    let updatedFavs;

    if (isFavourite(contact.id)) {
      updatedFavs = favs.filter((fav) => fav.id !== contact.id);
    } else {
      updatedFavs = [...favs, contact];
    }

    setFavs(updatedFavs);
    localStorage.setItem("favourites", JSON.stringify(updatedFavs));
  };

  return (
    <div className="p-10 min-h-screen bg-gradient-to-r from-sky-200 to-sky-400">
      {/* 🔴 NO CONTACT MESSAGE */}
      {contacts.length === 0 ? (
        <div className="flex flex-col items-center justify-center pt-32 text-center">
          <IoIosContact className="text-7xl text-sky-600 mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">
            No contacts now
          </h2>
          <p className="text-gray-600 mt-1">
            Add some contacts first
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="relative bg-white shadow-md rounded-2xl p-6"
            >
              <button
                onClick={() => handleDelete(contact.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-600"
              >
                <FaTrash />
              </button>

              <div className="flex items-center gap-3 text-xl font-semibold mb-2">
                <IoIosContact className="text-sky-500" />
                {contact.name}
              </div>

              <p className="flex items-center gap-2">
                <FaPhone className="text-green-500" />
                {contact.number}
              </p>

              <p className="flex items-center gap-2 mb-4">
                <FaAddressCard className="text-purple-500" />
                {contact.address}
              </p>

              <button
                onClick={() => handleFavourite(contact)}
                className={`w-full py-2 rounded-lg font-semibold ${
                  isFavourite(contact.id)
                    ? "bg-red-500 text-white"
                    : "bg-sky-500 text-white"
                }`}
              >
                {isFavourite(contact.id)
                  ? "Remove from Favourites"
                  : "Add to Favourites"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Card;
