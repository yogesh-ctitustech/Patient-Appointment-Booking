import React, { useEffect, useState } from "react";
import PageTitle from "../../components/PageTitle/PageTitle";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { scheduleAppoinmentStart } from "../../store/actions/AppintmentAction";

const BookAppointment = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const { isSignedIn,user } = useSelector((state) => state.auth);
   
  const navigate = useNavigate();
  const { search } = useLocation();
  const redirectInUrl = new URLSearchParams(search).get("redirect");
  const redirect = redirectInUrl ? redirectInUrl : "/";
 

  const dispatch = useDispatch();

  const validationSchema = yup.object().shape({
    firstName: yup.string().required("First name is required"),
    lastName: yup.string().required("Last name is required"),   
    appoimentDate: yup.string().required("Appoiment date is required"),
    startTime: yup.string().required("Start time is required"),
    endTime: yup.string().required("End time is required"),    
    healthcareProfessional: yup.string().required("Healthcare Professional is required"),  
    reasonForVisit : yup.string().required("Reason for visit is required"),     
  });
  const formOptions = {
    resolver: yupResolver(validationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      healthcareProfessional:"",
      appoimentDate: "",
      startTime: "",
      endTime: "",
      reasonForVisit:"",
    },
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm(formOptions);

  // Submit form
  const onSubmitForm = async (data) => {
     console.log("auth data",data);
    dispatch(scheduleAppoinmentStart(data));
  };

  useEffect(() => {
    // Check Patient login
    if (isSignedIn) {
      navigate(redirect);
    }
  }, [navigate, redirect, isSignedIn]);

   console.log("auth state", user);
  return (
    <>
      <PageTitle title="Schedule Appointment" />
      <div>
        <div className="mx-4 mb-4 mt-10 pb-24">
          <form onSubmit={handleSubmit(onSubmitForm)} className="max-w-4xl max-md:max-w-xl mx-auto bg-white sm:p-8 py-4 ">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="firstName"
                  type="text"
                  className="bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all"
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
                  className="bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all"
                  placeholder="Enter last name"
                  {...register("lastName")}
                />
                <p className="text-red-600">{errors.lastName?.message}</p>
              </div>
              <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  Healthcare Professional<span className="text-red-500">*</span>
                </label>

                <select
                  name="healthcareProfessional"
                  className={`bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all 
                }`}                   
                  value={selectedValue}
                  onChange={(e) => setSelectedValue(e.target.value)}
                  {...register("healthcareProfessional")}
                >
                  <option  defaultValue="">Select Healthcare Professional</option>
                  <option value="guj">John Doe</option>
                  <option value="mh">Jack Houngthen</option>
                </select>

                <p className="text-red-600">{errors.healthcareProfessional?.message}</p>
              </div>
              <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  Appoiment Date <span className="text-red-500">*</span>
                </label>
                <input
                  name="appoimentDate"
                  type="date"
                  className="bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all"
                  {...register("appoimentDate")}
                />
                <p className="text-red-600">{errors.appoimentDate?.message}</p>
              </div>
              <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  Time Slot <span className="text-red-500">*</span>
                </label>

                <div className="mx-auto grid grid-cols-2 gap-4">
                  <div>
                    <div className="relative">
                      <input
                        name="startTime"
                        type="time"
                        className="bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all"
                        {...register("startTime")}
                      />
                      <p className="text-red-600">{errors.startTime?.message}</p>
                    </div>
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        name="endTime"
                        type="time"
                        className="bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all"
                        {...register("endTime")}
                      />
                      <p className="text-red-600">{errors.endTime?.message}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <label className="text-slate-900 text-sm font-medium mb-2 block">
                  Reason for Visit <span className="text-red-500">*</span>
                </label>
                <input
                  name="reasonForVisit"
                  type="text"
                  className="bg-slate-100 focus:bg-transparent w-full text-sm text-slate-900 px-4 py-2.5 rounded-sm border border-gray-200 focus:border-blue-600 outline-0 transition-all"
                  placeholder="Enter reason for visit"
                />
                <p className="text-red-600">{errors.reasonForVisit?.message}</p>
              </div>
            </div>
            <div className="mt-8">
              <button
                type="submit"
                className="w-full py-2.5 px-5 text-sm font-medium tracking-wider rounded-sm cursor-pointer text-white bg-blue-600 hover:bg-blue-700 focus:outline-0"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default BookAppointment;
