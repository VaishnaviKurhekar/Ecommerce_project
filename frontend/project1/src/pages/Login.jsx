import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginValidationRules } from "../validation/LoginValidationSchema";
import "./RegisterForm.css"; // reuse same styling

const LoginForm = () => {
  const eyeIcon = "/myimages/eye.png";
  const hideIcon = "/myimages/hide_eye.png";

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { errors, values, touched, handleBlur, handleSubmit, handleChange } =
    useFormik({
      initialValues: { username: "", password: "" },
      validationSchema: loginValidationRules,
      onSubmit: async (values) => {
        try {
          const response = await fetch("http://localhost:8087/user/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          });

          if (response.ok) {
            const data = await response.json();
            localStorage.setItem("token", data.token); // store JWT
            alert("Login successful!");
            navigate("/shop"); // redirect after login
          } else {
            const errorData = await response.json();
            alert(`Login failed: ${errorData.message || "Unknown error"}`);
          }
        } catch (error) {
          console.error("Error logging in", error);
          alert("Server not reachable. Please try again later.");
        }
      },
    });

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="form-heading"> Welcome Back – Please Log In
</h2>

      <div>
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          id="username"
          value={values.username}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.username && errors.username && (
          <p className="text-danger">{errors.username}</p>
        )}
      </div>

      {/* Password field with inline eye icon */}
      <div className="password-field">
        <label htmlFor="password">Password</label>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          id="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.password && errors.password && (
          <p className="text-danger">{errors.password}</p>
        )}
        <span
          className="toggle-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          <img
            src={showPassword ? eyeIcon : hideIcon}
            alt="Toggle password visibility"
          />
        </span>
      </div>

      <div>
        <input type="submit" value="LOGIN" />
      </div>
    </form>
  );
};

export default LoginForm;