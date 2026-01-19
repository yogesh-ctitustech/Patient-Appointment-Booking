import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {  Link,  useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { signInStart } from "../../../store/actions/AuthAction";

export const SignIn = (props) => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const redirectInUrl = new URLSearchParams(search).get("redirect");
  const redirect = redirectInUrl ? redirectInUrl : "/";
  const dispatch = useDispatch();
  const {
    isSignedIn ,
  } = useSelector((state) => state.auth);

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .required("Email is required")
      .email("Please enter a valid email address"),
    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
    remember: yup.boolean().default(false),
  });
  const formOptions = {
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm(formOptions);

  // Submit form
  const onSubmitForm = async (data) => {
    dispatch(signInStart(data));
    
  };

  useEffect(() => {
     // Check Patient login
    if (isSignedIn) {
      navigate(redirect);
    }
  }, [navigate,redirect,isSignedIn]);

 // console.log("auth state", isSignedIn);
  return (
    <>
      <div>
        <div className="grid lg:grid-cols-5 md:grid-cols-2 items-center gap-y-4 h-full">
          <div className="max-md:order-1 lg:col-span-3 md:h-screen w-full bg-[#001740] md:rounded-tr-xl md:rounded-br-xl lg:p-12 p-8">
            <img
              src="https://readymadeui.com/signin-image.webp"
              className="lg:w-2/3 w-full h-full object-contain block mx-auto"
              alt="login-image"
            />
          </div>

          <div className="lg:col-span-2 w-full p-8 max-w-lg max-md:max-w-lg mx-auto">
            <form onSubmit={handleSubmit(onSubmitForm)}>
              <div className="mb-8">
                <h1 className="text-slate-900 text-3xl font-bold">
                  Welcome to
                </h1>
                <h1 className="text-slate-900 text-3xl">
                  Patient Appoiment Booking
                </h1>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-slate-900 text-[15px] font-medium mb-2 block">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      name="email"
                      type="text"
                      className={`w-full text-sm text-slate-900 bg-slate-100 focus:bg-transparent pl-4 pr-10 py-3.5 rounded-md border border-gray-200 focus:border-blue-600 outline-none ${
                        errors.email ? "border-red-500" : "border-gray-200"
                      }`}
                      placeholder="Enter email"
                      {...register("email")}
                      autoComplete={`email`}
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#bbb"
                      stroke="#bbb"
                      className="w-[18px] h-[18px] absolute right-4"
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
                  <label className="text-slate-900 text-[15px] font-medium mb-2 block">
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      name="password"
                      type="password"
                      className={`w-full text-sm text-slate-900 bg-slate-100 focus:bg-transparent pl-4 pr-10 py-3.5 rounded-md border border-gray-200 focus:border-blue-600 outline-none ${
                        errors.password ? "border-red-500" : "border-gray-200"
                      }`}
                      placeholder="Enter password"
                      {...register("password")}
                      autoComplete={`current-password`}
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#bbb"
                      stroke="#bbb"
                      className="w-[18px] h-[18px] absolute right-4 cursor-pointer"
                      viewBox="0 0 128 128"
                    >
                      <path
                        d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 0 1 0-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 0 1 0 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z"
                        data-original="#000000"
                      ></path>
                    </svg>
                  </div>
                  <p className="text-red-600">{errors.password?.message}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center">
                    <input
                      id="remember"
                      name="remember"
                      type="checkbox"
                      className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-slate-300 rounded-md"
                      {...register("remember")}
                    />
                    <label
                      htmlFor="remember"
                      className="ml-3 block text-[15px] text-slate-900"
                    >
                      Remember me
                    </label>
                  </div>
                  <div>
                    <Link
                      to="/forgot-password"
                      className="text-blue-600 font-medium text-sm hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer"
                >
                  Sign in
                </button>
              </div>
            </form>
            <p className="text-[15px] mt-6 text-slate-600">
              Don't have an account{" "}
              <Link
                to={`/signup?redirect=${redirect}`}
                className="text-blue-600 font-medium hover:underline ml-1 whitespace-nowrap"
              >
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
