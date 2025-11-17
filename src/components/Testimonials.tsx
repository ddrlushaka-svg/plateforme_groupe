import React from 'react';
import { Star, Quote } from 'lucide-react';
import didier from './image/didier.jpeg';
import benji from './image/benji.jpeg';
import glody from './image/glody.jpeg';

const testimonials = [
  {
    id: 1,
    name: "Aganze Lushaka",
    role: "Développeur Web",
    image: didier,
    rating: 5,
    text: "Les cours du Groupe Mazenod ont transformé ma carrière. La qualité de l'enseignement et le suivi personnalisé sont exceptionnels. Je recommande vivement !",
    course: "Développement Web Complet"
  },
  {
    id: 2,
    name: "benjamin",
    role: "Designer UX",
    image: benji,
    rating: 5,
    text: "Une plateforme fantastique avec des instructeurs de premier plan. J'ai acquis des compétences pratiques directement applicables dans mon travail quotidien.",
    course: "Design UX/UI"
  },
  {
    id: 3,
    name: "Gloddy mimbu",
    role: "Responsable Marketing",
    image: glody,
    rating: 5,
    text: "Les formations en marketing digital m'ont permis d'augmenter le ROI de mes campagnes de 300%. Content remarquable et très bien structuré !",
    course: "Marketing Digital"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">
            Ce que disent nos étudiants
          </h2>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Découvrez les témoignages de nos étudiants qui ont transformé leur carrière grâce à nos formations.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative p-8 transition-shadow duration-300 bg-gray-50 rounded-xl hover:shadow-lg"
            >
              <Quote className="absolute w-8 h-8 text-blue-200 top-4 right-4" />
              
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="object-cover w-16 h-16 mr-4 rounded-full"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <div className="flex items-center mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="mb-4 leading-relaxed text-gray-700">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-blue-600">
                  Cours suivi : {testimonial.course}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center px-6 py-3 space-x-2 text-green-800 bg-green-100 rounded-full">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-semibold">4.8/5 étoiles - Plus de 10,000 avis positifs</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;