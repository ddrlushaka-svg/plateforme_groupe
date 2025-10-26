import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Lock, X } from 'lucide-react';

const Connexion = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false); // ✅ État pour ouvrir le modal d’inscription

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/cours');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1000));
    const success = login(email, password);
    
    if (success) {
      navigate('/cours');
    } else {
      setError('Email ou mot de passe incorrect');
    }
    setLoading(false);
  };

  const fillCredentials = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-12 bg-gradient-to-br from-blue-50 to-indigo-100 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="p-8 bg-white shadow-xl rounded-2xl">
          {/* En-tête */}
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Connexion</h2>
            <p className="mt-2 text-gray-600">Accédez à votre espace d'apprentissage</p>
          </div>

          {/* Comptes de démonstration */}
          <div className="p-4 mb-6 rounded-lg bg-blue-50">
            <h3 className="mb-3 font-semibold text-blue-800">Comptes de démonstration :</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between p-2 bg-white rounded">
                <div className="text-blue-700">
                  <strong>Étudiant :</strong> etudiant@test.com / 123456
                </div>
                <button
                  onClick={() => fillCredentials('etudiant@test.com', '123456')}
                  className="px-2 py-1 text-xs text-white bg-blue-600 rounded hover:bg-blue-700"
                >
                  Utiliser
                </button>
              </div>
              <div className="flex items-center justify-between p-2 bg-white rounded">
                <div className="text-blue-700">
                  <strong>Instructeur :</strong> instructeur@test.com / instructor123
                </div>
                <button
                  onClick={() => fillCredentials('instructeur@test.com', 'instructor123')}
                  className="px-2 py-1 text-xs text-white bg-green-600 rounded hover:bg-green-700"
                >
                  Utiliser
                </button>
              </div>
              <div className="flex items-center justify-between p-2 bg-white rounded">
                <div className="text-blue-700">
                  <strong>Admin :</strong> admin@test.com / admin123
                </div>
                <button
                  onClick={() => fillCredentials('admin@test.com', 'admin123')}
                  className="px-2 py-1 text-xs text-white bg-purple-600 rounded hover:bg-purple-700"
                >
                  Utiliser
                </button>
              </div>
            </div>
          </div>

          {/* Formulaire de connexion */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
                Adresse email
              </label>
              <div className="relative">
                <User className="absolute w-5 h-5 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute w-5 h-5 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-3 pl-10 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre mot de passe"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute text-gray-400 transform -translate-y-1/2 right-3 top-1/2 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 border border-red-200 rounded-lg bg-red-50">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex justify-center w-full px-4 py-3 text-white transition-all bg-blue-600 border border-transparent rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 border-b-2 border-white rounded-full animate-spin"></div>
                  Connexion...
                </div>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          {/* Lien Créer un compte */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Pas encore de compte ? 
              <button
                onClick={() => setShowSignupModal(true)} // ✅ ouvre le modal
                className="ml-1 font-medium text-blue-600 hover:text-blue-500"
              >
                Créer un compte
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* 🌟 Modal d'inscription intégré */}
      {showSignupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative w-full max-w-md p-8 bg-white rounded-lg shadow-2xl">
            <button
              onClick={() => setShowSignupModal(false)}
              className="absolute text-gray-500 top-3 right-3 hover:text-gray-800"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">
              Créez votre compte
            </h2>

            <form className="space-y-4">
              <div>
                <label className="block mb-1 text-gray-700">Nom complet</label>
                <input
                  type="text"
                  placeholder="Entrez votre nom"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-700">Adresse e-mail</label>
                <input
                  type="email"
                  placeholder="Entrez votre email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-700">Créer un mot de passe</label>
                <input
                  type="password"
                  placeholder="Mot de passe"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-700">Confirmer le mot de passe</label>
                <input
                  type="password"
                  placeholder="Confirmez le mot de passe"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 font-semibold text-white transition-all bg-blue-600 rounded-md hover:bg-blue-700"
              >
                S’inscrire
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Connexion;
