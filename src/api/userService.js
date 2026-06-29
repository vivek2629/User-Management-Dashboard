import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const userService = {
  getUsers: async () => {
    const response = await axios.get(API_URL);
    return response;
  },
  createUser: async (userData) => {
    const response = await axios.post(API_URL, userData);
    return response;
  },
  updateUser: async (id, userData) => {
    const response = await axios.put(`${API_URL}/${id}`, userData);
    return response;
  },
  deleteUser: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response;
  },
};

export default userService;
