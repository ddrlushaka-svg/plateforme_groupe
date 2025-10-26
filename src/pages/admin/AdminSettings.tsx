import React from "react";

const AdminSettings: React.FC = () => {
  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      <h2 className="text-2xl font-bold text-gray-900">Paramètres généraux</h2>
      <p className="mt-2 text-gray-600">
        Configurez les informations du système, le thème, les méthodes de paiement et les notifications.
      </p>

      <form className="mt-6 space-y-4">
        <input
          type="text"
          placeholder="Nom de la plateforme"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Adresse e-mail d’administration"
          className="w-full px-4 py-2 border rounded-lg"
        />
        <button
          type="submit"
          className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Sauvegarder
        </button>
      </form>
    </div>
  );
};

export default AdminSettings;
