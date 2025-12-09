import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { hashPassword } from '../../utils/hash';
import "./Auth.css";

function SignUp({ setIsLoggedIn }) {  // <- receive setter from App
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some((u) => u.email === email)) {
      setError("Email already exists");
      return;
    }

    const hashedPassword = await hashPassword(password);

    const newAdmin = {
      id: Date.now(),
      email,
      password: hashedPassword,
      role: "admin",
      createdAt: new Date().toLocaleString()
    };

    localStorage.setItem("users", JSON.stringify([...users, newAdmin]));
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentAdmin", email);

    setIsLoggedIn(true); // ✅ important: update App state

    navigate("/admin"); // redirect to admin page
  };

  return (
    <div className="authContainer">
      <form className="authForm" onSubmit={handleSignUp}>
        <h2>Create Admin Account</h2>

        <input
          type="email"
          placeholder="Admin Email"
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

        <button type="submit">Create Account</button>

        {error && <p className="authError">{error}</p>}

        <p className="authSwitch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
