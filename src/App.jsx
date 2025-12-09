// src/App.jsx
import { useState, useEffect } from "react";
import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

import Header from './components/Header';
import Heading from './components/Heading';
import Trust from './components/Trust';
import OurPlace from './components/ourPlace';
import TravelBlog from './components/Blog/TravelBlog';
import BlogDetail from './components/Blog/BlogDetail';
import AdminPanel from './components/admin/AdminPanel';
import Login from './components/Auth/Login';
import SignUp from './components/Auth/SignUp';
import Services from './components/Services';
import Contactus from './components/Contactus';
import Footer from "./components/Footer";

function App() {
  // User authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

  // Backend data states
  const [places, setPlaces] = useState([]);
  const [blogs, setBlogs] = useState([]);

  // Backend base URL (update if using deployed backend)
  const API_BASE = "http://localhost:5000/api";

  // Fetch blogs and places from backend on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const blogsRes = await axios.get(`${API_BASE}/blogs`);
        setBlogs(blogsRes.data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }

      try {
        const placesRes = await axios.get(`${API_BASE}/places`);
        setPlaces(placesRes.data);
      } catch (err) {
        console.error("Error fetching places:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Header />
              <Heading />
              <Trust />
              <OurPlace places={places} />
              <TravelBlog blogs={blogs} />
              <Services />
              <Contactus />
              <Footer />
            </>
          }
        />

        {/* Blog Details */}
        <Route
          path="/blog/:id"
          element={<BlogDetail blogs={blogs} />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/admin" /> : <Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route
          path="/signup"
          element={isLoggedIn ? <Navigate to="/admin" /> : <SignUp setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* Admin Panel (protected route) */}
        <Route
          path="/admin/*"
          element={
            isLoggedIn ? (
              <AdminPanel
                setIsLoggedIn={setIsLoggedIn}
                places={places}
                setPlaces={setPlaces}
                blogs={blogs}
                setBlogs={setBlogs}
                API_BASE={API_BASE} // pass API base for admin CRUD
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* 404 Not Found */}
        <Route
          path="*"
          element={
            <div style={{ textAlign: "center", marginTop: "50px" }}>
              <h2>Page Not Found</h2>
              <p>The page you are looking for does not exist.</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
