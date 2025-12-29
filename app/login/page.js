"use client";

import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { loginSuccess } from "../../redux/authSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    if (token) {
      router.replace("/");
    }

    if (savedEmail) setEmail(savedEmail);
  }, [router]);

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser && email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("token", "TOKEN");
      dispatch(loginSuccess());
      router.push("/");
    } else {
      alert("Invalid email or password");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("email", email);
    alert("Signup successful! Please login.");
    setIsSignup(false);
    setPassword("");
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 sm:px-6">


      <div className="max-w-lg w-full bg-white p-10 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h2>

        <form
          onSubmit={isSignup ? handleSignup : handleLogin}
          className="space-y-6"
        >
          <div>
            <label className="text-black">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address..."
              required
              className="w-full px-5 py-3 text-lg text-black border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-black">
              Password <span className="text-red-600">*</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password..."
              required
              className="w-full px-5 py-3 text-lg text-black border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 text-lg rounded-xl hover:bg-blue-700 transition font-semibold"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          {isSignup ? "Already have an account?" : "Don’t have an account?"}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="ml-2 text-blue-600 font-semibold hover:underline"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;



