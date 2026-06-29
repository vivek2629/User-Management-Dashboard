import React from "react";
import { useState } from "react";
import { validator } from "../../utils/validators";
import "./UserForm.css";

function UserForm({
  setShowAddUser,
  addUser,
  updateUser,
  user,
  setSelectedUser,
}) {
  const isEditMode = !!user;
  const [newFirstName, setNewFirstName] = useState(user?.firstName || "");
  const [newLastName, setNewLastName] = useState(user?.lastName || "");
  const [newEmail, setNewEmail] = useState(user?.email || "");
  const [errors, setErrors] = useState({});
  const [department, setDepartment] = useState(user?.department || "");

  // console.log(user);

  const handleAddUser = (e) => {
    e.preventDefault();
    console.log(addUser);
    const data = {
      firstName: newFirstName,
      lastName: newLastName,
      email: newEmail,
      department: department,
    };
    const errors = validator(data);

    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    if (isEditMode) {
      updateUser(user.id, data);
    } else {
      addUser(data);
    }
    setSelectedUser(false);
    setShowAddUser(false);
  };

  return (
    <form onSubmit={handleAddUser}>
      <h1>{isEditMode ? "Edit User" : "Add User"}</h1>
      <div className="name-container">
        <div className="input-container">
          <label htmlFor="first-name">First Name</label>
          <input
            type="text"
            id="first-name"
            value={newFirstName}
            onChange={(e) => setNewFirstName(e.target.value)}
          ></input>
        </div>
        <div className="input-container">
          <label htmlFor="last-name">Last Name</label>
          <input
            type="text"
            id="last-name"
            value={newLastName}
            onChange={(e) => setNewLastName(e.target.value)}
          ></input>
        </div>
      </div>
      <div className="other-details-container">
        <div className="input-container">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          ></input>
        </div>
        <div className="input-container">
          <label htmlFor="department">Department</label>
          <input
            type="text"
            id="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          ></input>
        </div>
      </div>
      <div className="form-buttons-container">
        <button type="submit" className="add-new-user">
          {isEditMode ? "Update" : "Add User"}
        </button>
        <button
          className="cancel-add-user"
          onClick={() => {
            setSelectedUser(false);
            setShowAddUser(false);
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default UserForm;
