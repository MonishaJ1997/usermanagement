import React, { useState } from "react";

const UserForm = ({ onAddUser }) => {
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in all fields!");
      return;
    }
    onAddUser(formData);
    setFormData({ name: "", email: "" });
  };

  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit}>
      <h5>Add New User</h5>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Full Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="email"
        className="form-control mb-2"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <button className="btn btn-primary w-100">Add User</button>
    </form>
  );
};

export default UserForm;
