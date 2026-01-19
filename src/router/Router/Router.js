import React from "react";
import { Navigate, useRoutes } from "react-router-dom";
import Layout from "../../components/Layout/Layout";
import Home from "../../pages/Home/Home";
import Page404 from "../../pages/Page404/Page404";
 
import AuthLayout from "../../components/AuthLayout/AuthLayout";
import SignIn from "../../pages/auth/SignIn/SignIn";
import SignUp from "../../pages/auth/SignUp/SignUp";
import ForgotPassword from "../../pages/auth/ForgotPassword/ForgotPassword";
import ResetPassword from "../../pages/auth/ResetPassword/ResetPassword";
import ContactUs from "../../pages/ContactUs/ContactUs";
import Faq from "../../pages/Faq/Faq";
import UpdateProfile from "../../pages/auth/UpdateProfile/UpdateProfile";
import BookAppointment from "../../pages/BookAppointment/BookAppointment";
import ListAppointment from "../../pages/ListAppointment/ListAppointment";

const Router = (props) => {
  return useRoutes([
    
   
    // ---------- Main app layout group ----------
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        }, 
        {
          path: "/home",
          element: <Home />,
        },
        {
          path: "/contact-us",
          element: <ContactUs />,
        },
        {
          path: "/faq",
          element: <Faq />,
        },
        { 
          path: "/appointments",
          element: <ListAppointment /> 
        }, 
        { 
          path: "/book-appointment",
          element: <BookAppointment /> 
        }, 
        { 
          path: "/profile",
          element: <UpdateProfile /> 
        }        
      ],
    },
     // ---------- Auth layout group ----------
    {
      path: "/",
      element: <AuthLayout />,  
      children: [
        { path: "/signin", element: <SignIn /> }, 
        { 
          path: "/signup",
          element: <SignUp /> 
        },        
        { path: "/forgot-password", element: <ForgotPassword /> },   
        { path: "/reset-password", element: <ResetPassword /> },
        { path: "/404", element: <Page404 /> },
        { path: "*", element: <Navigate to="/404" /> },
      ],
     
    },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
