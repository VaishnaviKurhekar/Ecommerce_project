import React from "react";
import './LogoutButton.css'

function LogoutButton() {
  const handleLogout = () => {
    alert("Logout Successful");
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}

export default LogoutButton;
