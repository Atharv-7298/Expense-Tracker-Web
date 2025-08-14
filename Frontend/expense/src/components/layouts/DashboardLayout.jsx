import React, { useContext } from 'react';
import { UserContext } from '../../context/userContext.jsx';
import Navbar from './Navbar.jsx';           // ✅ Import added
import SideMenu from './SideMenu.jsx';       // ✅ Import added

const DashboardLayout = ({ children, activeMenu }) => {
  const { user } = useContext(UserContext);

  return (
    <div>
      <Navbar activeMenu={activeMenu} />
      {user && (
        <div className="flex">
          <div className="max-[1080px]:hidden">
            <SideMenu activeMenu={activeMenu} />
          </div>
          <div className="grow mx-5">{children}</div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
