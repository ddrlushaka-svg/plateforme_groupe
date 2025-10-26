import React, { useState } from "react";
import { Plus, Edit3, Trash2, X, Save, Search } from "lucide-react";

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Sarah Ilunga", role: "Étudiant" },
    { id: 2, name: "Patrick Mwila", role: "Instructeur" },
    { id: 3, name: "Diane Kalubi", role: "Administrateur" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false); // 🔹 Mode édition
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("Tous");

  // 🔹 Ouvrir le modal d'ajout
  const openAddModal = () => {
    setCurrentUser({ id: null, name: "", role: "Étudiant" });
    setEditMode(false);
    setShowModal(true);
  };

  // 🔹 Ouvrir le modal d'édition
  const openEditModal = (user: any) => {
    setCurrentUser(user);
    setEditMode(true);
    setShowModal(true);
  };

  // 🔹 Sauvegarder (ajout ou édition)
  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser.name.trim()) return;

    if (editMode) {
      // Mode édition : mise à jour de l'utilisateur existant
      setUsers(
        users.map((u) => (u.id === currentUser.id ? currentUser : u))
      );
    } else {
      // Mode ajout : création d'un nouvel utilisateur
      setUsers([...users, { ...currentUser, id: Date.now() }]);
    }

    setShowModal(false);
    setCurrentUser(null);
  };

  // 🔹 Supprimer un utilisateur
  const handleDelete = (id: number) => {
    if (window.confirm("Supprimer cet utilisateur ?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  // 🔹 Recherche + Filtrage
  const filteredUsers = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = filterRole === "Tous" || u.role === filterRole;
    return matchSearch && matchRole;
  });

  // 🔹 Liste de rôles pour le filtre
  const roles = ["Tous", ...new Set(users.map((u) => u.role))];

  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      {/* --- En-tête --- */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Gestion des utilisateurs
        </h2>
        <button
          onClick={openAddModal}
          className="flex items-center px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" /> Ajouter un utilisateur
        </button>
      </div>

      {/* --- Barre de recherche et filtre --- */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        {/* Barre de recherche */}
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute w-5 h-5 text-gray-400 left-3 top-2.5" />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full py-2 pl-10 pr-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filtre par rôle */}
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {roles.map((role) => (
            <option key={role}>{role}</option>
          ))}
        </select>
      </div>

      {/* --- Tableau des utilisateurs --- */}
      <table className="w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-sm text-left text-gray-600">Nom</th>
            <th className="p-3 text-sm text-left text-gray-600">Rôle</th>
            <th className="p-3 text-sm text-right text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((u) => (
              <tr key={u.id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{u.name}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3 space-x-2 text-right">
                  <button
                    onClick={() => openEditModal(u)}
                    className="p-1 text-green-600 rounded hover:bg-green-50"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="p-1 text-red-600 rounded hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                className="p-4 italic text-center text-gray-500 bg-gray-50"
              >
                Aucun utilisateur trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* --- Modal (Ajout / Édition) --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl animate-fadeIn">
            {/* En-tête modal */}
            <div className="flex items-center justify-between pb-2 mb-4 border-b">
              <h3 className="text-lg font-semibold text-gray-700">
                {editMode ? "Modifier l’utilisateur" : "Ajouter un utilisateur"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-red-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSaveUser} className="space-y-4">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Nom complet
                </label>
                <input
                  type="text"
                  placeholder="Ex : Jacques Kabeya"
                  value={currentUser?.name || ""}
                  onChange={(e) =>
                    setCurrentUser({ ...currentUser, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Rôle
                </label>
                <select
                  value={currentUser?.role || "Étudiant"}
                  onChange={(e) =>
                    setCurrentUser({ ...currentUser, role: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option>Étudiant</option>
                  <option>Instructeur</option>
                  <option>Administrateur</option>
                </select>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex items-center px-4 py-2 text-gray-600 bg-gray-100 rounded hover:bg-gray-200"
                >
                  <X className="w-4 h-4 mr-1" /> Annuler
                </button>
                <button
                  type="submit"
                  className="flex items-center px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
                >
                  <Save className="w-4 h-4 mr-1" />{" "}
                  {editMode ? "Mettre à jour" : "Sauvegarder"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
