import React from 'react'
import PageTitle from '../../components/PageTitle/PageTitle'
import { Link } from 'react-router-dom'

const ListAppointment = () => {
  return (
    <>
     <PageTitle title="Appointments" />
     
     <div className="overflow-x-auto p-6 ">
      <div className="flex gap-4 flex-wrap justify-between items-center mb-4">
        <div className="flex items-center px-4 py-2 rounded-md bg-white border border-gray-300 overflow-hidden max-w-xs w-full">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904"
            className="fill-gray-600 mr-2 w-4 h-4">
            <path
              d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z">
            </path>
          </svg>
          <input type="email" placeholder="Search apps..." className="w-full outline-none bg-transparent text-slate-600 text-sm" />
        </div>
        <Link to={'/book-appointment'}
          className="text-slate-900 font-medium flex items-center px-4 py-2 rounded-md bg-white hover:bg-gray-50 border border-gray-300 overflow-hidden cursor-pointer">
           
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-2 fill-current inline" x="0px" y="0px" width="100" height="100" viewBox="0 0 50 50">
        <path d="M 25 2 C 12.309295 2 2 12.309295 2 25 C 2 37.690705 12.309295 48 25 48 C 37.690705 48 48 37.690705 48 25 C 48 12.309295 37.690705 2 25 2 z M 25 4 C 36.609824 4 46 13.390176 46 25 C 46 36.609824 36.609824 46 25 46 C 13.390176 46 4 36.609824 4 25 C 4 13.390176 13.390176 4 25 4 z M 24 13 L 24 24 L 13 24 L 13 26 L 24 26 L 24 37 L 26 37 L 26 26 L 37 26 L 37 24 L 26 24 L 26 13 L 24 13 z"></path>
        </svg>
          Schedule Appointment 
        </Link>
      </div>

      <table className="min-w-full  border border-gray-200 ">
        <thead className="bg-white whitespace-nowrap">
          <tr className="border-b border-gray-200">
            <th className="px-4 py-3 text-left text-[13px] font-medium text-slate-600 border-r border-gray-200">
                Patient Name
            </th>
            <th className="px-4 py-3 text-left text-[13px] font-medium text-slate-600 border-r border-gray-200">
                Healthcare Professional
            </th>
            <th className="px-4 py-3 text-left text-[13px] font-medium text-slate-600 border-r border-gray-200">
                Appointment Date
            </th>
            <th className="px-4 py-3 text-left text-[13px] font-medium text-slate-600 border-r border-gray-200">
              Time Slot
            </th>
             <th className="px-4 py-3 text-left text-[13px] font-medium text-slate-600 border-r border-gray-200">
               Reason for Visit
            </th>
            <th className="px-4 py-3 text-left text-[13px] font-medium text-slate-600 border-r border-gray-200">
              Status
            </th>
          </tr>
        </thead>

        <tbody className="whitespace-nowrap divide-y divide-gray-200">
          <tr className="odd:bg-gray-50">
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              John Done
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              DR. Mark Houngthen
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              Jul 1, 2025
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              9:25 AM To 10.00 AM
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              Head Pain
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-600 font-medium border-r border-gray-200">
             <span className="inline-flex items-center border border-gray-200 gap-2 px-2 py-1 rounded-lg">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                Confirmed
              </span>
            </td>
          </tr>
          <tr className="odd:bg-gray-50">
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              John Done
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              DR. Mark Houngthen
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              Jul 1, 2025
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              9:25 AM To 10.00 AM
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              Stomtch Problam
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-600 font-medium border-r border-gray-200">
             <span className="inline-flex items-center border border-gray-200 gap-2 px-2 py-1 rounded-lg">
                <span className="w-2 h-2 bg-yellow-600 rounded-full"></span>
                Pending
              </span>
            </td>
          </tr>
          <tr className="odd:bg-gray-50">
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              John Done
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              DR. Mark Houngthen
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              Jul 1, 2025
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              9:25 AM To 10.00 AM
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-900 font-medium border-r border-gray-200">
              Stomtch Problam
            </td>
            <td className="px-4 py-3 text-[13px] text-slate-600 font-medium border-r border-gray-200">
             <span className="inline-flex items-center border border-gray-200 gap-2 px-2 py-1 rounded-lg">
                <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                Canceled
              </span>
            </td>
          </tr>
      
 
        </tbody>
      </table>

      <div className="md:flex mt-6 m-4">
        <p className="text-sm text-slate-600 flex-1">Showind 1 to 5 of 100 entries</p>
        <div className="flex items-center max-md:mt-4">
          <p className="text-sm text-slate-600">Display</p>
          <select className="text-sm text-slate-900 border border-gray-300 rounded-md h-8 mx-4 px-1 outline-none">
            <option>10</option>
            <option>20</option>
            <option>50</option>
            <option>100</option>
          </select>

          <ul className="flex space-x-3 justify-center">
            <li className="flex items-center justify-center shrink-0 bg-gray-100 w-8 h-8 rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 fill-gray-400" viewBox="0 0 55.753 55.753">
                <path
                  d="M12.745 23.915c.283-.282.59-.52.913-.727L35.266 1.581a5.4 5.4 0 0 1 7.637 7.638L24.294 27.828l18.705 18.706a5.4 5.4 0 0 1-7.636 7.637L13.658 32.464a5.367 5.367 0 0 1-.913-.727 5.367 5.367 0 0 1-1.572-3.911 5.369 5.369 0 0 1 1.572-3.911z"
                  data-original="#000000" />
              </svg>
            </li>
            <li
              className="flex items-center justify-center shrink-0 bg-blue-500  border hover:border-blue-500 border-blue-500 cursor-pointer text-sm font-medium text-white px-[13px] h-8 rounded-md">
              1
            </li>
            <li
              className="flex items-center justify-center shrink-0 border border-gray-300 hover:border-blue-500 cursor-pointer text-sm font-medium text-slate-900 px-[13px] h-8 rounded-md">
              2
            </li>
            <li
              className="flex items-center justify-center shrink-0 border border-gray-300 hover:border-blue-500 cursor-pointer text-sm font-medium text-slate-900 px-[13px] h-8 rounded-md">
              3
            </li>
            <li
              className="flex items-center justify-center shrink-0 border border-gray-300 hover:border-blue-500 cursor-pointer text-sm font-medium text-slate-900 px-[13px] h-8 rounded-md">
              4
            </li>
            <li className="flex items-center justify-center shrink-0 border border-gray-300 hover:border-blue-500 cursor-pointer w-8 h-8 rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 fill-gray-400 rotate-180" viewBox="0 0 55.753 55.753">
                <path
                  d="M12.745 23.915c.283-.282.59-.52.913-.727L35.266 1.581a5.4 5.4 0 0 1 7.637 7.638L24.294 27.828l18.705 18.706a5.4 5.4 0 0 1-7.636 7.637L13.658 32.464a5.367 5.367 0 0 1-.913-.727 5.367 5.367 0 0 1-1.572-3.911 5.369 5.369 0 0 1 1.572-3.911z"
                  data-original="#000000" />
              </svg>
            </li>
          </ul>
        </div>
      </div>
    </div>
    </>
  )
}

export default ListAppointment