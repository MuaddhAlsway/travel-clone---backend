import { useEffect, useState } from "react";
import UsersTable from "./UsersTable";

function Dashboard() {
  const [adminCount, setAdminCount] = useState(0);
  const [blogCount, setBlogCount] = useState(0);

  useEffect(() => {
    setAdminCount(JSON.parse(localStorage.getItem("users"))?.length || 0);
    setBlogCount(JSON.parse(localStorage.getItem("blogPosts"))?.length || 0);
  }, []);

  return (
    <div className="dashboard">
      <div className="cards">
        <div className="card">
          <h4>Total Admins</h4>
          <p>{adminCount}</p>
        </div>

        <div className="card">
          <h4>Total Blogs</h4>
          <p>{blogCount}</p>
        </div>
      </div>

      <UsersTable />
    </div>
  );
}

export default Dashboard;
