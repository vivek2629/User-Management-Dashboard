import React from "react";
import "./Pagination.css";

function Pagination({
  totalUserList,
  postPerPage,
  setCurrentPage,
  currentPage,
}) {
  let pages = [];
  for (let i = 1; i <= Math.ceil(totalUserList / postPerPage); i++) {
    pages.push(i);
  }
  return (
    <div className="pagination-container">
      {pages.map((page, index) => {
        return (
          <button
            key={index}
            className={page === currentPage ? "active-page" : "page-btn"}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        );
      })}
    </div>
  );
}

export default Pagination;
