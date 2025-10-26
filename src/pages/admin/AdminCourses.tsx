import React, { useState } from "react";
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  X,
  Save,
  Search,
  CheckCircle2,
  Hourglass,
  Upload,
} from "lucide-react";

const AdminCourses: React.FC = () => {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "React JS pour Débutants",
      instructor: "J.P. Mukendi",
      students: 120,
      price: 49,
      duration: "3h30",
      status: "Publié",
      image: "",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCourse, setCurrentCourse] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tous");

  // 🔹 Ouvrir le modal d’ajout
  const openAddModal = () => {
    setCurrentCourse({
      id: null,
      title: "",
      instructor: "",
      students: 0,
      price: 0,
      duration: "",
      status: "En attente",
      image: "",
      video: "",
    });
    setEditMode(false);
    setShowModal(true);
  };

  // 🔹 Ouvrir le modal de modification
  const openEditModal = (course: any) => {
    setCurrentCourse(course);
    setEditMode(true);
    setShowModal(true);
  };

  // 🔹 Gérer l’upload des fichiers (image / vidéo)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "image" | "video") => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setCurrentCourse({ ...currentCourse, [type]: previewUrl });
    }
  };

  // 🔹 Sauvegarder (ajout ou édition)
  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCourse.title.trim()) return;

    if (editMode) {
      setCourses((prev) =>
        prev.map((c) => (c.id === currentCourse.id ? currentCourse : c))
      );
    } else {
      setCourses([...courses, { ...currentCourse, id: Date.now() }]);
    }

    setShowModal(false);
    setCurrentCourse(null);
  };

  // 🔹 Supprimer un cours
  const handleDeleteCourse = (id: number) => {
    if (window.confirm("Supprimer ce cours ?")) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
    }
  };

  // 🔹 Modifier le statut
  const handleStatusChange = (id: number, newStatus: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  // 🔹 Filtrage
  const filteredCourses = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === "Tous" || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusOptions = ["Tous", "Publié", "En attente"];

  return (
    <div className="p-6 bg-white shadow-sm rounded-xl">
      {/* --- Header --- */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des cours</h2>
        <button
          onClick={openAddModal}
          className="flex items-center px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" /> Ajouter un cours
        </button>
      </div>

      {/* --- Recherche et filtre --- */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute w-5 h-5 text-gray-400 left-3 top-2.5" />
          <input
            type="text"
            placeholder="Rechercher un cours..."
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

      {/* --- Tableau des cours --- */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-sm text-left text-gray-600">Nom du cours</th>
              <th className="p-3 text-sm text-left text-gray-600">Professeur</th>
              <th className="p-3 text-sm text-left text-gray-600">Prix</th>
              <th className="p-3 text-sm text-left text-gray-600">Durée</th>
              <th className="p-3 text-sm text-left text-gray-600">Statut</th>
              <th className="p-3 text-sm text-right text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.length > 0 ? (
              filteredCourses.map((c) => (
                <tr key={c.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{c.title}</td>
                  <td className="p-3">{c.instructor}</td>
                  <td className="p-3">{c.price} $</td>
                  <td className="p-3">{c.duration}</td>
                  <td
                    className={`p-3 font-medium ${
                      c.status === "Publié" ? "text-green-600" : "text-yellow-600"
                    }`}
                  >
                    {c.status}
                  </td>
                  <td className="p-3 space-x-2 text-right">
                    <button className="p-1 text-blue-600 rounded hover:bg-blue-50">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openEditModal(c)}
                      className="p-1 text-green-600 rounded hover:bg-green-50"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteCourse(c.id)}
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
                  colSpan={6}
                  className="p-4 italic text-center text-gray-500 bg-gray-50"
                >
                  Aucun cours trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- Section vidéos publiées --- */}
      <div className="p-6 mt-10 bg-white shadow-sm rounded-xl">
        <h3 className="mb-4 text-lg font-semibold">Vidéos publiées</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.id} className="relative p-4 border rounded-lg shadow-sm">
              {c.image && (
                <img
                  src={c.image}
                  alt="aperçu"
                  className="object-cover w-full h-40 mb-3 rounded-lg"
                />
              )}
              <video
                src={c.video}
                controls
                className="object-cover w-full h-40 mb-3 rounded-lg"
              />
              <h4 className="font-semibold text-gray-900">{c.title}</h4>
              <p className="text-sm text-gray-500">{c.instructor}</p>
              <p className="text-xs text-gray-600">
                {c.price} $ – {c.duration}
              </p>
              <p
                className={`text-xs font-medium ${
                  c.status === "Publié" ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {c.status}
              </p>

              <div className="flex items-center justify-between mt-3">
                <button
                  onClick={() => handleStatusChange(c.id, "Publié")}
                  className="flex items-center px-3 py-1 text-xs text-white bg-green-600 rounded hover:bg-green-700"
                >
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Approuver
                </button>
                <button
                  onClick={() => handleStatusChange(c.id, "En attente")}
                  className="flex items-center px-3 py-1 text-xs text-white bg-yellow-600 rounded hover:bg-yellow-700"
                >
                  <Hourglass className="w-3 h-3 mr-1" /> En attente
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Modal (Ajout / Modification) --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="w-full max-w-lg p-6 bg-white rounded-lg shadow-xl animate-fadeIn">
            <div className="flex items-center justify-between pb-2 mb-4 border-b">
              <h3 className="text-lg font-semibold text-gray-700">
                {editMode ? "Modifier le cours" : "Ajouter un cours"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-red-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCourse} className="space-y-4">
              <input
                type="text"
                placeholder="Nom du cours"
                value={currentCourse?.title || ""}
                onChange={(e) =>
                  setCurrentCourse({ ...currentCourse, title: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />

              <input
                type="text"
                placeholder="Nom de l’instructeur"
                value={currentCourse?.instructor || ""}
                onChange={(e) =>
                  setCurrentCourse({
                    ...currentCourse,
                    instructor: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />

              <div className="flex gap-4">
                <input
                  type="number"
                  placeholder="Prix du cours ($)"
                  value={currentCourse?.price || ""}
                  onChange={(e) =>
                    setCurrentCourse({
                      ...currentCourse,
                      price: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-1/2 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Durée (ex: 2h30)"
                  value={currentCourse?.duration || ""}
                  onChange={(e) =>
                    setCurrentCourse({ ...currentCourse, duration: e.target.value })
                  }
                  className="w-1/2 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Upload image */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Upload className="w-4 h-4 text-blue-600" /> Image de couverture
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, "image")}
                  className="w-full mt-1 border rounded-lg"
                />
                {currentCourse?.image && (
                  <img
                    src={currentCourse.image}
                    alt="preview"
                    className="object-cover w-full h-32 mt-2 rounded-lg"
                  />
                )}
              </div>

              {/* Upload vidéo */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Upload className="w-4 h-4 text-blue-600" /> Vidéo du cours
                </label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => handleFileChange(e, "video")}
                  className="w-full mt-1 border rounded-lg"
                />
                {currentCourse?.video && (
                  <video
                    src={currentCourse.video}
                    controls
                    className="object-cover w-full h-32 mt-2 rounded-lg"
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

export default AdminCourses;
