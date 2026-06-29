import { useEffect, useState } from "react";
import userService from "../api/userService";

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await userService.getUsers();
      const mappedUsers = response.data.map((user) => {
        const names = user.name.split(" ");
        return {
          id: user.id,
          firstName: names[0] || "",
          lastName: names.slice(1).join(" ") || "",
          email: user.email,
          department: "IT",
        };
      });
      setUsers(mappedUsers);
    } catch (error) {
      console.log(error);
    }
  };

  const addUser = async (userData) => {
    const response = await userService.createUser(userData);
    setUsers((prev) => [...prev, response.data]);
  };

  const updateUser = async (id, userData) => {
    const response = await userService.updateUser(id, userData);
    setUsers((prev) => prev.map((u) => (u.id === id ? response.data : u)));
  };

  const deleteUser = async (id) => {
    await userService.deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return { users, error, addUser, updateUser, deleteUser };
};

export default useUsers;
