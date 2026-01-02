import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate()
  const Handlesubmit = async (e) => {

    e.preventDefault();
    console.log(username,password)
    const data = await axios({
      url: "http://localhost:3000/api/v1/user/login",
      withCredentials: true,
      method: "POST",
      data: {
        username,
        password,
      },
    });
    console.log(data.data)
    navigate("/dashboard")
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6">Sign In</h1>

        {/* User ID */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">User ID</label>
          <input
            onChange={(e) => {
              setusername(e.target.value);
            }}
            type="text"
            placeholder="Email or Username"
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            onChange={(e) => {
              setpassword(e.target.value);
            }}
            type="password"
            placeholder="Enter password"
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Buttons */}

        <button
          onClick={Handlesubmit}
          type="button"
          className="w-full border  border-blue-600 text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Signin;
