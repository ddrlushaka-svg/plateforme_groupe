import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  LogOut,
  Trash2,
  Edit3,
  Eye,
  X,
  Save,
  Plus,
  CheckCircle2,
  XCircle,
  Hourglass,
  Video,
} from "lucide-react";

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("courses");
  const [editCourse, setEditCourse] = useState<any | null>(null);
  const [viewCourse, setViewCourse] = useState<any | null>(null);
  const [addCourseModal, setAddCourseModal] = useState(false);

  // ✅ Données des cours
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "React JS pour Débutants",
      instructor: "J.P. Mukendi",
      students: 120,
      status: "Publié",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      id: 2,
      title: "Node.js Avancé",
      instructor: "A. Tshimanga",
      students: 85,
      status: "En attente",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      id: 3,
      title: "UI/UX Design Moderne",
      instructor: "B. Kayembe",
      students: 60,
      status: "Publié",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
  ]);

  // ✅ Actions principales
  const handleDeleteCourse = (id: number, title: string) => {
    if (window.confirm(`Voulez-vous supprimer le cours "${title}" ?`)) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      alert(`🗑️ Cours "${title}" supprimé avec succès.`);
    }
  };

  const handleStatusChange = (id: number, newStatus: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
    const msg =
      newStatus === "Publié"
        ? "✅ Vidéo approuvée et visible pour les étudiants."
        : "⏳ Vidéo mise en attente. Les étudiants ne la verront plus.";
    alert(msg);
  };

  const handleAddCourse = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as any;
    const newCourse = {
      id: Date.now(),
      title: form.title.value,
      instructor: form.instructor.value,
      students: parseInt(form.students.value || "0"),
      status: "En attente",
      video: form.video.value,
    };
    setCourses((prev) => [...prev, newCourse]);
    setAddCourseModal(false);
    alert("✅ Nouveau cours ajouté avec succès !");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="flex-col hidden w-64 bg-white border-r shadow-sm md:flex">
        <div className="px-6 py-5 border-b">
          <h1 className="text-xl font-bold text-blue-600">Admin Panel</h1>
          <p className="text-xs text-gray-500">E-learning Management</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2">
          {[
            { key: "overview", label: "Tableau de bord", icon: LayoutDashboard },
            { key: "users", label: "Utilisateurs", icon: Users },
            { key: "courses", label: "Cours", icon: BookOpen },
            { key: "finances", label: "Finances", icon: DollarSign },
            { key: "stats", label: "Statistiques", icon: BarChart3 },
            { key: "settings", label: "Paramètres", icon: Settings },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                activeTab === item.key
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t">
          <button className="flex items-center justify-center w-full text-gray-600 hover:text-red-600">
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {activeTab === "courses"
                ? "Gestion des cours"
                : "Tableau de bord"}
            </h2>
            <p className="text-sm text-gray-500">
              Administrez les cours, vidéos et instructeurs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {activeTab === "courses" && (
              <button
                onClick={() => setAddCourseModal(true)}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter un cours
              </button>
            )}
            <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <Bell className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* ✅ Tableau des cours */}
        {activeTab === "courses" && (
          <div className="space-y-10">
            <div className="p-6 bg-white shadow-sm rounded-xl">
              <h3 className="mb-4 text-lg font-semibold">Liste des cours</h3>
              <table className="w-full overflow-hidden border border-gray-200 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-3 text-sm text-left text-gray-600">Nom du cours</th>
                    <th className="p-3 text-sm text-left text-gray-600">Professeur</th>
                    <th className="p-3 text-sm text-left text-gray-600">Étudiants</th>
                    <th className="p-3 text-sm text-right text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c) => (
                    <tr key={c.id} className="border-t hover:bg-gray-50">
                      <td className="p-3 font-medium">{c.title}</td>
                      <td className="p-3">{c.instructor}</td>
                      <td className="p-3">{c.students}</td>
                      <td className="p-3 space-x-2 text-right">
                        <button
                          onClick={() => setViewCourse(c)}
                          className="p-1 text-blue-600 rounded hover:bg-blue-50"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditCourse(c)}
                          className="p-1 text-green-600 rounded hover:bg-green-50"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(c.id, c.title)}
                          className="p-1 text-red-600 rounded hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ✅ Section vidéos publiées */}
            <div className="p-6 bg-white shadow-sm rounded-xl">
              <h3 className="mb-4 text-lg font-semibold">Vidéos publiées</h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((c) => (
                  <div key={c.id} className="relative p-4 border rounded-lg shadow-sm group">
                    <video
                      src={c.video}
                      controls
                      className="object-cover w-full h-40 mb-3 rounded-lg"
                    />
                    <h4 className="font-semibold text-gray-900">{c.title}</h4>
                    <p className="mb-2 text-sm text-gray-500">
                      {c.instructor}
                    </p>
                    <p
                      className={`text-xs font-medium ${
                        c.status === "Publié"
                          ? "text-green-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {c.status === "Publié" ? "✅ Approuvée" : "⏳ En attente"}
                    </p>

                    {/* Boutons d'action vidéo */}
                    <div className="flex items-center justify-between mt-3">
                      {c.status !== "Publié" && (
                        <button
                          onClick={() => handleStatusChange(c.id, "Publié")}
                          className="flex items-center px-3 py-1 text-xs text-white bg-green-600 rounded hover:bg-green-700"
                        >
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Approuver
                        </button>
                      )}
                      {c.status === "Publié" && (
                        <button
                          onClick={() => handleStatusChange(c.id, "En attente")}
                          className="flex items-center px-3 py-1 text-xs text-white bg-yellow-600 rounded hover:bg-yellow-700"
                        >
                          <Hourglass className="w-3 h-3 mr-1" /> En attente
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteCourse(c.id, c.title)}
                        className="flex items-center px-3 py-1 text-xs text-white bg-red-600 rounded hover:bg-red-700"
                      >
                        <Trash2 className="w-3 h-3 mr-1" /> Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
