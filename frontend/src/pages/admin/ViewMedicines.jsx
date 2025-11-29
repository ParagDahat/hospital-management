import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function ViewMedicines() {
  const [meds, setMeds] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await api.get("/medicines");
      setMeds(res.data);
    };
    fetch();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Medicines</h2>

      <table className="w-full border bg-white">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Generic</th>
            <th className="p-2 border">Strength</th>
            <th className="p-2 border">Type</th>
            <th className="p-2 border">Company</th>
          </tr>
        </thead>

        <tbody>
          {meds.map((m) => (
            <tr key={m._id} className="text-center">
              <td className="border p-2">{m.name}</td>
              <td className="border p-2">{m.generic}</td>
              <td className="border p-2">{m.strength}</td>
              <td className="border p-2">{m.type}</td>
              <td className="border p-2">{m.company}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
