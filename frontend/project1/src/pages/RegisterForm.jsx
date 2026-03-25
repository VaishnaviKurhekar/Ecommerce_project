import { useFormik } from 'formik';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterForm.css';
import { userValidationRules } from '../validation/UserValidationSchema';

const RegisterForm = () => {
  const eyeIcon = '/myimages/eye.png';
  const hideIcon = '/myimages/hide_eye.png';

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { username: "", password: "", confirmPassword: "" },
    validationSchema: userValidationRules,
    onSubmit: async (values) => {
      await confirmation(values);
    },
  });

  async function confirmation(values) {
    const payload = { username: values.username, password: values.password };
    try {
      const response = await fetch("http://localhost:8087/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        alert("User Registration successful!");
        navigate("/login");
      } else {
        alert("Failed to Register User");
      }
    } catch (error) {
      console.error("Error submitting the form", error);
    }
  }

  return (
    <form onSubmit={formik.handleSubmit}>
       <h2 className="form-heading">Create an Account</h2>


      <div>
        <label htmlFor="username">Enter Username</label>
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
        <label htmlFor="password">Enter Password</label>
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

      {/* Confirm password field with inline eye icon */}
      <div className="password-field">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type={showConfirm ? "text" : "password"}
          name="confirmPassword"
          id="confirmPassword"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
          <p className="text-danger">{formik.errors.confirmPassword}</p>
        )}
        <span
          className="toggle-icon"
          onClick={() => setShowConfirm(!showConfirm)}
        >
          <img
            src={showConfirm ? eyeIcon : hideIcon}
            alt="Toggle confirm password visibility"
          />
        </span>
      </div>

      <div>
        <input type="submit" value="REGISTER" />
      </div>
    </form>
  );
};

export default RegisterForm;