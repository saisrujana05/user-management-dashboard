import { useState, useEffect } from "react";
import { addUser, editUser } from "../services/api";

function UserForm({ onSave, editingUser, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: { name: "" }
  });

  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name,
        email: editingUser.email,
        company: { name: editingUser.company?.name || "" }
      });
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "company") {
      setFormData({ ...formData, company: { name: value } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let savedUser;
      if (editingUser) {
        savedUser = await editUser(editingUser.id, formData);
      } else {
        savedUser = await addUser(formData);
      }
      onSave(savedUser);
      setFormData({ name: "", email: "", company: { name: "" } });
    } catch {
      alert("Error saving user");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="company"
        placeholder="Department"
        value={formData.company.name}
        onChange={handleChange}
        required
      />
      <button type="submit">{editingUser ? "Update User" : "Add User"}</button>
      {editingUser && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default UserForm;
