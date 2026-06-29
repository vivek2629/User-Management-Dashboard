import { use, useState } from "react";
import Headers from "./components/Headers/Headers";
import SearchBar from "./components/SearchBar/SearchBar";
import FilterControls from "./components/FilterControls/FilterControls";
import FilterPopup from "./components/FilterPopup/FilterPopup";
import UserTable from "./components/UserTable/UserTable";
import useUsers from "./hooks/useUsers";
import Pagination from "./components/Pagination/Pagination";
import UserForm from "./components/UserForm/UserForm";

import "./App.css";
import ConfirmDelete from "./components/ConfirmDelete/ConfirmDelete";

function App() {
  const { users, error, addUser, updateUser, deleteUser } = useUsers();
  const [currentPage, setCurrentPage] = useState(1);
  const [postPerPage, setPostPerPage] = useState(7);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterFirstName, setFilterFirstName] = useState("");
  const [filterLastName, setFilterLastName] = useState("");
  const [filterEmail, setFilterEmail] = useState("");
  const [showFilterPopup, setShowFilterPopup] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteUserId, setDeleteUserId] = useState(null);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFirstName =
      filterFirstName === "" ||
      user.firstName.toLowerCase().includes(filterFirstName.toLowerCase());

    const matchesLastName =
      filterLastName === "" ||
      user.lastName.toLowerCase().includes(filterLastName.toLowerCase());

    const matchesEmail =
      filterEmail === "" ||
      user.email.toLowerCase().includes(filterEmail.toLowerCase());

    return matchesSearch && matchesFirstName && matchesLastName && matchesEmail;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.id - b.id;
    } else {
      return b.id - a.id;
    }
  });

  const lastPostIndex = currentPage * postPerPage;
  const firstPostIndex = lastPostIndex - postPerPage;
  const currentUsersList = sortedUsers.slice(firstPostIndex, lastPostIndex);

  const handleDeleteConfirm = () => {
    deleteUser(deleteUserId);
    setDeleteUserId(null);
  };

  return (
    <div>
      <Headers />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <FilterControls
        showFilterPopup={showFilterPopup}
        setShowFilterPopup={setShowFilterPopup}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        setShowAddUser={setShowAddUser}
      />

      <Pagination
        totalUserList={sortedUsers.length}
        postPerPage={postPerPage}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
      {showFilterPopup && (
        <div
          className="popup-overlay"
          onClick={() => setShowFilterPopup(false)}
        >
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <FilterPopup
              setShowFilterPopup={setShowFilterPopup}
              filterFirstName={filterFirstName}
              filterLastName={filterLastName}
              filterEmail={filterEmail}
              setFilterFirstName={setFilterFirstName}
              setFilterLastName={setFilterLastName}
              setFilterEmail={setFilterEmail}
            />
          </div>
        </div>
      )}

      {showAddUser || selectedUser ? (
        <UserForm
          setShowAddUser={setShowAddUser}
          addUser={addUser}
          updateUser={updateUser}
          user={selectedUser}
          setSelectedUser={setSelectedUser}
        />
      ) : (
        <UserTable
          users={currentUsersList}
          setSelectedUser={setSelectedUser}
          setDeleteUserId={setDeleteUserId}
        />
      )}

      {deleteUserId && (
        <div className="popup-overlay" onClick={() => setDeleteUserId(null)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <ConfirmDelete
              handleDeleteConfirm={handleDeleteConfirm}
              setDeleteUserId={setDeleteUserId}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
