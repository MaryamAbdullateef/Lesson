import axios from "axios";
import { EyeClosed } from "lucide-react";
import React, { useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useUser } from "../component/UserContext";

const Auth = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useUser();

  // https://fakestoreapi.com/auth/login

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password,
      });
      console.log(res);

      if (res.status === 200) {
        navigate("/");
        setErrorMessage(false);
        console.log(res.data.firstName);
        setUser(res.data.firstName);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-100">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Welcome Back
        </h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-600">username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border border-gray-300 rounded-lg h-11 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              type="text"
              placeholder="Enter your username"
            />
          </div>

          <div className="flex flex-col gap-1 relative">
            <label className="text-sm text-gray-600">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg h-11 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />

            <p
              className="absolute top-[60%] right-6 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <BsEyeSlash /> : <BsEye />}
            </p>
          </div>

          {error && (
            <p className="text-red-500 text-sm italic">
              Please fill out the form
            </p>
          )}

          <button
            disabled={loading}
            className="bg-green-700 text-white py-2 rounded-md "
          >
            {loading ? "Loading..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{" "}
          <span className="text-indigo-600 cursor-pointer">Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Auth;
