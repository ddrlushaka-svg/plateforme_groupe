import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Users, Clock, ArrowLeft } from 'lucide-react';
import didierImg from '../components/image/didier.jpeg';
import jonathanImg from '../components/image/jona.jpeg';
import lucieImg from '../components/image/lucie.jpeg';

const allCourses = [
  {
    slug: 'react-avance-et-hooks',
    title: 'React Avancé et Hooks',
    instructor: 'Didier Lushaka',
    image: didierImg,
    category: 'Développement',
    duration: '12h',
    rating: 4.9,
    students: 1840,
    level: 'Avancé',
    description: 'Apprenez les hooks, la gestion d’état avancée et les bonnes pratiques React modernes.'
  },
  {
    slug: 'nodejs-api-development',
    title: 'Node.js API Development',
    instructor: 'Didier Lushaka',
    image: didierImg,
    category: 'Développement',
    duration: '10h',
    rating: 4.8,
    students: 1540,
    level: 'Intermédiaire',
    description: 'Créez des API sécurisées et performantes avec Node.js et Express.'
  },
  {
    slug: 'machine-learning-avec-python',
    title: 'Machine Learning avec Python',
    instructor: 'Jonathan Wakom',
    image: jonathanImg,
    category: 'Data Science',
    duration: '9h',
    rating: 4.8,
    students: 1560,
    level: 'Intermédiaire',
    description: 'Découvrez les fondamentaux du machine learning avec Python et Scikit-Learn.'
  },
  {
    slug: 'ux-ui-design',
    title: 'UX/UI Design',
    instructor: 'Lucie Migabo',
    image: lucieImg,
    category: 'Design',
    duration: '8h',
    rating: 4.7,
    students: 1200,
    level: 'Débutant',
    description: 'Apprenez à créer des interfaces modernes et ergonomiques avec Figma et Adobe XD.'
  }
];

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = allCourses.find((c) => c.slug === id);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">Cours introuvable 😔</h1>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Retour
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl px-4 py-16 mx-auto sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center mb-6 text-blue-600 hover:text-blue-800"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> Retour aux cours
      </button>

      <div className="grid items-start gap-10 md:grid-cols-2">
        <img
          src={course.image}
          alt={course.title}
          className="object-cover w-full shadow-md h-72 rounded-2xl"
        />

        <div>
          <h1 className="mb-3 text-3xl font-bold text-gray-900">{course.title}</h1>
          <p className="mb-2 font-semibold text-blue-600">{course.category}</p>
          <p className="mb-4 text-gray-700">{course.description}</p>

          <div className="flex flex-wrap items-center gap-4 mb-4 text-gray-600">
            <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {course.duration}</span>
            <span className="flex items-center"><Users className="w-4 h-4 mr-1" /> {course.students} étudiants</span>
            <span className="flex items-center"><Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" /> {course.rating}</span>
          </div>

          <button className="px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            Commencer le cours
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
