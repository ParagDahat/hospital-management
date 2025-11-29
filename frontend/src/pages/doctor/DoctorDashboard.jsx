import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Link } from "react-router-dom";

export default function DoctorDashboard() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/patients/doctor/today").then((res) => setPatients(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Today's Patients</h1>

      <div className="mt-6 space-y-4">
        {patients.map((p) => (
          <Link
            key={p._id}
            to={`/doctor/patient/${p._id}`}
            className="block p-4 bg-white shadow rounded"
          >
            <div className="font-bold">{p.name}</div>
            <div className="text-gray-500">Age: {p.age}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
