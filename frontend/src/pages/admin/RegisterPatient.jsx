import { useState, useEffect } from "react";
import api from "../../api/axios";

export default function RegisterPatient() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    hospital: "",
    doctorId: "",
    complaint: ""
  });

  const [doctors, setDoctors] = useState([]);

  // Load doctors for dropdown
  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const res = await api.get("/doctors"); 
        setDoctors(res.data);
      } catch (err) {
        console.error("Failed to load doctors", err);
      }
    };
    loadDoctors();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/patients/register", form);
      alert("Patient registered successfully");

      // Reset form
      setForm({
        name: "",
        age: "",
        gender: "",
        phone: "",
        address: "",
        hospital: "",
        doctorId: "",
        complaint: ""
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-10">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg border">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Register Patient
        </h2>

        <form className="space-y-4" onSubmit={submit}>

          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Patient Name</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Age</label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter age"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Gender</label>
            <select
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              required
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Phone</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Address</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>

          {/* Hospital */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Hospital</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter hospital"
              value={form.hospital}
              onChange={(e) => setForm({ ...form, hospital: e.target.value })}
              required
            />
          </div>

          {/* Doctor */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Assign Doctor</label>
            <select
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={form.doctorId}
              onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
              required
            >
              <option value="">Select Doctor</option>
              {doctors.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.name} — {doc.specialization}
                </option>
              ))}
            </select>
          </div>

          {/* Complaint */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Complaint</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter complaint"
              value={form.complaint}
              onChange={(e) => setForm({ ...form, complaint: e.target.value })}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg"
          >
            Register Patient
          </button>
        </form>
      </div>
    </div>
  );
}
