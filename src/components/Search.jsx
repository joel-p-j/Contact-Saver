import { useState } from "react";

const Search = ({ onsearch }) => {
  const [inputvalue, setInputvalue] = useState("");

  const handleInput = (e) => {
    const value = e.target.value;
    setInputvalue(value);
    onsearch(value);
  };

  return (
    <div className="w-full flex justify-center pt-10 bg-gradient-to-r from-sky-200 to-sky-400">
      <input
        value={inputvalue}
        onChange={handleInput}
        className="bg-white w-[60%] p-4 h-12 rounded-2xl shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500"
        type="text"
        placeholder="Search contacts by name or number..."
      />
    </div>
  );
};

export default Search;
