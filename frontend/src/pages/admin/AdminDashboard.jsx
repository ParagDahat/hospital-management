import { Link } from "react-router-dom";
import { FaUserMd, FaPills, FaUserPlus } from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Doctor Management */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border hover:shadow-2xl transition duration-300">
          <div className="flex justify-center items-center mb-4">
            <FaUserMd className="text-blue-600 text-2xl mr-3" />
            <h2 className="text-2xl font-semibold text-gray-800">Doctor Management</h2>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <Link
              to="/admin/add-doctor"
              className="w-60 px-4 py-2 bg-linear-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition"
            >
              Add Doctor
            </Link>
            <Link
              to="/admin/doctors"
              className=" w-60 px-4 py-2 bg-linear-to-r from-gray-200 to-gray-300 text-gray-800 font-medium rounded-lg hover:from-gray-300 hover:to-gray-400 transition"
            >
              View All Doctors
            </Link>
          </div>
        </div>

        {/* Medicine Management */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border hover:shadow-2xl transition duration-300">
          <div className="flex justify-center items-center mb-4">
            <FaPills className="text-green-600 text-2xl mr-3" />
            <h2 className="text-2xl font-semibold text-gray-800">Medicine Management</h2>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <Link
              to="/admin/add-medicine"
              className="w-60 px-4 py-2 bg-linear-to-r from-green-500 to-green-600 text-white font-medium rounded-lg hover:from-green-600 hover:to-green-700 transition"
            >
              Add Medicine
            </Link>
            <Link
              to="/admin/medicines"
              className="w-60 px-4 py-2 bg-linear-to-r from-gray-200 to-gray-300 text-gray-800 font-medium rounded-lg hover:from-gray-300 hover:to-gray-400 transition"
            >
              View All Medicines
            </Link>
          </div>
        </div>

        {/* Patient Registration */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border hover:shadow-2xl transition duration-300">
          <div className="flex justify-center items-center mb-4">
            <FaUserPlus className="text-purple-600 text-2xl mr-3" />
            <h2 className="text-2xl font-semibold text-gray-800">Patient Registration</h2>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <Link
              to="/admin/register-patient"
              className="w-60 px-4 py-2 bg-linear-to-r from-purple-500 to-purple-600 text-white font-medium rounded-lg hover:from-purple-600 hover:to-purple-700 transition"
            >
              Register Patient
            </Link>
            <Link
              to="/admin/patients"
              className="w-60 px-4 py-2 bg-linear-to-r from-gray-200 to-gray-300 text-gray-800 font-medium rounded-lg hover:from-gray-300 hover:to-gray-400 transition"
            >
              View All Patients
            </Link>
            <Link
              to="/admin/patients/today"
              className="w-60 px-4 py-2 bg-linear-to-r from-yellow-400 to-yellow-500 text-gray-900 font-medium rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition"
            >
              Today’s Registered Patients
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
