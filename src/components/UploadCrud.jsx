import React, { useState } from "react";

function UploadCrud() {
  // Initial state
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", photo: "" });
  const [editingId, setEditingId] = useState(null);

  // Handle text input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle file input changes (photo upload)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, photo: reader.result }); 
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) return;

    if (editingId) {
      // Edit user
      const updatedUsers = users.map((user) =>
        user.id === editingId ? { ...user, ...form } : user
      );
      setUsers(updatedUsers);
      setEditingId(null);
    } else {
      // Add user
      const newUser = {
        id: Date.now(),
        name: form.name,
        email: form.email,
        photo: form.photo || "",
      };
      setUsers([...users, newUser]);
    }

    // Reset form
    setForm({ name: "", email: "", photo: "" });
  };

  // Edit button click
  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, photo: user.photo });
    setEditingId(user.id);
  };

  // Delete button click
  const handleDelete = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">React CRUD with Photo Upload</h2>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-3">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="file"
              accept="image/*"
              className="form-control"
              onChange={handleFileChange}
            />
          </div>
          <div className="col-md-3">
            <button type="submit" className="btn btn-success w-100">
              {editingId ? "Update User" : "Add User"}
            </button>
          </div>
        </div>
      </form>

      {/* User List */}
      <div className="mt-5">
        <h4>User List</h4>
        {users.length === 0 ? (
          <p>No users added yet.</p>
        ) : (
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>#</th>
                <th>Photo</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>
                    {user.photo ? (
                      <img
                        src={user.photo}
                        alt="User"
                        style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "50%" }}
                      />
                    ) : (
                      "No Photo"
                    )}
                  </td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default UploadCrud;
