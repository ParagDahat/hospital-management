import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useParams } from "react-router-dom";

export default function AddPrescription() {
  const { id } = useParams();
  const [medicines, setMedicines] = useState([]);
  const [list, setList] = useState([{ medicine: "", dosage: "", duration: "" }]);

  useEffect(() => {
    api.get("/medicines").then((res) => setMedicines(res.data));
  }, []);

  const addRow = () => {
    setList([...list, { medicine: "", dosage: "", duration: "" }]);
  };

  const removeRow = (index) => {
    const updatedList = list.filter((_, i) => i !== index);
    setList(updatedList);
  };

  const handleChange = (index, field, value) => {
    const updatedList = [...list];
    updatedList[index][field] = value;
    setList(updatedList);
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/patients/doctor/${id}/prescriptions`, { prescriptions: list });
      alert("Prescription added successfully");
      setList([{ medicine: "", dosage: "", duration: "" }]); // reset form
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to add prescription");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Add Prescription</h2>

      <form className="space-y-4" onSubmit={submit}>
        {list.map((p, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl shadow-md border border-gray-200 flex flex-col md:flex-row md:items-end gap-4"
          >
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Medicine
              </label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={p.medicine}
                onChange={(e) => handleChange(i, "medicine", e.target.value)}
              >
                <option value="">Select Medicine</option>
                {medicines.map((m) => (
                  <option key={m._id} value={m._id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dosage
              </label>
              <input
                type="text"
                placeholder="e.g., 1-0-1"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={p.dosage}
                onChange={(e) => handleChange(i, "dosage", e.target.value)}
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration
              </label>
              <input
                type="text"
                placeholder="e.g., 5 days"
                className="w-full border border-gray-300 rounded px-3 py-2"
                value={p.duration}
                onChange={(e) => handleChange(i, "duration", e.target.value)}
              />
            </div>

            <button
              type="button"
              onClick={() => removeRow(i)}
              className="text-red-600 font-semibold hover:text-red-800 mt-2 md:mt-0"
            >
              Delete
            </button>
          </div>
        ))}

        <div className="flex gap-4 mt-4">
          <button
            type="button"
            onClick={addRow}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded shadow"
          >
            + Add Medicine
          </button>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow"
          >
            Submit Prescription
          </button>
        </div>
      </form>
    </div>
  );
}
