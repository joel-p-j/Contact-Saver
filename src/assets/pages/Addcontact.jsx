import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Addcontact = () => {
  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    name: "",
    number: "",
    address: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const newContact = {
      id: Date.now(),
      ...formdata,
    };

    let storedContacts =
      JSON.parse(localStorage.getItem("contacts")) || [];

    if (!Array.isArray(storedContacts)) {
      storedContacts = [];
    }

    storedContacts.push(newContact);
    localStorage.setItem("contacts", JSON.stringify(storedContacts));

    setFormdata({ name: "", number: "", address: "" });

    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-sky-200 to-sky-400">
      <form
        onSubmit={onSubmit}
        className="w-[90%] md:w-[50%] lg:w-[35%] bg-white shadow-2xl rounded-2xl p-8 flex flex-col gap-6"
      >
        <h1 className="text-2xl font-bold text-center text-sky-600 border-b pb-3">
          ADD CONTACT
        </h1>

        <input
          name="name"
          value={formdata.name}
          onChange={handleInput}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
          type="text"
          placeholder="Enter Name"
          required
        />

        <input
          name="number"
          value={formdata.number}
          onChange={handleInput}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
          type="number"
          placeholder="Enter Number"
          required
        />

        <input
          name="address"
          value={formdata.address}
          onChange={handleInput}
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
          type="text"
          placeholder="Enter Address"
        />

        <button
          className="bg-gradient-to-r from-green-400 to-green-500 text-white py-2 rounded-lg font-semibold hover:from-green-500 hover:to-green-600"
          type="submit"
        >
          ADD
        </button>
      </form>
    </div>
  );
};

export default Addcontact;
