import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/api";
import UserForm from "./UserForm";
import Pagination from "./Pagination";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10);

  // Sorting
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch users");
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Error deleting user");
    }
  };

  const handleSave = (user) => {
    if (editingUser) {
      setUsers(
        users.map((u) =>
          u.id === editingUser.id ? { ...user, id: editingUser.id } : u
        )
      );
      setEditingUser(null);
    } else {
      setUsers([...users, { ...user, id: users.length + 1 }]);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
  };

  const handleCancel = () => {
    setEditingUser(null);
  };

  const handlePageChange = (page, limit = usersPerPage) => {
    setCurrentPage(page);
    setUsersPerPage(limit);
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const filteredUsers = users.filter((user) => {
    const [first, ...rest] = user.name.split(" ");
    const last = rest.join(" ") || "-";
    return (
      first.toLowerCase().includes(searchTerm.toLowerCase()) ||
      last.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.company?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortConfig.key) return 0;

    let aVal, bVal;

    if (sortConfig.key === "first") {
      aVal = a.name.split(" ")[0];
      bVal = b.name.split(" ")[0];
    } else if (sortConfig.key === "last") {
      aVal = a.name.split(" ").slice(1).join(" ") || "";
      bVal = b.name.split(" ").slice(1).join(" ") || "";
    } else if (sortConfig.key === "company") {
      aVal = a.company?.name || "";
      bVal = b.company?.name || "";
    } else {
      aVal = a[sortConfig.key] || "";
      bVal = b[sortConfig.key] || "";
    }

    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = sortedUsers.slice(indexOfFirstUser, indexOfLastUser);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>User List</h2>

      {/* User Form */}
      <UserForm
        onSave={handleSave}
        editingUser={editingUser}
        onCancel={handleCancel}
      />

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: "10px", display: "block" }}
      />

      {/* Users Table */}
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("id")}>ID</th>
            <th onClick={() => handleSort("first")}>First Name</th>
            <th onClick={() => handleSort("last")}>Last Name</th>
            <th onClick={() => handleSort("email")}>Email</th>
            <th onClick={() => handleSort("company")}>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user) => {
            const [first, ...rest] = user.name.split(" ");
            const last = rest.join(" ") || "-";
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{first}</td>
                <td>{last}</td>
                <td>{user.email}</td>
                <td>{user.company?.name || "-"}</td>
                <td>
                  <button onClick={() => handleEdit(user)}>Edit</button>
                  <button onClick={() => handleDelete(user.id)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination */}
      <Pagination
        totalUsers={sortedUsers.length}
        usersPerPage={usersPerPage}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
}

export default UserList;
