import React, { useState } from 'react';
import { BookOpen, Download, PlayCircle, X } from 'lucide-react';

const MonApprentissage = () => {
  const courses = [
    { id: 1, title: 'Introduction au développement web', progress: 80 },
    { id: 2, title: 'Marketing digital avancé', progress: 45 },
    { id: 3, title: 'Finance et comptabilité pour débutants', progress: 100 },
  ];

  const recentCourses = [
    {
      id: 101,
      title: 'Les bases du HTML et CSS',
      instructor: 'Jean-Pierre Kabemba',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      thumbnail: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 102,
      title: 'Introduction au Marketing Digital',
      instructor: 'Claire Mbuyi',
      videoUrl: 'https://www.w3schools.com/html/movie.mp4',
      thumbnail: 'https://images.pexels.com/photos/1181345/pexels-photo-1181345.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50 sm:px-12 lg:px-24">
      {/* Titre principal */}
      <h1 className="flex items-center mb-10 text-4xl font-bold text-gray-900">
        <BookOpen className="w-8 h-8 mr-3 text-blue-600" />
        Mon apprentissage
      </h1>

      {/* Cours achetés / progression */}
      <div className="grid gap-6 mb-16 md:grid-cols-2 lg:grid-cols-3">
        {courses.map(course => (
          <div
            key={course.id}
            className="p-6 transition-all duration-300 bg-white shadow rounded-xl hover:shadow-lg"
          >
            <h2 className="mb-3 text-lg font-semibold text-gray-800">{course.title}</h2>

            <div className="w-full h-2 mb-4 bg-gray-200 rounded-full">
              <div
                className={`h-2 rounded-full ${
                  course.progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                }`}
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>

            <p className="mb-4 text-sm text-gray-600">
              Progression : <span className="font-medium">{course.progress}%</span>
            </p>

            <button className="flex items-center justify-center w-full py-2 text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" /> Télécharger le cours
            </button>
          </div>
        ))}
      </div>

      {/* Section Cours Suivis */}
      <section>
        <h2 className="mb-8 text-3xl font-bold text-gray-900">Cours suivis récemment</h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recentCourses.map(course => (
            <div
              key={course.id}
              className="overflow-hidden transition-transform duration-300 bg-white shadow-md rounded-xl hover:shadow-lg hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="object-cover w-full h-48"
                />
                <button
                  onClick={() => setSelectedVideo(course.videoUrl)}
                  className="absolute inset-0 flex items-center justify-center transition-all bg-black bg-opacity-40 hover:bg-opacity-60"
                >
                  <PlayCircle className="w-16 h-16 text-white drop-shadow-lg" />
                </button>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
                <p className="mb-3 text-sm text-gray-600">par {course.instructor}</p>

                <button
                  onClick={() => setSelectedVideo(course.videoUrl)}
                  className="w-full py-2 mt-2 font-semibold text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700"
                >
                  Voir le cours
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Modal Lecture vidéo */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="relative w-full max-w-4xl overflow-hidden bg-gray-900 shadow-2xl rounded-xl">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute p-2 text-white transition bg-black bg-opacity-50 rounded-full top-4 right-4 hover:bg-opacity-80"
            >
              <X className="w-6 h-6" />
            </button>

            <video
              src={selectedVideo}
              controls
              autoPlay
              className="w-full h-[480px] object-cover rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MonApprentissage;
