import React from 'react';
import Hero from '../components/Hero';
import PopularCourses from '../components/PopularCourses';
import Categories from '../components/Categories';
import Instructors from '../components/Instructors';
import Testimonials from '../components/Testimonials';
import Stats from '../components/Stats';
import APropos from './APropos';
import { useAuth } from '../context/AuthContext'; // ✅ Import du contexte d'authentification

const Accueil = () => {
  const { isAuthenticated, user } = useAuth(); // ✅ Récupère les infos de connexion

  return (
    <>
      {/* ✅ Si l'utilisateur n'est PAS connecté */}
      {!isAuthenticated ? (
        <>
          <Hero />  {/* Le hero d’accueil avec bouton “Commencer maintenant” */}
          <Stats />
          <PopularCourses />
          <Categories />
          <Instructors />
          <section className="pt-10">
            <APropos />
          </section>
          <Testimonials />
        </>
      ) : (
        /* ✅ Si l'utilisateur est connecté */
        <>
          <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
              <h1 className="mb-6 text-4xl font-bold text-center text-gray-900">
                Bonjour, <span className="text-blue-600">{user?.name || 'Cher utilisateur'}</span> 👋
              </h1>
              <p className="text-lg text-center text-gray-600">
                Heureux de vous revoir ! Continuez à progresser dans vos cours et découvrez les nouvelles formations ajoutées récemment.
              </p>
            </div>
          </section>

          <Stats />
          <PopularCourses />  {/* Cours recommandés ou en cours */}
          <Categories />       {/* Autres thématiques à explorer */}
          <Testimonials />     {/* Témoignages d’autres étudiants */}
        </>
      )}
    </>
  );
};

export default Accueil;
