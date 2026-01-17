import { IoIosContact } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import { FaAddressCard } from "react-icons/fa";
import { useEffect, useState } from "react";

const Favourites = () => {
  const [favslists, setFavslists] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavslists(favs);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-sky-200 to-sky-400">
      <h1 className="text-center font-bold text-3xl pt-10 text-red-500">
        Favourite List
      </h1>

      {favslists.length === 0 ? (
        <p className="text-center mt-20 text-gray-600">
          No favourite contacts yet ❤️
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5">
          {favslists.map((f) => (
            <div
              key={f.id}
              className="bg-white shadow-lg rounded-xl p-5"
            >
              <div className="flex items-center gap-3 text-xl font-semibold">
                <IoIosContact className="text-sky-500" /> {f.name}
              </div>
              <p className="flex items-center gap-2">
                <FaPhone className="text-green-500" /> {f.number}
              </p>
              <p className="flex items-center gap-2">
                <FaAddressCard className="text-purple-500" /> {f.address}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourites;
