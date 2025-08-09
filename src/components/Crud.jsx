import React from 'react'

const Crud = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Simple React CRUD App</h2>

      {/* Form */}
      <form >
        <div className="row g-3">
          <div className="col-md-4">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Name"
            
            />
          </div>
          <div className="col-md-4">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Email"
            />
          </div>
          <div className="col-md-4">
            <button type="submit" className="btn btn-success w-100">
             Add User
            </button>
          </div>
        </div>
      </form>

      {/* User List */}
      {/* <div className="mt-5">
        <h4>User List</h4>
        {users.length === 0 ? (
          <p>No users added yet.</p>
        ) : (
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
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
      </div> */}
    </div>
  )
}

export default Crud
