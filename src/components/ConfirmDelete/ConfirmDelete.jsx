import React from "react";
import "./ConfirmDelete.css";

function ConfirmDelete({ handleDeleteConfirm, setDeleteUserId }) {
  const confirmDelete = () => {
    handleDeleteConfirm();
  };
  const cancelDelete = () => {
    setDeleteUserId(null);
  };
  return (
    <div className="delete-confiramtion-card">
      <h1>Are u Sure ?</h1>
      <p>This user will be permanently deleted.</p>
      <div className="delete-btn-container">
        <button className="delete-btn" onClick={confirmDelete}>
          Delete
        </button>
        <button className="cancel-btn" onClick={cancelDelete}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ConfirmDelete;
