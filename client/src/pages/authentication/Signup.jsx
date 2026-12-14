
import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";
import api from "../../utils/axios";

const Signup = () => {
  const navigate = useNavigate();

  const [signupData, setSignupData] = useState({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (signupData.password !== signupData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/user/register", {
        fullName: signupData.fullName,
        username: signupData.username,
        password: signupData.password,
        gender: signupData.gender,
      });

      console.log("Signup successful:", response.data);
      alert("Account created successfully!");
      navigate("/");

    } catch (error) {
      console.error("Signup error:", error);

      setError(
        error.response?.data?.message ||
        error.response?.data?.errMessage ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
      <div className="w-full max-w-md flex flex-col gap-4 bg-base-300 rounded-[30px] p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-center mb-4">
          Welcome to YapHub
        </h1>

        <form onSubmit={handleSignup} className="flex flex-col gap-4">

          <label className="input input-bordered flex items-center gap-3 w-full">
            <FaUser className="text-xl" />
            <input
              type="text"
              name="fullName"
              value={signupData.fullName}
              onChange={handleInputChange}
              required
              placeholder="Full Name"
              className="grow"
            />
          </label>

          <label className="input input-bordered flex items-center gap-3 w-full">
            <FaUser className="text-xl" />
            <input
              type="text"
              name="username"
              value={signupData.username}
              onChange={handleInputChange}
              required
              placeholder="Username"
              pattern="[A-Za-z][A-Za-z0-9-]*"
              minLength={3}
              maxLength={30}
              className="grow"
            />
          </label>

          <label className="input input-bordered flex items-center gap-3 w-full">
            <RiLockPasswordFill className="text-xl" />
            <input
              type="password"
              name="password"
              value={signupData.password}
              onChange={handleInputChange}
              required
              placeholder="Password"
              minLength={8}
              pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
              title="Must contain a number, lowercase and uppercase letter"
              className="grow"
            />
          </label>

          <label className="input input-bordered flex items-center gap-3 w-full">
            <RiLockPasswordFill className="text-xl" />
            <input
              type="password"
              name="confirmPassword"
              value={signupData.confirmPassword}
              onChange={handleInputChange}
              required
              placeholder="Confirm Password"
              className="grow"
            />
          </label>

          <select
            name="gender"
            value={signupData.gender}
            onChange={handleInputChange}
            required
            className="select select-bordered w-full"
          >
            <option value="" disabled>Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          {error && (
            <p className="text-error text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
