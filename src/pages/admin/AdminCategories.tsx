import React, { useState } from "react";
import { Plus, Edit3, Trash2, X, Search } from "lucide-react";

const AdminCategories = () => {
  const [categories, setCategories] = useState([
    { id: 1, name: "Programmation", type: "Informatique" },
    { id: 2, name: "Design", type: "Création" },
    { id: 3, name: "Business", type: "Économie" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [newType, setNewType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  // 🔹 Supprimer une catégorie
  const handleDelete = (id: number) => {
    if (window.confirm("Supprimer cette catégorie ?")) {
      setCategories(categories.filter((c) => c.id !== id));
    }
  };

  // 🔹 Ajouter une nouvelle catégorie
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;

    const newCat = {
      id: categories.length + 1,
      name: newCategory.trim(),
      type: newType.trim() || "Général",
    };

    setCategories([...categories, newCat]);
    setNewCategory("");
    setNewType("");
    setShowModal(false);
  };

  // 🔹 Recherche et filtre
  const filteredCategories = categories.filter((cat) => {
    const matchSearch = cat.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchType =
      filterType === "all" || cat.type.toLowerCase() === filterType.toLowerCase();
    return matchSearch && matchType;
  });

  // 🔹 Récupérer tous les types existants pour le menu de filtre
  const categoryTypes = Array.from(new Set(categories.map((c) => c.type)));

  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      {/* --- Header principal --- */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold">Gestion des catégories</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" /> Ajouter une catégorie
        </button>
      </div>

      {/* --- Barre de recherche et filtre --- */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        {/* Barre de recherche */}
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute w-5 h-5 text-gray-400 left-3 top-2.5" />
          <input
            type="text"
            placeholder="Rechercher une catégorie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full py-2 pl-10 pr-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Menu de filtre */}
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Toutes les catégories</option>
          {categoryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* --- Tableau --- */}
      <table className="w-full border rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-sm text-left text-gray-600">Nom</th>
            <th className="p-3 text-sm text-left text-gray-600">Type</th>
            <th className="p-3 text-sm text-right text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat) => (
              <tr key={cat.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{cat.name}</td>
                <td className="p-3">{cat.type}</td>
                <td className="p-3 space-x-2 text-right">
                  <button className="p-1 text-green-600 rounded hover:bg-green-50">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id)}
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
                Aucune catégorie trouvée
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* --- Modal Pop-up --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl animate-fadeIn">
            {/* En-tête du modal */}
            <div className="flex items-center justify-between pb-2 mb-4 border-b">
              <h3 className="text-lg font-semibold text-gray-700">
                Ajouter une nouvelle catégorie
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-red-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formulaire d’ajout */}
            <form onSubmit={handleAddCategory}>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Nom de la catégorie
              </label>
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Ex: Marketing Digital"
                className="w-full px-3 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <label className="block mb-2 text-sm font-medium text-gray-700">
                Type
              </label>
              <input
                type="text"
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                placeholder="Ex: Communication, Informatique..."
                className="w-full px-3 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                >
                  Ajouter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
