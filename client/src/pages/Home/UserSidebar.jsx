
import React from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import User from "../../components/User";
import api from "../../utils/axios";
import { logoutUser } from "../../store/slice/user/user.slice";

const defaultAvatars = [
  "https://img.daisyui.com/images/profile/demo/batperson@192.webp",
  "https://img.daisyui.com/images/profile/demo/spiderperson@192.webp",
  "https://img.daisyui.com/images/profile/demo/averagebulk@192.webp",
  "https://img.daisyui.com/images/profile/demo/wonderperson@192.webp",
];

const UserSidebar = ({
  users = [],
  currentUser,
  selectedUser,
  onSelectUser,
  onlineUsers = [],
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const username = currentUser?.username || "My account";

  const avatarIndex = Array.from(username).reduce(
    (sum, char) => sum + char.charCodeAt(0),
    0
  ) % defaultAvatars.length;

  const myAvatar = defaultAvatars[avatarIndex];

  const handleLogout = async () => {
    try {
      await api.post("/user/logout");
      dispatch(logoutUser());
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Unable to logout. Please try again.");
    }
  };

  return (
    <div className="max-w-[20rem] w-full h-screen flex flex-col border-r border-white/10">

      {/* Logo */}
      <div className="mt-3 mx-3 px-2 py-3 border-b border-white/10">
        <img
          src="/yap-logo.png"
          alt="YapHub Logo"
          className="w-full h-10 object-contain"
        />
      </div>

      {/* Search */}
      <div className="p-3 border-b border-white/10">
        <label className="input w-full">
          <FaSearch />
          <input type="search" placeholder="Search users..." />
        </label>
      </div>

      {/* Users */}
      <div className="flex-1 overflow-y-auto px-3 border-b border-white/10">
        {users.length === 0 ? (
          <p className="text-center text-sm opacity-60 mt-5">
            No other users found.
          </p>
        ) : (
          users.map((person, index) => (
            <User
              key={person._id}
              user={person}
              index={index}
              online={onlineUsers.includes(String(person._id))}
              selected={selectedUser?._id === person._id}
              onClick={() => onSelectUser(person)}
            />
          ))
        )}
      </div>

      {/* My Profile and Logout */}
      <div className="h-[3rem] flex items-center justify-between px-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={myAvatar} alt="My profile" />
            </div>
          </div>

          <span className="text-sm truncate">
            {currentUser?.username || "My account"}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="btn btn-outline btn-primary btn-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default UserSidebar;
