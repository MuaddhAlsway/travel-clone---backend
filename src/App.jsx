// src/App.jsx
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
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
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

  // Backend state
  const [places, setPlaces] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const API_BASE = "http://localhost:5000/api"; // your backend URL

  // Fetch blogs and places from backend
  useEffect(() => {
    // Fetch blogs
    axios.get(`${API_BASE}/blogs`)
      .then(res => setBlogs(res.data))
      .catch(err => console.error("Error fetching blogs:", err));

    // Fetch places
    axios.get(`${API_BASE}/places`)
      .then(res => setPlaces(res.data))
      .catch(err => console.error("Error fetching places:", err));
  }, []);

  return (
    <Router>
      <Routes>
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

        <Route path="/blog/:id" element={<BlogDetail blogs={blogs} />} />

        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/admin" /> : <Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route
          path="/signup"
          element={isLoggedIn ? <Navigate to="/admin" /> : <SignUp setIsLoggedIn={setIsLoggedIn} />}
        />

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

        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
