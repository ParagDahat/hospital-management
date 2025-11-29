import { useState } from "react";
import api from "../../api/axios";

export default function AddMedicine() {
  const [form, setForm] = useState({
    name: "",
    generic: "",
    strength: "",
    type: "",
    company: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/medicines", form);
      alert("Medicine added successfully!");
      setForm({
        name: "",
        generic: "",
        strength: "",
        type: "",
        company: ""
      });
    } catch (err) {
      alert("Error adding medicine.");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-10">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md border">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Add Medicine</h2>

        <form className="space-y-4" onSubmit={submit}>

          {/* Medicine Name */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Medicine Name</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter medicine name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          {/* Generic Name */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Generic Name</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter generic name"
              value={form.generic}
              onChange={(e) => setForm({ ...form, generic: e.target.value })}
              required
            />
          </div>

          {/* Strength */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Strength</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., 500 mg"
              value={form.strength}
              onChange={(e) => setForm({ ...form, strength: e.target.value })}
              required
            />
          </div>

          {/* Type Dropdown */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Type</label>
            <select
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              required
            >
              <option value="">Select Type</option>
              <option value="Tablet">Tablet</option>
              <option value="Syrup">Syrup</option>
              <option value="Injection">Injection</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Company */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Company</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter company name"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg"
          >
            Add Medicine
          </button>
        </form>
      </div>
    </div>
  );
}
