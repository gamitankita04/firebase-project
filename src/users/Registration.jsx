import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { db } from "../../Firebase";
import { collection, addDoc } from "firebase/firestore";

function Registration() {
  const [user, setUser] = useState({ name: "", email: "", pwd: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  };

  // email check regex
  const isValidEmail = (email) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  };

  const handleClick = async () => {
    // validation
    if (!user.name || !user.email || !user.pwd) {
      return setError(" All fields are required");
    }

    if (!isValidEmail(user.email)) {
      return setError(" Enter a valid email");
    }

    if (user.pwd.length < 6) {
      return setError(" Password must be at least 6 characters");
    }

    setError(""); // clear error

    // save to firebase
    try {
      let docRef = await addDoc(collection(db, "users"), user);
      alert("User Registered: " + docRef.id);
      navigate("/login");
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Create Account
        </h2>

        {error && (
          <p className="bg-red-100 text-red-700 px-4 py-2 rounded mb-3 text-sm">
            {error}
          </p>
        )}

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>

          <div>
            <label className="block text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Enter your name"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Enter your email"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="pwd"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Enter password"
              onChange={handleChange}
            />
          </div>

          <button
            type="button"
            onClick={handleClick}
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            Register
          </button>
        </form>

        <p className="text-gray-600 text-center mt-4">
          Already have an account?{" "}
          <NavLink to="/login" className="text-blue-600 hover:underline">
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Registration;
