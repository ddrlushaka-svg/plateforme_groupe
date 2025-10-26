import React, { useState } from "react";
import { Edit3, Trash2, X, Save, Plus } from "lucide-react";

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Sarah Ilunga", role: "Étudiant", status: "Actif" },
    { id: 2, name: "Patrick Mwila", role: "Instructeur", status: "En attente" },
  ]);
  const [editUser, setEditUser] = useState<any | null>(null);
  const [addModal, setAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", role: "Étudiant", status: "Actif" });

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setUsers([...users, { id: Date.now(), ...newUser }]);
    setAddModal(false);
  };

  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      <div className="flex justify-between mb-4">
        <h3 className="text-lg font-semibold">Liste des utilisateurs</h3>
        <button
          onClick={() => setAddModal(true)}
          className="flex items-center px-3 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-1" /> Ajouter
        </button>
      </div>

      <table className="w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-sm text-left text-gray-600">Nom</th>
            <th className="p-3 text-sm text-left text-gray-600">Rôle</th>
            <th className="p-3 text-sm text-left text-gray-600">Statut</th>
            <th className="p-3 text-sm text-right text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.role}</td>
              <td className="p-3">{u.status}</td>
              <td className="p-3 space-x-2 text-right">
                <button
                  onClick={() => setEditUser(u)}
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
          ))}
        </tbody>
      </table>

      {/* ✅ Modal Ajouter */}
      {addModal && (
        <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="relative w-full max-w-md p-6 bg-white rounded-xl">
            <button onClick={() => setAddModal(false)} className="absolute text-gray-500 right-4 top-4">
              <X className="w-5 h-5" />
            </button>
            <h2 className="mb-4 text-lg font-semibold">Ajouter un utilisateur</h2>
            <form onSubmit={handleAdd} className="space-y-3">
              <input
                type="text"
                placeholder="Nom complet"
                className="w-full px-3 py-2 border rounded-lg"
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                required
              />
              <select
                className="w-full px-3 py-2 border rounded-lg"
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option>Étudiant</option>
                <option>Instructeur</option>
                <option>Administrateur</option>
              </select>
              <button
                type="submit"
                className="w-full py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                <Save className="inline w-4 h-4 mr-2" /> Ajouter
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
