import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { resetPasswordStart } from "../../../store/actions/AuthAction";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";

const ResetPassword = () => {
  const { isSignedIn } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { search } = useLocation();
  const redirectInUrl = new URLSearchParams(search).get("redirect");
  const redirect = redirectInUrl ? redirectInUrl : "/";
  const dispatch = useDispatch();

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .required("Email is required")
      .email("Please enter a valid email address"),
     newPassword: yup
          .string()
          .required("Password is required")     
          .min(8, "Password must be at least 8 characters")
          .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
          .matches(/[a-z]/, "Password must contain at least one lowercase letter")
          .matches(/[0-9]/, "Password must contain at least one number")
          .matches(/[@$!%*?&#^()<>{}\[\]_+=|~/.,-]/,"Password must contain at least one special character"),
    confirmPassword: yup.string()
            .required('Confirm Password is required')
            .oneOf([yup.ref('password')], 'Passwords must match'),   
  });
  const formOptions = {
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      newPassword: "",
      confirmPassword: "",
    },
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm(formOptions);

  // Submit form
  const onSubmitForm = async (data) => {
    dispatch(resetPasswordStart(data));
  };

  useEffect(() => {
    // Check Patient login
    if (isSignedIn) {
      navigate(redirect);
    }
  }, [navigate, redirect, isSignedIn]);

  return (
    <div className="bg-[#001740] md:h-screen">
      <div className="grid md:grid-cols-2 items-center gap-8 h-full">
        <div className="max-md:order-1 p-4">
          <img
            src="https://readymadeui.com/signin-image.webp"
            className="lg:max-w-[85%] w-full h-full aspect-square object-contain block mx-auto"
            alt="login-image"
          />
        </div>

        <div className="flex items-center lg:p-12 p-8 bg-white h-full lg:w-11/12 lg:ml-auto">
          <form  onSubmit={handleSubmit(onSubmitForm)} className="md:col-span-2 w-full py-6 px-6 sm:px-14 max-w-lg mx-auto">
            <div className="mb-8">
              <h1 className="text-slate-900 text-2xl font-bold">
                Reset Password
              </h1>
            </div>

            <div className="space-y-6">
             
              <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  Email Id  <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    name="email"
                    type="email"
                    className={`text-slate-900 bg-white border border-slate-300 w-full text-sm pl-4 pr-8 py-2.5 rounded-md outline-blue-500 ${
                      errors.email ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="John@gmail.com"
                    {...register("email")}
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#bbb"
                    stroke="#bbb"
                    className="w-4 h-4 absolute right-4"
                    viewBox="0 0 682.667 682.667"
                  >
                    <defs>
                      <clipPath id="a" clipPathUnits="userSpaceOnUse">
                        <path
                          d="M0 512h512V0H0Z"
                          data-original="#000000"
                        ></path>
                      </clipPath>
                    </defs>
                    <g
                      clipPath="url(#a)"
                      transform="matrix(1.33 0 0 -1.33 0 682.667)"
                    >
                      <path
                        fill="none"
                        strokeMiterlimit="10"
                        strokeWidth="40"
                        d="M452 444H60c-22.091 0-40-17.909-40-40v-39.446l212.127-157.782c14.17-10.54 33.576-10.54 47.746 0L492 364.554V404c0 22.091-17.909 40-40 40Z"
                        data-original="#000000"
                      ></path>
                      <path
                        d="M472 274.9V107.999c0-11.027-8.972-20-20-20H60c-11.028 0-20 8.973-20 20V274.9L0 304.652V107.999c0-33.084 26.916-60 60-60h392c33.084 0 60 26.916 60 60v196.653Z"
                        data-original="#000000"
                      ></path>
                    </g>
                  </svg>
                </div>
                <p className="text-red-600">{errors.email?.message}</p>
              </div>
              <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  New Password <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    name="newPassword"
                    type="password"                    
                    className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                    errors.newPassword
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                    placeholder="Enter new password"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#bbb"
                    stroke="#bbb"
                    className="w-4 h-4 absolute right-4 cursor-pointer"
                    viewBox="0 0 128 128"
                  >
                    <path
                      d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 0 1 0-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 0 1 0 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z"
                      data-original="#000000"
                    ></path>
                  </svg>
                </div>
                <p className="text-red-600">{errors.newPassword?.message}</p>
              </div>
               <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    name="confirmPassword"
                    type="password"                    
                    className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                    errors.confirmPassword
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                    placeholder="Enter confirm password"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#bbb"
                    stroke="#bbb"
                    className="w-4 h-4 absolute right-4 cursor-pointer"
                    viewBox="0 0 128 128"
                  >
                    <path
                      d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 0 1 0-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 0 1 0 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z"
                      data-original="#000000"
                    ></path>
                  </svg>
                </div>
              </div>
            
            </div>

            <div className="mt-8">
              <button
                type="submit"
                className="w-full py-2.5 px-4 tracking-wider text-sm rounded-md text-white bg-slate-800 hover:bg-slate-900 focus:outline-none cursor-pointer"
              >
                Reset
              </button>
            </div>
            <p className="text-[15px] mt-6 text-slate-600">
              Already have an account?{" "}
              <Link
                to="/signin"
                className="text-blue-600 font-medium hover:underline ml-1"
              >
                Sign In here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
