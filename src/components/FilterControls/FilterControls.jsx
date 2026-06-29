import React from "react";
import { FaCaretDown } from "react-icons/fa";
import "./FilterControls.css";

function FilterControls({
  showFilterPopup,
  setShowFilterPopup,
  sortOrder,
  setSortOrder,
  setShowAddUser,
}) {
  return (
    <div className="filters-main">
      <div>
        <button className="filter-btn" onClick={() => setShowFilterPopup(true)}>
          Filters
        </button>
        <select
          className="filter-container"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">ASC</option>
          <option value="desc">DESC</option>
        </select>
      </div>
      <button className="add-user-btn" onClick={() => setShowAddUser(true)}>
        Add User
      </button>
    </div>
  );
}

export default FilterControls;
