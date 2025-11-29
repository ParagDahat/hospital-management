import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      const res = await api.get("/doctors");
      setDoctors(res.data);
    };
    fetchDoctors();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">All Doctors</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-6 text-left">Name</th>
                <th className="py-3 px-6 text-left">Email</th>
                <th className="py-3 px-6 text-left">Specialization</th>
                <th className="py-3 px-6 text-left">Hospital</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {doctors.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-4">
                    No doctors found.
                  </td>
                </tr>
              ) : (
                doctors.map((d) => (
                  <tr
                    key={d._id}
                    className="border-b hover:bg-gray-100 transition duration-200"
                  >
                    <td className="py-3 px-6">{d.name}</td>
                    <td className="py-3 px-6">{d.email}</td>
                    <td className="py-3 px-6">{d.specialization || "-"}</td>
                    <td className="py-3 px-6">{d.hospital || "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
