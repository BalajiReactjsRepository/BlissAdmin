import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import logo from "../Assets/logo.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { onErrorHandler } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";
import { useStore } from "../store/ContextUi";
import "./customStyles.css";

const Login = () => {
  const { setAdminName } = useStore();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (body) => {
    apiCaller({
      apiCall: () => api.post(ENDPOINTS.LOGIN, body),
      onSuccess: (data) => {
        console.log(data);
        const token = data?.token;
        const name = data?.user?.name;

        if (!token) {
          onErrorHandler("Invalid login response", navigate);
          return;
        }

        const COOKIE_KEY =
          process.env.REACT_APP_BLISS_TOKEN_KEY || "auth_token";

        Cookies.set(COOKIE_KEY, token, {
          expires: 1,
          // secure: true,
          // sameSite: "Strict",
        });

        if (name) {
          setAdminName(name);
        }

        navigate("/dashboard");
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },
      setLoading,
    });
  };

  return (
    <div className='login-container d-flex flex-md-row flex-column vh-100'>
      <div className='left-section'>
        <div className='overlay'>
          <h1>Indian Book of Records</h1>
          <p>
            Enabling comprehensive nationwide coverage across <br />
            <strong>54+</strong> Doctors, <strong>12</strong> Regions, and{" "}
            <strong>12</strong> headquarters.
          </p>
        </div>
      </div>

      <div className='right-section d-flex flex-column align-items-center justify-content-center'>
        <form className='login-card' onSubmit={handleSubmit(onSubmit)}>
          <img src={logo} alt='logo' className='logo' />

          <h2 className='heading'>Admin Portal Login</h2>
          <p>Please login into your account to continue</p>

          <div className='form-group'>
            <label>Employee ID</label>
            <input
              type='text'
              placeholder='Enter Your Employee ID'
              {...register("empId", {
                required: "Employee ID is required",
              })}
              maxLength={20}
            />
            {errors.empId && (
              <small className='text-danger mt-1'>{errors.empId.message}</small>
            )}
          </div>

          {/* Password */}
          <div className='form-group'>
            <label>Password</label>

            <div className='input-container'>
              <input
                type={showPassword ? "text" : "password"}
                placeholder='Enter Your Password'
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 4,
                    message: "Minimum 4 characters required",
                  },
                })}
                maxLength={20}
              />

              <button
                type='button'
                className='toggle-btn border-0 bg-transparent'
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {errors.password && (
              <small className='text-danger mt-1'>
                {errors.password.message}
              </small>
            )}
          </div>

          {/* Submit */}
          <button
            type='submit'
            className='login-btn mt-2'
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <footer>
          © {new Date().getFullYear()} All Rights Reserved by{" "}
          <a
            href='https://www.heterohealthcare.com'
            target='_blank'
            rel='noopener noreferrer'
          >
            Hetero Healthcare Limited
          </a>
        </footer>
      </div>
    </div>
  );
};

export default Login;
