import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-sky-800 p-5 shadow-md border-b border-sky-700">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-white font-extrabold text-2xl tracking-wide">
          Contact Saver
        </h1>

        <div className="flex gap-8 text-white font-semibold">
          <Link to="/" className="hover:text-yellow-300 transition">
            Contacts
          </Link>
          <Link to="/favourites" className="hover:text-yellow-300 transition">
            Favourites
          </Link>
          <Link to="/add" className="hover:text-yellow-300 transition">
            Add Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
