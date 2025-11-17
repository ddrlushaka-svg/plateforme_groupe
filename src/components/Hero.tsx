import React, { useState, useEffect } from "react";
import { Star, Users, BookOpen, X } from "lucide-react";
import didier1 from "./image/didier.jpeg";
import didier2 from "./image/glo.jpeg";
import didier3 from "./image/lucie.jpeg";





const Hero = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [currentImage, setCurrentImage] = useState(0);

  const images = [didier1, didier2, didier3];

  // 🕒 Changement d'image toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); // toutes les 5 secondes
    return () => clearInterval(interval);
  }, []);




  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* --- Colonne gauche --- */}
          <div className="space-y-8">
            <div className="space-y-6 text-center lg:text-left">
              <h1 className="text-4xl font-bold leading-tight text-gray-900 lg:text-6xl">
                Apprenez avec les
                <span className="text-blue-600"> meilleurs experts</span>
              </h1>
              <p className="text-xl leading-relaxed text-gray-600">
                Développez vos compétences avec plus de 10,000 cours en ligne
                dispensés par des instructeurs certifiés du monde entier.
              </p>

              <div className="flex justify-center pt-4 lg:justify-start">
                <button
                  onClick={() => setShowForm(true)}
                  className="px-8 py-4 font-semibold text-white transition-all duration-200 transform bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105"
                >
                  Commencer maintenant
                </button>
              </div>
            </div>

            {/* --- Statistiques --- */}
            <div className="flex items-center justify-center pt-6 space-x-8 lg:justify-start">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-gray-600">50,000+ étudiants</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-green-600" />
                <span className="text-gray-600">10,000+ cours</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="text-gray-600">4.8/5 étoiles</span>
              </div>
            </div>
          </div>

          {/* --- Colonne droite : image avec diaporama fluide --- */}
          <div className="relative">
            <div className="p-8 overflow-hidden bg-white shadow-2xl rounded-2xl">
              <div className="relative w-full overflow-hidden rounded-lg h-80">
                {images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Slide ${i + 1}`}
                    className={`absolute top-0 left-0 w-full h-80 object-cover rounded-lg transition-transform duration-[1000ms] ease-in-out ${
                      i === currentImage
                        ? "translate-x-0 opacity-100 z-10"
                        : "translate-x-full opacity-0 z-0"
                    }`}
                  />
                ))}
              </div>

              <div className="absolute px-4 py-2 font-semibold text-white bg-orange-400 rounded-full shadow-lg -top-4 -right-4">
                Nouveau !
              </div>
            </div>

            {/* --- Éléments décoratifs --- */}
            <div className="absolute p-4 bg-white rounded-lg shadow-lg -bottom-4 -left-4 animate-pulse">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
                  <BookOpen className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">12 nouveaux cours</p>
                  <p className="text-sm text-gray-500">Cette semaine</p>
                </div>
              </div>
            </div>

            <div className="absolute p-4 text-white bg-blue-600 rounded-lg shadow-lg -top-4 -left-8 animate-bounce">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-semibold">4.9★</span>
              </div>
              <p className="text-sm opacity-90">Excellente qualité</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- Formulaire modal --- */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative w-full max-w-md p-8 bg-white rounded-lg shadow-2xl">
            <button
              onClick={() => setShowForm(false)}
              className="absolute text-gray-500 top-3 right-3 hover:text-gray-800"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">
              Créez votre compte
            </h2>

           <form  className="space-y-4"  method="POST"
action="http://localhost/exercice/backend/register.php">
             <div>
<label className="block mb-1">Nom complet</label>
<input name="name" type="text" required className="w-full border p-2 rounded" />
</div>


<div>
<label className="block mb-1">E-mail</label>
<input name="email" type="email" required className="w-full border p-2 rounded" />
</div>


<div>
<label className="block mb-1">Mot de passe</label>
<input name="password" type="password" required className="w-full border p-2 rounded" />
</div>


<div>
<label className="block mb-1">Confirmer mot de passe</label>
<input name="confirmPassword" type="password" required className="w-full border p-2 rounded" />
</div>

              <button
                type="submit"
                className="w-full py-3 font-semibold text-white transition-all duration-200 bg-blue-600 rounded-md hover:bg-blue-700"
              >
                S’inscrire
              </button>
            </form>

            {message && (
              <p className="mt-4 text-sm text-center text-gray-700">{message}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;