import React from "react";
import { Outlet } from "react-router-dom";

function ProfessionalLayout() {
  return (
    <div>
      {/* You can add a professional-specific navbar or sidebar here */}
      <Outlet />
    </div>
  );
}

export default ProfessionalLayout;
