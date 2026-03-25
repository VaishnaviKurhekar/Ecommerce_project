import { useFormik } from "formik";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginValidationRules } from "../validation/LoginValidationSchema";
import "./RegisterForm.css"; // reuse same styling
import AuthContext from "../contexts/AuthContext";

const LoginForm1 = () => {
  const eyeIcon = "/myimages/eye.png";
  const hideIcon = "/myimages/hide_eye.png";

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { login, loading, error } = useContext(AuthContext);

  const formik = useFormik({
    initialValues: { username: "", password: "" },
    validationSchema: loginValidationRules,
    onSubmit: async (values) => {
      const success = await login(values);
      if (success) {
        alert("Login successful!");
        navigate("/shop"); // redirect after login
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <h2 className="form-heading">Welcome Back – Please Log In</h2>

      <div>
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          id="username"
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.username && formik.errors.username && (
          <p className="text-danger">{formik.errors.username}</p>
        )}
      </div>

      {/* Password field with inline eye icon */}
      <div className="password-field">
        <label htmlFor="password">Password</label>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          id="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p className="text-danger">{formik.errors.password}</p>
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

      {error && <p className="text-danger">{error}</p>}

      <div>
        <input
          type="submit"
          value={loading ? "Logging in..." : "LOGIN"}
          disabled={loading}
        />
      </div>
    </form>
  );
};

export default LoginForm1;