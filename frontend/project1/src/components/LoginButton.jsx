import React from "react";
import './LoginButton.css'

function LoginButton() {
  const handleLogin = () => {
    alert("Login Successful");
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

export default LoginButton;
