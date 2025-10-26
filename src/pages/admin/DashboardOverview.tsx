import React from "react";

const DashboardOverview: React.FC = () => {
  const stats = [
    { title: "Étudiants inscrits", value: 1248, color: "text-blue-600" },
    { title: "Instructeurs actifs", value: 38, color: "text-green-600" },
    { title: "Cours publiés", value: 212, color: "text-indigo-600" },
    { title: "Revenus totaux (USD)", value: 18340, color: "text-yellow-600" },
  ];

  return (
    <div className="space-y-10">
      <h2 className="text-2xl font-bold text-gray-900">Vue d’ensemble</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.title}
            className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl"
          >
            <p className="text-sm text-gray-500">{s.title}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardOverview;
