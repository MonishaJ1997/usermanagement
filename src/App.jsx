import React, { useState, useEffect } from "react";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import EditModal from "./components/EditModal";
import "./components/styles.css";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const App = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // Fetch API data on mount
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  // Add user
  const addUser = (newUser) => {
    setUsers([...users, { ...newUser, id: Date.now() }]);
  };

  // Delete user
  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  // Update user
  const updateUser = (updatedUser) => {
    setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    setEditingUser(null);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">👥 User Management System</h2>
      <UserForm onAddUser={addUser} />
      <UserList users={users} onDelete={deleteUser} onEdit={setEditingUser} />
      {editingUser && (
        <EditModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={updateUser}
        />
      )}
    </div>
  );
};

export default App;
