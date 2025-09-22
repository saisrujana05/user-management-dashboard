import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// Get all users
export const getUsers = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching users");
  }
};

// Add a user (Note: JSONPlaceholder will only simulate adding)
export const addUser = async (user) => {
  try {
    const response = await axios.post(API_URL, user);
    return response.data;
  } catch (error) {
    throw new Error("Error adding user");
  }
};

// Edit user
export const editUser = async (id, user) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, user);
    return response.data;
  } catch (error) {
    throw new Error("Error editing user");
  }
};

// Delete user
export const deleteUser = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  } catch (error) {
    throw new Error("Error deleting user");
  }
};
