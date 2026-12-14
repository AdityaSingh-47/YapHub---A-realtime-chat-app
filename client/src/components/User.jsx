
import React from "react";

const defaultAvatars = [
  "https://img.daisyui.com/images/profile/demo/batperson@192.webp",
  "https://img.daisyui.com/images/profile/demo/spiderperson@192.webp",
  "https://img.daisyui.com/images/profile/demo/averagebulk@192.webp",
  "https://img.daisyui.com/images/profile/demo/wonderperson@192.webp",
];

const User = ({ user, onClick, selected, index = 0, online = false }) => {
  if (!user) return null;

  const fallbackAvatar = defaultAvatars[index % defaultAvatars.length];

  return (
    <div
      onClick={onClick}
      className={`flex gap-5 items-center cursor-pointer rounded-lg px-2 hover:bg-base-300 ${
        selected ? "bg-base-300" : ""
      }`}
    >
      <div className="avatar relative">
        <div className="w-12 rounded-full my-2">
          <img src={fallbackAvatar} alt={user.username || "User"} />
        </div>

        {online && (
          <span className="absolute bottom-2 right-0 w-3 h-3 bg-green-500 border-2 border-base-100 rounded-full"></span>
        )}
      </div>

      <div className="py-5">
        <h2 className="text-sm line-clamp-1">
          {user.fullName || user.username}
        </h2>

        <p className={`text-xs ${online ? "text-green-500" : "opacity-50"}`}>
          {online ? "Online" : "Offline"}
        </p>
      </div>
    </div>
  );
};

export default User;
