import React, { useState } from "react";
import {
  Plus,
  Edit3,
  Trash2,
  X,
  Save,
  Search,
  Upload,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const AdminInstructors: React.FC = () => {
  const [instructors, setInstructors] = useState([
    {
      id: 1,
      name: "Didier Kalonji",
      email: "didier@mazenod.com",
      status: "En attente",
      avatar: "",
    },
    {
      id: 2,
      name: "Sarah Ilunga",
      email: "sarah@mazenod.com",
      status: "Approuvé",
      avatar: "",
    },
    {
      id: 3,
      name: "Patrick Mwila",
      email: "patrick@mazenod.com",
      status: "Suspendu",
      avatar: "",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentInstructor, setCurrentInstructor] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tous");

  // 🔹 Ouvrir le modal d’ajout
  const openAddModal = () => {
    setCurrentInstructor({
      id: null,
      name: "",
      email: "",
      status: "En attente",
      avatar: "",
    });
    setEditMode(false);
    setShowModal(true);
  };

  // 🔹 Ouvrir le modal de modification
  const openEditModal = (inst: any) => {
    setCurrentInstructor(inst);
    setEditMode(true);
    setShowModal(true);
  };

  // 🔹 Gérer upload d’image
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setCurrentInstructor({ ...currentInstructor, avatar: previewUrl });
    }
  };

  // 🔹 Sauvegarde (ajout ou modification)
  const handleSaveInstructor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInstructor.name.trim()) return;

    if (editMode) {
      setInstructors((prev) =>
        prev.map((i) => (i.id === currentInstructor.id ? currentInstructor : i))
      );
    } else {
      setInstructors([...instructors, { ...currentInstructor, id: Date.now() }]);
    }

    setShowModal(false);
  };

  // 🔹 Supprimer instructeur
  const deleteInstructor = (id: number) => {
    if (window.confirm("Voulez-vous supprimer cet instructeur ?")) {
      setInstructors(instructors.filter((i) => i.id !== id));
    }
  };

  // 🔹 Mise à jour statut
  const updateStatus = (id: number, newStatus: string) => {
    setInstructors((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
    );
  };

  // 🔹 Recherche + filtre
  const filteredInstructors = instructors.filter((i) => {
    const matchSearch =
      i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === "Tous" || i.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusOptions = ["Tous", "Approuvé", "En attente", "Suspendu"];

  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Gestion des instructeurs
        </h2>
        <button
          onClick={openAddModal}
          className="flex items-center px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" /> Ajouter un instructeur
        </button>
      </div>

      {/* Barre de recherche et filtre */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute w-5 h-5 text-gray-400 left-3 top-2.5" />
          <input
            type="text"
            placeholder="Rechercher un instructeur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full py-2 pl-10 pr-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {statusOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Tableau */}
      <table className="w-full border rounded-lg shadow-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-sm text-left text-gray-600">Avatar</th>
            <th className="p-3 text-sm text-left text-gray-600">Nom</th>
            <th className="p-3 text-sm text-left text-gray-600">Email</th>
            <th className="p-3 text-sm text-left text-gray-600">Statut</th>
            <th className="p-3 text-sm text-right text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredInstructors.length > 0 ? (
            filteredInstructors.map((inst) => (
              <tr key={inst.id} className="border-t hover:bg-gray-50">
                <td className="p-3">
                  {inst.avatar ? (
                    <img
                      src={inst.avatar}
                      alt={inst.name}
                      className="object-cover w-10 h-10 rounded-full"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gray-200 rounded-full" />
                  )}
                </td>
                <td className="p-3 font-medium">{inst.name}</td>
                <td className="p-3">{inst.email}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      inst.status === "Approuvé"
                        ? "bg-green-100 text-green-700"
                        : inst.status === "Suspendu"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {inst.status}
                  </span>
                </td>
                <td className="p-3 space-x-2 text-right">
                  {inst.status !== "Approuvé" && (
                    <button
                      onClick={() => updateStatus(inst.id, "Approuvé")}
                      className="p-1 text-green-600 rounded hover:bg-green-50"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  )}
                  {inst.status !== "Suspendu" && (
                    <button
                      onClick={() => updateStatus(inst.id, "Suspendu")}
                      className="p-1 text-yellow-600 rounded hover:bg-yellow-50"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => openEditModal(inst)}
                    className="p-1 text-blue-600 rounded hover:bg-blue-50"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteInstructor(inst.id)}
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
                colSpan={5}
                className="p-4 italic text-center text-gray-500 bg-gray-50"
              >
                Aucun instructeur trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal ajout / édition */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl animate-fadeIn">
            <div className="flex items-center justify-between pb-2 mb-4 border-b">
              <h3 className="text-lg font-semibold text-gray-700">
                {editMode
                  ? "Modifier l’instructeur"
                  : "Ajouter un instructeur"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-red-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveInstructor} className="space-y-4">
              <input
                type="text"
                placeholder="Nom complet"
                value={currentInstructor?.name || ""}
                onChange={(e) =>
                  setCurrentInstructor({
                    ...currentInstructor,
                    name: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={currentInstructor?.email || ""}
                onChange={(e) =>
                  setCurrentInstructor({
                    ...currentInstructor,
                    email: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              
              <input
                type="password"
                placeholder="Mot de passe"
                value={currentInstructor?.email || ""}
                onChange={(e) =>
                  setCurrentInstructor({
                    ...currentInstructor,
                    email: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="password"
                placeholder="Confirme mot de passe"
                value={currentInstructor?.email || ""}
                onChange={(e) =>
                  setCurrentInstructor({
                    ...currentInstructor,
                    email: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Upload className="w-4 h-4 text-blue-600" /> Photo de profil
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="w-full mt-1 border rounded-lg"
                />
                {currentInstructor?.avatar && (
                  <img
                    src={currentInstructor.avatar}
                    alt="preview"
                    className="object-cover w-24 h-24 mt-2 rounded-full"
                  />
                )}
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

export default AdminInstructors;
