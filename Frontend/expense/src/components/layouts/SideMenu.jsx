import React, { useContext } from 'react';
import { SIDE_MENU_DATA } from '../../utils/data';
import { UserContext } from "../../context/userContext.jsx";
import { useNavigate } from "react-router-dom";
 // 👤 Default icon if no image
import CharAvatar from '../Cards/CharAvatar.jsx';
 
const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === "logout") {
      handleLogOut();
      return;
    }
    navigate(route);
  };

  const handleLogOut = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
  };

  return (
    <div className='w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200/50 stick top-[61px] z-20'>
      <div className='flex flex-col items-center gap-3 mt-3 mb-7'>
        {user?.profileImageUrl ? (
          <img
            src={user.profileImageUrl || ""}
            alt='Profile'
            className='w-20 h-20 bg-slate-400 rounded-full'
          />
        ) : (
          <CharAvatar 
  fullName={user?.fullName}
  width="w-20"
  height="h-20"
  style="text-xl"
/>

        )}

        <h5 className='text-gray-950 font-medium leading-6'>
          {user?.fullName || "Unnamed User"}
        </h5>
        {user?.role && (
          <p className='text-sm text-gray-500 capitalize'>{user.role}</p>
        )}
      </div>

      {SIDE_MENU_DATA.map((item, index) => (
        <button
          key={`menu_${index}`}
          className={`w-full flex items-center gap-4 text-[15px] transition-all duration-200 ${
            activeMenu === item.label
              ? "text-white bg-blue-600"
              : "text-gray-700 hover:bg-gray-200"
          } py-3 px-4 rounded-lg mb-2`}
          onClick={() => handleClick(item.path)}
        >
          <item.icon className='text-xl' />
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default SideMenu;
