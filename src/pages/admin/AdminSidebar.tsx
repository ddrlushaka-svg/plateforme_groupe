import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Layers,
  UserCog,
  MessageSquare,
  DollarSign,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

const AdminSidebar: React.FC = () => {
  const location = useLocation();

  const links = [
    { path: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
    { path: "/admin/users", label: "Utilisateurs", icon: Users },
    { path: "/admin/courses", label: "Cours", icon: BookOpen },
    { path: "/admin/categories", label: "Catégories", icon: Layers },
    { path: "/admin/instructors", label: "Instructeurs", icon: UserCog },
    { path: "/admin/comments", label: "Commentaires", icon: MessageSquare },
    { path: "/admin/finances", label: "Finances", icon: DollarSign },
    { path: "/admin/stats", label: "Statistiques", icon: BarChart3 },
    { path: "/admin/settings", label: "Paramètres", icon: Settings },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="flex-col hidden w-64 bg-white border-r shadow-sm md:flex">
      <div className="px-6 py-5 border-b">
        <h1 className="text-xl font-bold text-blue-600">Admin Panel</h1>
        <p className="text-xs text-gray-500">E-learning Management</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-2">
        {links.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
              isActive(item.path)
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t">
        <button className="flex items-center justify-center w-full text-gray-600 hover:text-red-600">
          <LogOut className="w-4 h-4 mr-2" />
          Déconnexion
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
