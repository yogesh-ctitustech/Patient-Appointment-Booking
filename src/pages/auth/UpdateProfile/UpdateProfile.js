import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useDispatch, useSelector } from "react-redux";
import { updateProfileStart } from "../../../store/actions/AuthAction";
import PageTitle from "../../../components/PageTitle/PageTitle";

const UpdateProfile = () => {
  const dispatch = useDispatch();
  const state = useSelector((state) => state);

  const validationSchema = yup.object().shape({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),
    gender: yup.string().required("Gender is required"),
    dateOfBirth: yup.string().required("Date of Birth is required"),
    addressLine1: yup.string().notRequired(),
    addressLine2: yup.string().notRequired(),
    country: yup.string().required("Country is required"),
    state: yup.string().notRequired("State is required"),
    zipCode: yup.string().notRequired("Zip Code is required"),
    phoneNumber: yup.string().required("Phone Number is reuired"),
    previousHelthRecord: yup.string().notRequired(),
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
      firstName: "",
      lastName: "",
      gender: "",
      dateOfBirth: "",
      addressLine1: "",
      addressLine2: "",
      country: "",
      state: "",
      city: "",
      zipCode: "",
      phoneNumber: "",
      previousHelthRecord: "",
      email: "",
      password: "",
      confirmPassword: "",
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
    dispatch(updateProfileStart(data));
  };
  console.log("auth state", state);

  return (
    <>
      <PageTitle title="Profile" />
      <div>
             
             <div className="mx-4 mb-4 mt-10 pb-24">
               <form
                 onSubmit={handleSubmit(onSubmitForm)}
                 className="max-w-4xl max-md:max-w-xl mx-auto bg-white sm:p-8 py-4 "
               >
                 <div className="grid md:grid-cols-2 gap-8">
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       First Name <span className="text-red-500">*</span>
                     </label>
     
                     <input
                       name="firstName"
                       type="text"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.firstName ? "border-red-500" : "border-gray-200"
                       }`}
                       placeholder="Enter first name"
                       {...register("firstName")}
                     />
     
                     <p className="text-red-600">{errors.firstName?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Last Name <span className="text-red-500">*</span>
                     </label>
     
                     <input
                       name="lastName"
                       type="text"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.lastName ? "border-red-500" : "border-gray-200"
                       }`}
                       placeholder="Enter last name"
                       {...register("lastName")}
                     />
                     <p className="text-red-600">{errors.lastName?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Gender <span className="text-red-500">*</span>
                     </label>
                     <div className="relative flex items-center">
                       <div className="space-x-6 flex">
                         <div className="flex items-center">
                           <input
                             type="radio"
                             className={`w-5 h-5 ${
                               errors.gender ? "border-red-500" : "border-gray-200"
                             }`}
                             name="gender"
                             value="Male"
                             {...register("gender")}
                           />
                           <label className="text-sm text-black ml-4">Male</label>
                         </div>
                         <div className="flex items-center">
                           <input
                             type="radio"
                             className={`w-5 h-5 ${
                               errors.gender ? "border-red-500" : "border-gray-200"
                             }`}
                             name="gender"
                             value="Female"
                             {...register("gender")}
                           />
                           <label className="text-sm text-black ml-4">Female</label>
                         </div>
                       </div>
                     </div>
                     <p className="text-red-600">{errors.gender?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Date Of Birth <span className="text-red-500">*</span>
                     </label>
     
                     <input
                       name="dateOfBirth"
                       type="date"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.dateOfBirth ? "border-red-500" : "border-gray-200"
                       }`}
                       {...register("dateOfBirth")}
                     />
     
                     <p className="text-red-600">{errors.dateOfBirth?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Address Line 1
                     </label>
     
                     <textarea
                       name="addressLine1"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.addressLine1 ? "border-red-500" : "border-gray-200"
                       }`}
                       {...register("addressLine1")}
                     ></textarea>
     
                     <p className="text-red-600">{errors.addressLine1?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Address Line 2
                     </label>
     
                     <textarea
                       name="addressLine2"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.addressLine2 ? "border-red-500" : "border-gray-200"
                       }`}
                       {...register("addressLine2")}
                     ></textarea>
     
                     <p className="text-red-600">{errors.addressLine2?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Country <span className="text-red-500">*</span>
                     </label>
     
                     <select
                       name="country"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.country ? "border-red-500" : "border-gray-200"
                       }`}
                       {...register("country")}
                     >
                       <option selected>Select country</option>
                       <option value="ind">India</option>
                       <option value="UK">UK</option>
                       <option value="Chaina">Chaina</option>
                     </select>
                     <p className="text-red-600">{errors.country?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       State/Province/Region
                     </label>
     
                     <select
                       name="state"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.country ? "border-red-500" : "border-gray-200"
                       }`}
                       {...register("state")}
                     >
                       <option selected>Select state</option>
                       <option value="guj">Gujarat</option>
                       <option value="mh">Maharastra</option>
                     </select>
     
                     <p className="text-red-600">{errors.state?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       City
                     </label>
     
                     <select
                       name="city"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.country ? "border-red-500" : "border-gray-200"
                       }`}
                       {...register("city")}
                     >
                       <option selected>Select city</option>
                       <option value="st">Surat</option>
                       <option value="mh">Mumbai</option>
                     </select>
                     <p className="text-red-600">{errors.city?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Zip /Postal Code
                     </label>
     
                     <input
                       name="zipCode"
                       type="text"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.zipCode ? "border-red-500" : "border-gray-200"
                       }`}
                       placeholder="Enter Zip /Postal Code"
                       {...register("zipCode")}
                     />
                     <p className="text-red-600">{errors.zipCode?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Phone Number <span className="text-red-500">*</span>
                     </label>
     
                     <input
                       name="phoneNumber"
                       type="number"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.phoneNumber ? "border-red-500" : "border-gray-200"
                       }`}
                       placeholder="Enter phone number"
                       {...register("phoneNumber")}
                     />
     
                     <p className="text-red-600">{errors.phoneNumber?.message}</p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Previous Helth Record
                     </label>
     
                     <input
                       name="previousHelthRecord"
                       type="file"
                       className="w-full text-slate-500 font-medium text-sm bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-2 file:px-4 file:mr-4 file:bg-gray-800 file:hover:bg-gray-700 file:text-white rounded"
                       {...register("previousHelthRecord")}
                     />
     
                     <p className="text-red-600">
                       {errors.previousHelthRecord?.message}
                     </p>
                   </div>
                   <div>
                     <label className="text-slate-900 text-sm font-medium mb-2 block">
                       Email Id <span className="text-red-500">*</span>
                     </label>
     
                     <input
                       name="email"
                       type="email"
                       className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all${
                         errors.email ? "border-red-500" : "border-gray-200"
                       }`}
                       placeholder="Enter email"
                       {...register("email")}
                     />
     
                     <p className="text-red-600">{errors.email?.message}</p>
                   </div>                              
                 </div>
     
                 <div className="mt-8">
                   <button
                     type="submit"
                     className="w-full py-2.5 px-4 tracking-wider text-sm rounded-md text-white bg-slate-800 hover:bg-slate-900 focus:outline-none cursor-pointer"
                   >
                     Save
                   </button>
                 </div>
                  
               </form>
             </div>
           </div>
    </>
  );
};

export default UpdateProfile;
