import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowLeft, BookOpen, BarChart3, User, Plus, Eye, Edit, Trash2,
  Users, Star, DollarSign, Settings, Save, X, Clock, Upload, PlayCircle
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  price: number;
  image: string;
  video?: string;
  status: 'draft' | 'published' | 'under_review';
  students: number;
  rating: number;
  createdAt: string;
  duration: string;
}

interface CourseFormData {
  title: string;
  description: string;
  category: string;
  level: string;
  price: number;
  duration: string;
  image: string;
  video: string;
}

const InstructorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('mesCours');
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
const [showStudentsModal, setShowStudentsModal] = useState(false);
const [paymentMethod, setPaymentMethod] = useState<string>('');
const [paymentValue, setPaymentValue] = useState<string>('');

  const [courses, setCourses] = useState<Course[]>([
    {
      id: '1',
      title: 'React JS pour Débutants',
      description: 'Apprenez à créer des applications web modernes avec React.',
      category: 'Développement Web',
      level: 'Débutant',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300',
      video: 'https://www.w3schools.com/html/mov_bbb.mp4',
      status: 'published',
      students: 120,
      rating: 4.7,
      createdAt: '2024-01-10',
      duration: '12h',
    },
    {
      id: '2',
      title: 'Node.js et Express',
      description: 'Créez des APIs robustes et performantes en JavaScript côté serveur.',
      category: 'Backend',
      level: 'Intermédiaire',
      price: 65.99,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300',
      video: 'https://www.w3schools.com/html/mov_bbb.mp4',
      status: 'under_review',
      students: 89,
      rating: 4.6,
      createdAt: '2024-03-05',
      duration: '15h',
    },
  ]);

  const [courseForm, setCourseForm] = useState<CourseFormData>({
    title: '',
    description: '',
    category: '',
    level: '',
    price: 0,
    duration: '',
    image: '',
    video: '',
  });

  const categories = [
    'Développement Web', 'Backend', 'Mobile', 'Data Science', 'Design',
    'Marketing', 'Business', 'Langues'
  ];
  const levels = ['Débutant', 'Intermédiaire', 'Avancé', 'Expert'];

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCourseForm(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) || 0 : value }));
  };

  const handleSubmitNewCourse = (e: React.FormEvent) => {
    e.preventDefault();
    const newCourse: Course = {
      id: Date.now().toString(),
      ...courseForm,
      status: 'draft',
      students: 0,
      rating: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCourses([newCourse, ...courses]);
    setShowCourseForm(false);
    setCourseForm({
      title: '', description: '', category: '', level: '', price: 0,
      duration: '', image: '', video: ''
    });
  };

  const handleEditCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCourse) return;
    setCourses(prev =>
      prev.map(c => (c.id === editCourse.id ? editCourse : c))
    );
    setEditCourse(null);
  };

  const handleDelete = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const getStatusBadge = (status: Course['status']) => {
    const statusConfig = {
      published: 'bg-green-100 text-green-800',
      under_review: 'bg-yellow-100 text-yellow-800',
      draft: 'bg-gray-100 text-gray-800'
    };
    const text = status === 'published' ? 'Publié' : status === 'under_review' ? 'En révision' : 'Brouillon';
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[status]}`}>{text}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
          <div className="flex items-center space-x-4">
            <Link to="/cours" className="text-gray-500 hover:text-gray-700">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Interface Instructeur</h1>
              <p className="text-gray-600">Gérez vos cours et vos vidéos</p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex flex-col gap-8 px-6 py-8 mx-auto max-w-7xl lg:flex-row">
        {/* Sidebar */}
        <div className="p-6 bg-white shadow-sm lg:w-64 rounded-xl">
          <nav className="space-y-2">
            {[
              { key: 'mesCours', label: 'Mes cours', icon: BookOpen },
              { key: 'statistiques', label: 'Statistiques', icon: BarChart3 },
              { key: 'parametres', label: 'Paramètres', icon: Settings },
            ].map(item => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === item.key ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Mes cours */}
        <div className="flex-1">
          {activeTab === 'mesCours' && (
            <div className="bg-white shadow-sm rounded-xl">
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <h2 className="text-xl font-semibold text-gray-900">Mes cours</h2>
                <button
                  onClick={() => setShowCourseForm(true)}
                  className="flex items-center px-4 py-2 space-x-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" /> <span>Nouveau cours</span>
                </button>
              </div>

              <div className="p-6 space-y-4">
                {courses.map(course => (
                  <div key={course.id} className="flex items-center p-4 border rounded-lg hover:shadow-sm">
                    <img src={course.image} alt="" className="object-cover w-16 h-16 rounded-lg" />
                    <div className="flex-1 ml-4">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">{course.title}</h3>
                        {getStatusBadge(course.status)}
                      </div>
                      <p className="text-sm text-gray-600">{course.category} • {course.level}</p>
                      <p className="text-xs text-gray-500">
                        {course.students} étudiants • {course.duration} • ${course.price}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button onClick={() => setSelectedCourse(course)} className="p-2 text-gray-500 hover:text-blue-600"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => setEditCourse(course)} className="p-2 text-gray-500 hover:text-green-600"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(course.id)} className="p-2 text-gray-500 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
{/* Statistiques */}
{activeTab === 'statistiques' && (
  <div className="space-y-10">
    {/* État pour le modal étudiant */}
    {/* (place cette ligne en haut du composant principal si tu veux la rendre globale) */}
    {/* const [showStudentsModal, setShowStudentsModal] = useState(false); */}

    {/* En-tête */}
    <div>
      <h2 className="mb-2 text-2xl font-bold text-gray-900">Statistiques générales</h2>
      <p className="text-gray-600">Analyse de vos performances pédagogiques et de votre audience</p>
    </div>

    {/* Indicateurs clés */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
        <p className="text-sm text-gray-500">Cours publiés</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">
          {courses.filter(c => c.status === 'published').length}
        </p>
      </div>

      {/* Bloc Étudiants avec bouton modal */}
      <div className="flex flex-col justify-between p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
        <div>
          <p className="text-sm text-gray-500">Étudiants inscrits</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {courses.reduce((sum, c) => sum + c.students, 0)}
          </p>
        </div>
        <button
          onClick={() => setShowStudentsModal(true)}
          className="flex items-center justify-start mt-3 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Voir la liste →
        </button>
      </div>

      <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
        <p className="text-sm text-gray-500">Note moyenne</p>
        <p className="mt-1 text-2xl font-bold text-yellow-500">
          {(
            courses.reduce((sum, c) => sum + c.rating, 0) /
            (courses.filter(c => c.rating > 0).length || 1)
          ).toFixed(1)}
        </p>
      </div>

      <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-xl">
        <p className="text-sm text-gray-500">Revenus estimés</p>
        <p className="mt-1 text-2xl font-bold text-green-600">
          ${courses.reduce((sum, c) => sum + c.students * c.price * 0.7, 0).toFixed(2)}
        </p>
      </div>
    </div>

    {/* Graphique simplifié */}
    <div className="p-6 bg-white shadow-sm rounded-xl">
      <h3 className="mb-4 text-lg font-semibold">Revenus mensuels estimés</h3>
      {[
        { mois: 'Janvier', revenu: 320 },
        { mois: 'Février', revenu: 480 },
        { mois: 'Mars', revenu: 650 },
        { mois: 'Avril', revenu: 720 },
      ].map(item => (
        <div key={item.mois} className="mb-3">
          <div className="flex justify-between mb-1 text-sm text-gray-600">
            <span>{item.mois}</span>
            <span>${item.revenu}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full">
            <div
              className="h-2 bg-blue-600 rounded-full"
              style={{ width: `${(item.revenu / 900) * 100}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>

    {/* Tableau de performance par cours */}
    <div className="p-6 bg-white shadow-sm rounded-xl">
      <h3 className="mb-4 text-lg font-semibold">Performance par cours</h3>
      <table className="min-w-full overflow-hidden border border-gray-200 rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Cours</th>
            <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Étudiants</th>
            <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Note</th>
            <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Revenus</th>
          </tr>
        </thead>
        <tbody>
          {courses.length > 0 ? (
            courses.map(course => (
              <tr key={course.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{course.title}</td>
                <td className="px-4 py-2">{course.students}</td>
                <td className="px-4 py-2 font-medium text-yellow-600">{course.rating}</td>
                <td className="px-4 py-2 font-semibold text-green-600">
                  ${(course.students * course.price * 0.7).toFixed(2)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="py-6 italic text-center text-gray-500">
                Aucun cours disponible pour le moment
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* Citation */}
    <div className="mt-6 text-sm italic text-center text-gray-500">
      “Chaque étudiant formé est une graine de succès que vous semez dans le futur.”
    </div>

    {/* 🌟 Modal Liste des Étudiants */}
    {showStudentsModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60">
        <div className="relative w-full max-w-3xl p-6 bg-white shadow-2xl rounded-2xl animate-fadeIn">
          <button
            onClick={() => setShowStudentsModal(false)}
            className="absolute text-gray-500 top-3 right-3 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="flex items-center gap-2 mb-4 text-2xl font-bold text-gray-900">
            👩‍🎓 Liste des étudiants inscrits
          </h2>
          <p className="mb-6 text-sm text-gray-500">
            Voici tous les étudiants actuellement inscrits à vos cours.
          </p>

          <div className="overflow-y-auto max-h-[60vh] border border-gray-100 rounded-xl">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Nom</th>
                  <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Cours suivi</th>
                  <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Progression</th>
                  <th className="px-4 py-2 text-sm font-medium text-left text-gray-600">Date d'inscription</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {[
                  { id: 1, nom: 'Sarah Ilunga', cours: 'React JS pour Débutants', progression: 92, date: '2024-05-03' },
                  { id: 2, nom: 'Patrick Mwila', cours: 'Node.js et Express', progression: 75, date: '2024-06-10' },
                  { id: 3, nom: 'Elie Tshibola', cours: 'React JS pour Débutants', progression: 58, date: '2024-07-18' },
                  { id: 4, nom: 'Diane Kalubi', cours: 'Node.js et Express', progression: 33, date: '2024-08-25' },
                ].map(etudiant => (
                  <tr key={etudiant.id} className="transition-colors hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium text-gray-800">{etudiant.nom}</td>
                    <td className="px-4 py-2 text-gray-700">{etudiant.cours}</td>
                    <td className="px-4 py-2">
                      <div className="w-full bg-gray-100 rounded-full h-2.5 mb-1">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{ width: `${etudiant.progression}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">{etudiant.progression}%</span>
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">{etudiant.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={() => setShowStudentsModal(false)}
              className="px-6 py-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
)}

{activeTab === 'parametres' && (
  <div className="space-y-8">
    <div className="p-6 bg-white shadow-sm rounded-xl">
      <h2 className="mb-6 text-2xl font-semibold text-gray-900">Paramètres du compte instructeur</h2>

      {/* Photo de profil */}
      <div className="flex items-center mb-8 space-x-6">
        <div className="relative">
          <img
            src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=150"
            alt="Profil instructeur"
            className="object-cover w-24 h-24 border-4 border-blue-100 rounded-full"
          />
          <label className="absolute bottom-0 right-0 p-2 text-white transition-colors bg-blue-600 rounded-full cursor-pointer hover:bg-blue-700">
            <Upload className="w-4 h-4" />
            <input type="file" className="hidden" accept="image/*" />
          </label>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Jean-Pierre Mukendi</h3>
          <p className="text-sm text-gray-500">Instructeur Expert • Kinshasa, RDC</p>
        </div>
      </div>

      {/* Informations personnelles */}
      <form className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Nom complet</label>
            <input
              type="text"
              defaultValue="Jean-Pierre Mukendi"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Adresse e-mail</label>
            <input
              type="email"
              defaultValue="jean.mukendi@email.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Numéro de téléphone</label>
            <input
              type="tel"
              defaultValue="+243 970 000 123"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Ville / Pays</label>
            <input
              type="text"
              defaultValue="Kinshasa, RDC"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Informations professionnelles */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Bio professionnelle</label>
          <textarea
            rows={4}
            defaultValue="Développeur full-stack passionné par l’enseignement. J’aide les étudiants à maîtriser React et Node.js à travers des projets concrets et une pédagogie pratique."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Mot de passe */}
        <div className="pt-6 mt-8 border-t">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Sécurité du compte</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Ancien mot de passe</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Nouveau mot de passe</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

      {/* Paiement */}
<div className="pt-6 mt-8 border-t">
  <h3 className="mb-4 text-lg font-semibold text-gray-900">Méthode de paiement</h3>

  {/* Sélection du moyen de paiement */}
  <div className="p-6 space-y-4 border border-gray-200 rounded-lg bg-gray-50">
    <p className="mb-2 text-sm text-gray-600">Choisissez votre méthode préférée :</p>

    {/* Sélecteur */}
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {[
        { key: 'paypal', label: 'PayPal', color: 'text-blue-600', icon: '💳' },
        { key: 'orangemoney', label: 'Orange Money', color: 'text-orange-500', icon: '🟧' },
        { key: 'mpesa', label: 'M-Pesa', color: 'text-green-600', icon: '💚' },
        { key: 'airtelmoney', label: 'Airtel Money', color: 'text-red-500', icon: '❤️' },
      ].map(option => (
        <button
          key={option.key}
          type="button"
          onClick={() => setPaymentMethod(option.key)}
          className={`flex items-center justify-center border rounded-lg py-3 px-4 font-medium transition-all ${
            paymentMethod === option.key
              ? 'bg-blue-50 border-blue-500 text-blue-700'
              : 'border-gray-300 hover:bg-gray-100 text-gray-700'
          }`}
        >
          <span className={`mr-2 ${option.color}`}>{option.icon}</span>
          {option.label}
        </button>
      ))}
    </div>

    {/* Champ dynamique selon la méthode */}
    <div className="mt-6">
      {paymentMethod === 'paypal' && (
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Adresse PayPal
          </label>
          <input
            type="email"
            placeholder="ex: moncompte@paypal.com"
            value={paymentValue}
            onChange={(e) => setPaymentValue(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {['orangemoney', 'mpesa', 'airtelmoney'].includes(paymentMethod) && (
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Numéro du compte mobile
          </label>
          <input
            type="tel"
            placeholder="+243 ..."
            value={paymentValue}
            onChange={(e) => setPaymentValue(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {!paymentMethod && (
        <p className="text-sm italic text-gray-500">
          Sélectionnez un mode de paiement pour renseigner vos informations.
        </p>
      )}
    </div>
  </div>
</div>

        {/* Boutons d'action */}
        <div className="flex justify-end pt-6 mt-8 space-x-4 border-t">
          <button
            type="button"
            className="px-6 py-3 text-gray-700 transition-colors border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="flex items-center px-6 py-3 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Save className="w-4 h-4" />
            <span>Enregistrer les modifications</span>
          </button>
        </div>
      </form>
    </div>
  </div>
)}

      {/* ✅ Modal Nouveau Cours */}
      {showCourseForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            <button onClick={() => setShowCourseForm(false)} className="absolute text-gray-600 top-3 right-3 hover:text-gray-900"><X className="w-5 h-5" /></button>
            <div className="p-6">
              <h2 className="mb-4 text-xl font-semibold">Créer un nouveau cours</h2>
              <form onSubmit={handleSubmitNewCourse} className="space-y-4">
                <input type="text" name="title" placeholder="Titre du cours" value={courseForm.title} onChange={handleFormChange} className="w-full px-3 py-2 border rounded-lg" required />
                <textarea name="description" placeholder="Description" value={courseForm.description} onChange={handleFormChange} className="w-full px-3 py-2 border rounded-lg" required />
                <div className="grid grid-cols-2 gap-4">
                  <select name="category" value={courseForm.category} onChange={handleFormChange} className="px-3 py-2 border rounded-lg" required>
                    <option value="">Catégorie</option>
                    {categories.map(cat => <option key={cat}>{cat}</option>)}
                  </select>
                  <select name="level" value={courseForm.level} onChange={handleFormChange} className="px-3 py-2 border rounded-lg" required>
                    <option value="">Niveau</option>
                    {levels.map(level => <option key={level}>{level}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" name="price" placeholder="Prix (USD)" value={courseForm.price || ''} onChange={handleFormChange} className="px-3 py-2 border rounded-lg" required />
                  <input type="text" name="duration" placeholder="Durée (ex: 12h)" value={courseForm.duration} onChange={handleFormChange} className="px-3 py-2 border rounded-lg" required />
                </div>
                <input type="url" name="image" placeholder="URL de l'image" value={courseForm.image} onChange={handleFormChange} className="w-full px-3 py-2 border rounded-lg" />
                <input type="url" name="video" placeholder="URL de la vidéo (optionnel)" value={courseForm.video} onChange={handleFormChange} className="w-full px-3 py-2 border rounded-lg" />
                <button type="submit" className="flex items-center px-6 py-2 space-x-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"><Save className="w-4 h-4" /><span>Créer le cours</span></button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Modal Voir Cours */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60">
          <div className="relative w-full max-w-3xl p-6 bg-white shadow-xl rounded-xl">
            <button onClick={() => setSelectedCourse(null)} className="absolute text-gray-600 top-3 right-3 hover:text-gray-900"><X className="w-5 h-5" /></button>
            <h2 className="mb-3 text-2xl font-bold">{selectedCourse.title}</h2>
            <video controls src={selectedCourse.video} className="w-full mb-4 rounded-lg" />
            <p className="mb-2 text-gray-700">{selectedCourse.description}</p>
            <p className="text-sm text-gray-500">{selectedCourse.category} • {selectedCourse.level} • {selectedCourse.duration}</p>
          </div>
        </div>
      )}

{/* ✅ Modal Nouveau Cours (avec upload vidéo) */}
{showCourseForm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
    <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
      <button
        onClick={() => setShowCourseForm(false)}
        className="absolute text-gray-600 top-3 right-3 hover:text-gray-900"
      >
        <X className="w-5 h-5" />
      </button>
      <div className="p-6">
        <h2 className="mb-4 text-xl font-semibold">Créer un nouveau cours</h2>

        <form onSubmit={handleSubmitNewCourse} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Titre du cours"
            value={courseForm.title}
            onChange={handleFormChange}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={courseForm.description}
            onChange={handleFormChange}
            className="w-full px-3 py-2 border rounded-lg"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <select
              name="category"
              value={courseForm.category}
              onChange={handleFormChange}
              className="px-3 py-2 border rounded-lg"
              required
            >
              <option value="">Catégorie</option>
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>

            <select
              name="level"
              value={courseForm.level}
              onChange={handleFormChange}
              className="px-3 py-2 border rounded-lg"
              required
            >
              <option value="">Niveau</option>
              {levels.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              name="price"
              placeholder="Prix (USD)"
              value={courseForm.price || ""}
              onChange={handleFormChange}
              className="px-3 py-2 border rounded-lg"
              required
            />
            <input
              type="text"
              name="duration"
              placeholder="Durée (ex: 12h)"
              value={courseForm.duration}
              onChange={handleFormChange}
              className="px-3 py-2 border rounded-lg"
              required
            />
          </div>

          {/* ✅ Upload image */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Image du cours
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const imageUrl = URL.createObjectURL(file);
                  setCourseForm((prev) => ({ ...prev, image: imageUrl }));
                }
              }}
              className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer file:py-2 file:px-4 file:mr-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          {/* ✅ Upload vidéo */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Vidéo de présentation (optionnelle)
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const videoUrl = URL.createObjectURL(file);
                  setCourseForm((prev) => ({ ...prev, video: videoUrl }));
                }
              }}
              className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer file:py-2 file:px-4 file:mr-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />

            {/* ✅ Preview vidéo si chargée */}
            {courseForm.video && (
              <div className="mt-3">
                <video
                  controls
                  src={courseForm.video}
                  className="w-full rounded-lg border border-gray-200"
                />
              </div>
            )}
          </div>

          {/* ✅ Bouton enregistrer */}
          <button
            type="submit"
            className="flex items-center px-6 py-2 space-x-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Save className="w-4 h-4" />
            <span>Créer le cours</span>
          </button>
        </form>
      </div>
    </div>
  </div>
)}




            {/* ✅ Modal Modifier Cours (avec upload image & vidéo) */}
{editCourse && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
    <div className="relative w-full max-w-2xl bg-white shadow-xl rounded-xl overflow-y-auto max-h-[90vh]">
      <button
        onClick={() => setEditCourse(null)}
        className="absolute text-gray-600 top-3 right-3 hover:text-gray-900"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="p-6">
        <h2 className="mb-4 text-xl font-semibold">Modifier le cours</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setCourses((prev) =>
              prev.map((c) => (c.id === editCourse.id ? editCourse : c))
            );
            setEditCourse(null);
          }}
          className="space-y-4"
        >
          {/* Titre */}
          <input
            type="text"
            value={editCourse.title}
            onChange={(e) =>
              setEditCourse({ ...editCourse, title: e.target.value })
            }
            className="w-full px-3 py-2 border rounded-lg"
            required
          />

          {/* Description */}
          <textarea
            value={editCourse.description}
            onChange={(e) =>
              setEditCourse({ ...editCourse, description: e.target.value })
            }
            className="w-full px-3 py-2 border rounded-lg"
            rows={3}
            required
          />

          {/* Upload image */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Image du cours
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const imageUrl = URL.createObjectURL(file);
                  setEditCourse({ ...editCourse, image: imageUrl });
                }
              }}
              className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer file:py-2 file:px-4 file:mr-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {editCourse.image && (
              <img
                src={editCourse.image}
                alt="Aperçu du cours"
                className="mt-3 rounded-lg border w-full max-h-48 object-cover"
              />
            )}
          </div>

          {/* Upload vidéo */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Vidéo de présentation
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const videoUrl = URL.createObjectURL(file);
                  setEditCourse({ ...editCourse, video: videoUrl });
                }
              }}
              className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer file:py-2 file:px-4 file:mr-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {editCourse.video && (
              <video
                controls
                src={editCourse.video}
                className="mt-3 w-full rounded-lg border border-gray-200"
              />
            )}
          </div>

          {/* Infos principales */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Catégorie"
              value={editCourse.category}
              onChange={(e) =>
                setEditCourse({ ...editCourse, category: e.target.value })
              }
              className="px-3 py-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Niveau"
              value={editCourse.level}
              onChange={(e) =>
                setEditCourse({ ...editCourse, level: e.target.value })
              }
              className="px-3 py-2 border rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="Prix"
              value={editCourse.price}
              onChange={(e) =>
                setEditCourse({
                  ...editCourse,
                  price: parseFloat(e.target.value) || 0,
                })
              }
              className="px-3 py-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Durée"
              value={editCourse.duration}
              onChange={(e) =>
                setEditCourse({ ...editCourse, duration: e.target.value })
              }
              className="px-3 py-2 border rounded-lg"
            />
          </div>

          {/* Boutons */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setEditCourse(null)}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex items-center px-6 py-2 space-x-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default InstructorDashboard;
