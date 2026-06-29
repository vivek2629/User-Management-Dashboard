import React from "react";
import { useState } from "react";
import "./FilterPopup.css";

function FilterPopup({
  setFilterFirstName,
  setFilterLastName,
  setFilterEmail,
  setShowFilterPopup,
}) {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");

  const handleApply = () => {
    setFilterFirstName(first);
    setFilterLastName(last);
    setFilterEmail(email);
    setShowFilterPopup(false);
  };
  return (
    <div className="filter-popup-container">
      <form>
        <h1>Filters (Advance) </h1>
        <div className="input-container">
          <label htmlFor="first-name">First Name</label>
          <input
            id="first-name"
            type="text"
            value={first}
            onChange={(e) => setFirst(e.target.value)}
            placeholder="filter by first name"
          />
        </div>
        <div className="input-container">
          <label htmlFor="Last-name">Last Name</label>
          <input
            id="first-name"
            type="text"
            value={last}
            onChange={(e) => setLast(e.target.value)}
            placeholder="filter by first name"
          />
        </div>
        <div className="input-container">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="filter by email"
          />
        </div>
        <button className="apply-btn" onClick={handleApply}>
          Apply
        </button>
      </form>
    </div>
  );
}

export default FilterPopup;
