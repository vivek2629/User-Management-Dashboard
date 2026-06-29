import React from "react";
import axios from "axios";
import UserRow from "../UserRow/UserRow";
import "./UserTable.css";

function UserTable({ users, setSelectedUser, setDeleteUserId }) {
  const handleUserSelected = (uniqId) => {
    const selectedUserDetails = users.find((user) => user.id === uniqId);
    setSelectedUser(selectedUserDetails);
  };
  const handleUserDelete = (uniqId) => {
    setDeleteUserId(uniqId);
  };
  return (
    <div className="table-main">
      {users.length === 0 ? (
        <div className="not-found">
          <img
            src="https://res.cloudinary.com/dpencg7d8/image/upload/v1782748720/image-removebg-preview_nactyn.png"
            alt="no users"
          />
          <h1>User Not Found</h1>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users &&
              users.map((eachUser) => {
                return (
                  <UserRow
                    key={eachUser.id}
                    userDetails={eachUser}
                    handleUserSelected={handleUserSelected}
                    handleUserDelete={handleUserDelete}
                  />
                );
              })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserTable;
