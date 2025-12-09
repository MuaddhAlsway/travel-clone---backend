import { useEffect, useState } from "react";

function UsersTable() {
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    setAdmins(users);
  }, []);

  return (
    <div className="usersTable">
      <h2>Admins</h2>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created At</th>
          </tr>
        </thead>

        <tbody>
          {admins.map((admin, index) => (
            <tr key={admin.id}>
              <td>{index + 1}</td>
              <td>{admin.email}</td>
              <td>{admin.role}</td>
              <td>{admin.createdAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
