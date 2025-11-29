import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function TodayPatients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await api.get("/patients/today");
      setPatients(res.data);
    };
    fetch();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Today's Registered Patients</h2>

      <table className="w-full border bg-white">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Age</th>
            <th className="p-2 border">Gender</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Doctor</th>
            <th className="p-2 border">Complaint</th>
            <th className="p-2 border">Time</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p._id} className="text-center">
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">{p.age}</td>
              <td className="border p-2">{p.gender}</td>
              <td className="border p-2">{p.phone}</td>
              <td className="border p-2">{p.doctorId?.name}</td>
              <td className="border p-2">{p.complaint}</td>
              <td className="border p-2">
                {new Date(p.createdAt).toLocaleTimeString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
