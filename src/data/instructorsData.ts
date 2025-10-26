// src/components/instructorsData.ts
import didierImg from '../components/image/didier.jpeg';
import jonathanImg from '../components/image/jona.jpeg';
import lucieImg from '../components/image/lucie.jpeg';

const instructorsData = [
  {
    id: 1,
    name: "Didier Lushaka",
    title: "Développeur Full-Stack Senior",
    image: didierImg,
    courses: [
      {
        slug: 'react-avance-et-hooks',
        title: 'React Avancé et Hooks',
        category: 'Développement Web',
        level: 'Avancé',
        duration: '12h',
        students: 1840,
        rating: 4.9,
        description: "Maîtrisez React moderne, les hooks personnalisés et la gestion d’état.",
        whatYouLearn: [
          'Utiliser efficacement les hooks',
          'Créer des composants performants',
          'Structurer un projet React pro'
        ],
        image: '/images/react-course.jpg'
      },
      {
        slug: 'nodejs-api-dev',
        title: 'Node.js API Development',
        category: 'Back-End',
        level: 'Intermédiaire',
        duration: '10h',
        students: 1540,
        rating: 4.8,
        description: "Créez des API REST robustes avec Node.js et Express.",
        whatYouLearn: [
          'Créer des API RESTful',
          'Gérer MongoDB avec Mongoose',
          'Implémenter JWT pour la sécurité'
        ],
        image: '/images/nodejs.jpg'
      }
    ]
  },
  {
    id: 2,
    name: "Jonathan Wakom",
    title: "Expert en Intelligence Artificielle",
    image: jonathanImg,
    courses: [
      {
        slug: 'machine-learning-python',
        title: 'Machine Learning avec Python',
        category: 'Data Science',
        level: 'Intermédiaire',
        duration: '10h',
        students: 1560,
        rating: 4.8,
        description: "Apprenez les bases du Machine Learning avec Python et Scikit-Learn.",
        whatYouLearn: [
          'Manipuler les données avec Pandas',
          'Construire des modèles de ML',
          'Évaluer les performances'
        ],
        image: '/images/python-ml.jpg'
      }
    ]
  },
  {
    id: 3,
    name: "Lucie Migabo",
    title: "Designer UX/UI Certifiée",
    image: lucieImg,
    courses: [
      {
        slug: 'uxui-design',
        title: 'Design UX/UI Complet',
        category: 'Design',
        level: 'Débutant',
        duration: '8h',
        students: 1920,
        rating: 4.7,
        description: "Apprenez à créer des interfaces exceptionnelles avec Figma et Adobe XD.",
        whatYouLearn: [
          'Créer des wireframes et prototypes',
          'Comprendre le design thinking',
          'Concevoir des interfaces modernes'
        ],
        image: '/images/uxui.jpg'
      }
    ]
  }
];

export default instructorsData;
