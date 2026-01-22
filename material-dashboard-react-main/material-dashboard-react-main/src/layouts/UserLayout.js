import React from "react";
import { Outlet } from "react-router-dom";

function UserLayout() {
  return (
    <div>
      {/* You can add a user-specific navbar or sidebar here */}
      <Outlet />
    </div>
  );
}

export default UserLayout;
