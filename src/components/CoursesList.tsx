import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Users, BookOpen } from 'lucide-react';

const CoursesList = () => {
  const navigate = useNavigate();

  const courses = [
    {
      slug: 'react-avance-et-hooks',
      title: 'React Avancé et Hooks',
      instructor: 'Didier Lushaka',
      students: 1840,
      rating: 4.9,
      image: '/images/react-course.jpg',
    },
    {
      slug: 'machine-learning-avec-python',
      title: 'Machine Learning avec Python',
      instructor: 'Jonathan Wakom',
      students: 1560,
      rating: 4.8,
      image: '/images/python-ml.jpg',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center">Tous les cours</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white border rounded-xl shadow hover:shadow-2xl transition overflow-hidden"
          >
            <img src={course.image} alt={course.title} className="h-48 w-full object-cover" />
            <div className="p-6">
              <h2 className="font-bold text-xl text-gray-900 mb-2">{course.title}</h2>
              <p className="text-gray-600 mb-3">{course.instructor}</p>

              <div className="flex justify-between text-gray-600 text-sm mb-4">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="ml-1">{course.rating}</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  <span>{course.students.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => navigate(`/cours/${course.slug}`)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center"
              >
                <BookOpen className="w-4 h-4 mr-2" /> Voir le cours
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesList;
