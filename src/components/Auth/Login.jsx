import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { hashPassword } from '../../utils/hash';
import "./Auth.css";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const hashedPassword = await hashPassword(password);

    const admin = users.find(
      (u) => u.email === email && u.password === hashedPassword
    );

    if (!admin) {
      setError("Invalid email or password");
      return;
    }

    // ✅ Update state and localStorage
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentAdmin", admin.email);
    setIsLoggedIn(true); // trigger React re-render

    navigate("/admin"); // immediately go to admin page
  };

  return (
    <div className="authContainer">
      <form className="authForm" onSubmit={handleLogin}>
        <h2>Admin Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        {error && <p className="authError">{error}</p>}

        <p className="authSwitch">
          Don’t have an account? <Link to="/signup">Create one</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
