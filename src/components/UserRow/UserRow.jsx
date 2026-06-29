import React from "react";
import { FaUserEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

import "./UserRow.css";

function UserRow(props) {
  const { userDetails, handleUserSelected, handleUserDelete } = props;
  const { id, firstName, lastName, email, department } = userDetails;
  const editClicked = () => {
    handleUserSelected(id);
  };

  const deleteClicked = () => {
    handleUserDelete(id);
  };
  return (
    <tr>
      <td>{id}</td>
      <td>{firstName}</td>
      <td>{lastName}</td>
      <td>{email}</td>
      <td>{department}</td>
      <td>
        {" "}
        <span className="user-control">
          <FaUserEdit className="edit-icon" onClick={editClicked} />
          <MdDelete className="delete-icon" onClick={deleteClicked} />
        </span>
      </td>
    </tr>
  );
}

export default UserRow;
