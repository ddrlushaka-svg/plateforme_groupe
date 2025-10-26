import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Instructeurs from "./pages/Instructeurs";
import InstructorDetail from "./pages/InstructorDetail";
import InstructorDashboard from "./pages/instructeur/InstructorDashboard";



// 🌍 Pages principales
import Accueil from "./pages/Accueil";
import Connexion from "./pages/Connexion";
import Cours from "./pages/Cours";
import Categories from "./pages/Categories";
import APropos from "./pages/APropos";
import MonApprentissage from "./pages/MonApprentissage";

// 🧭 Pages Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import DashboardOverview from "./pages/admin/DashboardOverview";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCourses from "./pages/admin/AdminCourses";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminInstructors from "./pages/admin/AdminInstructors";
import AdminComments from "./pages/admin/AdminComments";
import AdminFinances from "./pages/admin/AdminFinances";
import AdminStats from "./pages/admin/AdminStats";
import AdminSettings from "./pages/admin/AdminSettings";
import CourseDetail from "./pages/CourseDetail";
import DevenirInstructeur from "./pages/DevenirInstructeur";
import CategoryCourses from "./pages/CategoryCourses";

function App() {
  const location = useLocation();

  // 🔹 Liste des pages sans footer (mais header présent)
  const noFooterRoutes = ["/connexion"];
  const hideFooter = noFooterRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-white">
      {/* ✅ Header toujours visible */}
      <Header />

      <main>
        <Routes>
          {/* 🌍 Pages publiques */}
          <Route path="/" element={<Accueil />} />
          <Route path="/connexion" element={<Connexion />} />

          {/* 🎓 Espace étudiant */}
          <Route
            path="/mon-apprentissage"
            element={
              <ProtectedRoute allowedUserTypes={["etudiant"]}>
                <MonApprentissage />
              </ProtectedRoute>
            }
          />

          {/* 👨‍🏫 Instructeurs */}
          <Route path="/instructeurs" element={<Instructeurs />} />
          <Route path="/instructeurs/:id" element={<InstructorDetail />} />

          {/* 📘 Cours */}
          <Route path="/cours/:id" element={<CourseDetail />} />
          <Route
            path="/cours"
            element={
              <ProtectedRoute
                allowedUserTypes={["etudiant", "instructeur", "administrateur"]}
              >
                <Cours />
              </ProtectedRoute>
            }
          />
<Route
  path="/instructeur/dashboard"
  element={
    <ProtectedRoute allowedUserTypes={["instructeur"]}>
      <InstructorDashboard />
    </ProtectedRoute>
  }
/>


          {/* 📂 Catégories */}
          <Route
            path="/categories"
            element={
              <ProtectedRoute
                allowedUserTypes={["etudiant", "instructeur", "administrateur"]}
              >
                <Categories />
              </ProtectedRoute>
            }
          />
          <Route path="/categories/:categoryName" element={<CategoryCourses />} />

          {/* 🧑‍🏫 Devenir instructeur */}
          <Route path="/devenir-instructeur" element={<DevenirInstructeur />} />

          {/* ℹ️ À propos */}
          <Route
            path="/a-propos"
            element={
              <ProtectedRoute
                allowedUserTypes={["etudiant", "instructeur", "administrateur"]}
              >
                <APropos />
              </ProtectedRoute>
            }
          />

          {/* ⚙️ Espace Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedUserTypes={["administrateur"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            {/* ✅ Page d’accueil du tableau de bord */}
            <Route index element={<DashboardOverview />} />

            {/* ✅ Sous-pages admin */}
            <Route path="users" element={<AdminUsers />} />
            <Route path="courses" element={<AdminCourses />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="instructors" element={<AdminInstructors />} />
            <Route path="comments" element={<AdminComments />} />
            <Route path="finances" element={<AdminFinances />} />
            <Route path="stats" element={<AdminStats />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </main>

      {/* ✅ Cache le footer sur les pages spécifiques */}
      {!hideFooter && <Footer />}
    </div>
  );
}

export default App;
