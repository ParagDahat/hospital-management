import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AddDoctor from "./pages/admin/AddDoctor";
import AddMedicine from "./pages/admin/AddMedicine";
import RegisterPatient from "./pages/admin/RegisterPatient";

import ViewDoctors from "./pages/admin/ViewDoctors";
import ViewMedicines from "./pages/admin/ViewMedicines";
import ViewPatients from "./pages/admin/ViewPatients";
import TodaysPatients from "./pages/admin/TodayPatients";

import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import PatientDetails from "./pages/doctor/PatientDetails";
import AddPrescription from "./pages/doctor/AddPrescription";

import ProtectedRoute from "./router/ProtectedRoute";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-doctor"
          element={
            <ProtectedRoute role="admin">
              <AddDoctor />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-medicine"
          element={
            <ProtectedRoute role="admin">
              <AddMedicine />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/register-patient"
          element={
            <ProtectedRoute role="admin">
              <RegisterPatient />
            </ProtectedRoute>
          }
        />

        {/* NEW ADMIN VIEW PAGES */}
        <Route
          path="/admin/doctors"
          element={
            <ProtectedRoute role="admin">
              <ViewDoctors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/medicines"
          element={
            <ProtectedRoute role="admin">
              <ViewMedicines />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/patients"
          element={
            <ProtectedRoute role="admin">
              <ViewPatients />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/patients/today"
          element={
            <ProtectedRoute role="admin">
              <TodaysPatients />
            </ProtectedRoute>
          }
        />

        {/* Doctor Routes */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute role="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/patient/:id"
          element={
            <ProtectedRoute role="doctor">
              <PatientDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/patient/:id/prescription"
          element={
            <ProtectedRoute role="doctor">
              <AddPrescription />
            </ProtectedRoute>
          }
        />

        {/* Default */}
        <Route path="*" element={<Login />} />
      </Routes>
    </>
  );
}
