
import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUserThunk } from "../../store/slice/user/user.thunk";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await dispatch(loginUserThunk(loginData)).unwrap();

      navigate("/");
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : "Login failed. Check your username and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md flex flex-col gap-4 bg-base-300 rounded-[30px] p-8 shadow-xl"
      >
        <h1 className="text-3xl font-bold text-center mb-4">
          Login to YapHub
        </h1>

        <label className="input input-bordered flex items-center gap-3 w-full">
          <FaUser className="text-xl" />
          <input
            type="text"
            required
            placeholder="Username"
            name="username"
            value={loginData.username}
            onChange={handleInputChange}
            minLength={3}
            maxLength={30}
            className="grow"
          />
        </label>

        <label className="input input-bordered flex items-center gap-3 w-full">
          <RiLockPasswordFill className="text-xl" />
          <input
            type="password"
            required
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleInputChange}
            minLength={8}
            className="grow"
          />
        </label>

        {error && (
          <p className="text-error text-sm text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-400 underline">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
