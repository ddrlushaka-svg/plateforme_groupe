import React from "react";

const AdminStats: React.FC = () => {
  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      <h2 className="text-2xl font-bold text-gray-900">Statistiques</h2>
      <p className="mt-2 text-gray-600">
        Visualisez les performances globales de la plateforme : inscriptions, revenus, cours publiés...
      </p>

      <div className="grid grid-cols-1 gap-6 mt-8 sm:grid-cols-2">
        <div className="p-6 border rounded-lg shadow-sm">
          <p className="text-sm text-gray-500">Taux d’engagement</p>
          <p className="text-2xl font-bold text-blue-600">72%</p>
        </div>
        <div className="p-6 border rounded-lg shadow-sm">
          <p className="text-sm text-gray-500">Cours suivis ce mois</p>
          <p className="text-2xl font-bold text-green-600">984</p>
        </div>
      </div>
    </div>
  );
};

export default AdminStats;
