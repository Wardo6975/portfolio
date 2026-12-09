import { ExternalLink, Github } from 'lucide-react';
import karakeImage from '../assets/dj-interface2.png';

export default function Projects() {
  const projects = [
    {
      title: 'Workout Generator',
      description:
        'A simple React app that generates custom workouts based on user-selected options like muscle group, equipment, and difficulty.',
      tags: ['React', 'JavaScript', 'Tailwind CSS'],
      image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com/Wardo05/gym-project',
      live: '#',
    },
    {
      title: 'Dj Karaoke Dashboard',
      description:
        'A dashboard for a DJ Karaoke business that allows users to manage events, bookings, and playlists. Built with React and Tailwind CSS.',
      tags: ['Php', 'Css', 'MariaDB'],
      image: karakeImage,
      github: 'https://github.com/Wardo6975/csci466-group-project',
      live: '#',
    },
    {
      title: 'Sign Language Detector',
      description:
        'A real-time webcam app that recognizes sign language letters from hand signals. Uses MediaPipe to track 21 hand landmarks and a scikit-learn model I trained on my own recorded hand signs.',
      tags: ['Python', 'OpenCV', 'MediaPipe', 'scikit-learn'],
      image: 'https://images.pexels.com/photos/7516363/pexels-photo-7516363.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com/Wardo6975/sign-language-detecter',
      live: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Featured Projects</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <Github size={20} />
                    <span>Code</span>
                  </a>
                  {project.live !== '#' && (
                    <a
                      href={project.live}
                      className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <ExternalLink size={20} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
