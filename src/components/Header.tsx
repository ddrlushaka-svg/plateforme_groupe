import React, { useState } from "react";
import { Menu, X, User, LogOut, BookOpen, UserCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import InstructorSettings from "./InstructorSettings";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, userType, logout, isAuthenticated } = useAuth();

  const isActiveLink = (path: string) => location.pathname === path;

  const getLinkClass = (path: string) =>
    isActiveLink(path)
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-600 transition-colors";

  // ✅ On masque le menu complet quand on est sur la page /connexion
  const getNavigationItems = () => {
    if (location.pathname === "/connexion") return []; // ← Rien sur la page de connexion

    if (!isAuthenticated) return [{ path: "/", label: "Accueil" }];

    const baseItems = [
      { path: "/", label: "Accueil" },
      { path: "/cours", label: "Cours" },
      { path: "/categories", label: "Catégories" },
      { path: "/instructeurs", label: "Instructeurs" },
    ];

    if (userType === "etudiant") {
      baseItems.push({ path: "/mon-apprentissage", label: "Mon apprentissage" });
    }

    baseItems.push({ path: "/a-propos", label: "À propos" });
    return baseItems;
  };

  const navigationItems = getNavigationItems();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Voulez-vous vraiment vous déconnecter ?");
    if (confirmLogout) {
      logout();
      setIsMenuOpen(false);
      navigate("/connexion");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 🔹 Logo à gauche */}
          <Link to="/" className="flex flex-col mr-12">
            <h1 className="text-2xl font-bold text-blue-600">Groupe Mazenod</h1>
            <p className="text-xs text-gray-500">Académie en ligne</p>
          </Link>

          {/* 🔹 Menu principal (desktop) — masqué sur /connexion */}
          {navigationItems.length > 0 && (
            <nav className="hidden space-x-8 md:flex">
              {navigationItems.map((item) => (
                <Link key={item.path} to={item.path} className={getLinkClass(item.path)}>
                  {item.label}
                </Link>
              ))}

              {userType === "instructeur" && isAuthenticated && (
                <Link to="/instructeur/dashboard" className={getLinkClass("/instructeur/dashboard")}>
                  Mon Dashboard
                </Link>
              )}

              {userType === "administrateur" && isAuthenticated && (
                <Link to="/admin" className={getLinkClass("/admin")}>
                  Admin
                </Link>
              )}
            </nav>
          )}

          {/* 🔹 Profil / Connexion (masqué sur /connexion) */}
          {location.pathname !== "/connexion" && (
            <div className="items-center hidden space-x-4 md:flex">
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <button onClick={() => setShowProfileModal(true)} className="relative">
                    <UserCircle className="text-gray-600 transition-colors w-7 h-7 hover:text-blue-600" />
                  </button>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{user?.nom}</p>
                    <p className="text-xs text-gray-500 capitalize">{userType}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center px-4 py-2 space-x-2 text-white transition-colors bg-red-600 rounded-lg hover:bg-red-700"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/connexion"
                  className="flex items-center px-4 py-2 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
                >
                  <User className="w-4 h-4" />
                  <span>Connexion</span>
                </Link>
              )}
            </div>
          )}

          {/* 🔹 Bouton mobile */}
          {location.pathname !== "/connexion" && (
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 transition-colors hover:text-blue-600"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 🔹 Menu mobile (masqué sur /connexion) */}
      {isMenuOpen && location.pathname !== "/connexion" && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black bg-opacity-40"
            onClick={() => setIsMenuOpen(false)}
          ></div>

          <div
            className={`fixed top-0 right-0 h-full bg-white z-50 shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.32,1.28,0.32,1)] ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            } w-4/5 sm:w-2/5 max-w-xs rounded-l-2xl`}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-xl font-bold text-blue-600">Menu</h2>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col p-6 space-y-4 text-base">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={getLinkClass(item.path)}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              {userType === "instructeur" && isAuthenticated && (
                <Link
                  to="/instructeur/dashboard"
                  className={getLinkClass("/instructeur/dashboard")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Mon Dashboard
                </Link>
              )}

              {userType === "etudiant" && isAuthenticated && (
                <Link
                  to="/mon-apprentissage"
                  className={getLinkClass("/mon-apprentissage")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <BookOpen className="inline-block w-4 h-4 mr-2 text-blue-600" />
                  Mon apprentissage
                </Link>
              )}

              {userType === "administrateur" && isAuthenticated && (
                <Link
                  to="/admin"
                  className={getLinkClass("/admin")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin
                </Link>
              )}

              <div className="pt-4 mt-4 border-t">
                {isAuthenticated ? (
                  <button
                    onClick={handleLogout}
                    className="w-full py-2 text-white transition-colors bg-red-600 rounded-lg hover:bg-red-700"
                  >
                    Déconnexion
                  </button>
                ) : (
                  <Link
                    to="/connexion"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full py-2 text-center text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
                  >
                    Connexion
                  </Link>
                )}
              </div>
            </nav>
          </div>
        </>
      )}

      {/* ✅ Popup profil (paramètres instructeur) */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="relative w-full max-w-4xl p-6 bg-white rounded-xl shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute text-gray-500 top-3 right-3 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>

            <InstructorSettings />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
