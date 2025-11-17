import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Star, 
  Users, 
  BookOpen, 
  Award,
  MapPin,
  Globe,
  Mail,
  PlayCircle,
  Clock,
  CheckCircle
} from 'lucide-react';

// IMPORTEZ LES DONNÉES DEPUIS LE FICHIER CENTRALISÉ
import { instructors, courses, type Instructor, type Course } from '../data/instructors';

const InstructorDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const instructorId = Number(id);
  const instructor = instructors.find(inst => inst.id === instructorId);
  const navigate = useNavigate();

  if (!instructor) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h2 className="mb-2 text-2xl font-bold text-gray-700">Instructeur introuvable</h2>
          <p className="mb-6 text-gray-500">L'instructeur que vous recherchez n'existe pas.</p>
          <Link 
            to="/instructeurs" 
            className="px-6 py-3 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Retour aux instructeurs
          </Link>
        </div>
      </div>
    );
  }

  // FILTRER LES COURS PAR instructorId AU LIEU DU NOM
  const instructorCourses = courses.filter(course => course.instructorId === instructor.id);

  // Le reste de votre code reste identique...
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Bouton retour */}
      <div className="bg-white border-b">
        <div className="px-4 py-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center text-blue-600 transition-colors hover:text-blue-700"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour aux instructeurs
          </button>
        </div>
      </div>

      {/* Hero Section de l'instructeur */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col items-center space-y-8 lg:flex-row lg:items-start lg:space-y-0 lg:space-x-12">
            {/* Photo et badge vérifié */}
            <div className="relative">
              <img 
                src={instructor.image} 
                alt={instructor.name}
                className="object-cover w-48 h-48 border-8 border-white rounded-full shadow-2xl"
              />
              {instructor.verified && (
                <div className="absolute p-3 bg-green-500 border-4 border-white rounded-full shadow-lg -bottom-2 -right-2">
                  <Award className="w-6 h-6 text-white" />
                </div>
              )}
            </div>

            {/* Informations principales */}
            <div className="flex-1 text-center lg:text-left">
              <div className="mb-4">
                <span className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
                  {instructor.category}
                </span>
              </div>
              
              <h1 className="mb-2 text-4xl font-bold text-gray-900 lg:text-5xl">
                {instructor.name}
              </h1>
              
              <p className="mb-4 text-xl font-medium text-blue-600">
                {instructor.title}
              </p>

              <div className="flex items-center justify-center mb-6 space-x-1 lg:justify-start">
                <MapPin className="w-5 h-5 text-gray-500" />
                <span className="text-gray-600">{instructor.location}</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mb-6 md:grid-cols-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1 space-x-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="text-2xl font-bold text-gray-900">{instructor.rating}</span>
                  </div>
                  <p className="text-sm text-gray-500">{instructor.reviews.toLocaleString()} avis</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1 space-x-1">
                    <Users className="w-5 h-5 text-green-600" />
                    <span className="text-2xl font-bold text-gray-900">{instructor.students.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-gray-500">Étudiants</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1 space-x-1">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    <span className="text-2xl font-bold text-gray-900">{instructor.courses}</span>
                  </div>
                  <p className="text-sm text-gray-500">Cours</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1 space-x-1">
                    <Clock className="w-5 h-5 text-purple-600" />
                    <span className="text-2xl font-bold text-gray-900">{instructor.totalHours}h</span>
                  </div>
                  <p className="text-sm text-gray-500">Contenu</p>
                </div>
              </div>

              {/* Bio */}
              <p className="max-w-2xl mb-6 text-lg leading-relaxed text-gray-700">
                {instructor.fullBio || instructor.bio}
              </p>

              {/* Boutons d'action */}
              <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <button className="flex items-center justify-center px-8 py-3 space-x-2 font-semibold text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700">
                  <Mail className="w-5 h-5" />
                  <span>Contacter</span>
                </button>
                <button className="px-8 py-3 font-semibold text-gray-700 transition-colors border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:text-blue-600">
                  Suivre
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section détails */}
      <section className="py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contenu principal */}
            <div className="space-y-12 lg:col-span-2">
              {/* Spécialités */}
              <div>
                <h2 className="mb-6 text-2xl font-bold text-gray-900">Spécialités</h2>
                <div className="flex flex-wrap gap-3">
                  {instructor.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-6 py-3 font-medium text-blue-700 transition-colors bg-white border-2 border-blue-200 rounded-full hover:bg-blue-50"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cours proposés */}
              <div>
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  Cours proposés ({instructorCourses.length})
                </h2>
                {instructorCourses.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2">
                    {instructorCourses.map((course) => (
                      <Link
                        key={course.id}
                        to={`/cours/${course.id}`}
                        className="overflow-hidden transition-all duration-300 transform bg-white shadow-lg rounded-xl hover:shadow-xl hover:scale-105"
                      >
                        <div className="relative">
                          <img 
                            src={course.image} 
                            alt={course.title}
                            className="object-cover w-full h-48"
                          />
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded">
                              {instructor.category}
                            </span>
                            <span className="px-2 py-1 text-xs text-gray-600 bg-gray-100 rounded">
                              {course.level}
                            </span>
                          </div>
                          
                          <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2">
                            {course.title}
                          </h3>
                          
                          <p className="mb-4 text-sm text-gray-600 line-clamp-2">
                            {course.description}
                          </p>

                          <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span>{course.rating}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{course.students.toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="text-xl font-bold text-gray-900">${course.price}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-sm text-gray-500">
                              <Clock className="w-4 h-4" />
                              <span>{course.duration}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center bg-white rounded-xl">
                    <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-gray-500">Aucun cours disponible pour le moment</p>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky space-y-8 top-24">
                {/* Informations complémentaires */}
                <div className="p-6 bg-white shadow-lg rounded-xl">
                  <h3 className="mb-6 text-xl font-bold text-gray-900">Informations</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Award className="flex-shrink-0 w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-500">Expérience</p>
                        <p className="font-semibold text-gray-900">{instructor.experience}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Globe className="flex-shrink-0 w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-sm text-gray-500">Langues</p>
                        <p className="font-semibold text-gray-900">
                          {instructor.languages.join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <CheckCircle className="flex-shrink-0 w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-sm text-gray-500">Statut</p>
                        <p className="font-semibold text-green-600">
                          {instructor.verified ? 'Instructeur vérifié' : 'En cours de vérification'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cours le plus populaire */}
                {instructor.topCourse && (
                  <div className="p-6 text-white bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                    <h3 className="mb-2 text-lg font-bold">🏆 Cours populaire</h3>
                    <p className="mb-3 font-medium">{instructor.topCourse}</p>
                    <div className="flex items-center space-x-1 text-sm text-blue-100">
                      <Users className="w-4 h-4" />
                      <span>{instructor.topCourseStudents.toLocaleString()} étudiants</span>
                    </div>
                  </div>
                )}

                {/* Stats supplémentaires */}
                <div className="p-6 bg-white shadow-lg rounded-xl">
                  <h3 className="mb-6 text-xl font-bold text-gray-900">Statistiques</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Taux de satisfaction</span>
                      <span className="font-bold text-green-600">{Math.round(instructor.rating * 20)}%</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Heures de contenu</span>
                      <span className="font-bold text-blue-600">{instructor.totalHours}h</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Nombre d'avis</span>
                      <span className="font-bold text-purple-600">{instructor.reviews.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InstructorDetail;