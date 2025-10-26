import React from "react";

const AdminFinances = () => {
  const payments = [
    { id: 1, instructor: "J.P. Mukendi", course: "React JS", amount: 80, status: "Payé" },
    { id: 2, instructor: "A. Tshimanga", course: "Node.js Avancé", amount: 120, status: "En attente" },
    { id: 3, instructor: "Sarah Ilunga", course: "UI/UX Design", amount: 60, status: "Payé" },
  ];

  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      <h2 className="mb-4 text-xl font-semibold">Gestion financière</h2>
      <table className="w-full border rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-sm text-left text-gray-600">Instructeur</th>
            <th className="p-3 text-sm text-left text-gray-600">Cours</th>
            <th className="p-3 text-sm text-left text-gray-600">Montant (USD)</th>
            <th className="p-3 text-sm text-left text-gray-600">Statut</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{p.instructor}</td>
              <td className="p-3">{p.course}</td>
              <td className="p-3 font-semibold text-gray-900">${p.amount}</td>
              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    p.status === "Payé"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {p.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminFinances;
