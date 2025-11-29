import { useEffect, useState } from "react"; 
import api from "../../api/axios";
import { useParams, Link } from "react-router-dom";

export default function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    api.get(`/patients/doctor/${id}`).then((res) => setPatient(res.data));
  }, [id]);

  if (!patient) return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  // Format registration date and time
  const registrationDateTime = new Date(patient.createdAt).toLocaleString();

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow-lg rounded-xl border border-gray-200">
      <h2 className="text-3xl font-bold text-gray-800 border-b pb-4 mb-6">Patient Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
        <div>
          <p><span className="font-semibold text-gray-900">Name:</span> {patient.name}</p>
          <p><span className="font-semibold text-gray-900">Age:</span> {patient.age}</p>
          <p><span className="font-semibold text-gray-900">Gender:</span> {patient.gender}</p>
          <p><span className="font-semibold text-gray-900">Phone:</span> {patient.phone || "N/A"}</p>
        </div>
        <div>
          <p><span className="font-semibold text-gray-900">Hospital:</span> {patient.hospital}</p>
          <p><span className="font-semibold text-gray-900">Assigned Doctor:</span> {patient.doctorId.name}</p>
          <p><span className="font-semibold text-gray-900">Complaint:</span> {patient.complaint}</p>
          <p><span className="font-semibold text-gray-900">Registered At:</span> {registrationDateTime}</p>
        </div>
      </div>

      <Link
        to={`/doctor/patient/${id}/prescription`}
        className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow transition duration-200"
      >
        Add Prescription
      </Link>
    </div>
  );
}
