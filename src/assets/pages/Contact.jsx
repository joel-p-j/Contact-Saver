import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import Search from "../../components/Search";

const Contact = () => {
  const [contacts, setContacts] = useState(
    JSON.parse(localStorage.getItem("contacts")) || []
  );
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    setFiltered(contacts);
  }, [contacts]);

  const handleDelete = (id) => {
    const updated = contacts.filter((c) => c.id !== id);
    setContacts(updated);
    setFiltered(updated);
    localStorage.setItem("contacts", JSON.stringify(updated));

    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    const updatedFavs = favs.filter((f) => f.id !== id);
    localStorage.setItem("favourites", JSON.stringify(updatedFavs));
  };

  const handlesearch = (query) => {
    if (!query) {
      setFiltered(contacts);
    } else {
      setFiltered(
        contacts.filter((c) =>
          c.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }
  };

  return (
    <>
      <Search onsearch={handlesearch} />
      <Card contacts={filtered} handleDelete={handleDelete} />
    </>
  );
};

export default Contact;
