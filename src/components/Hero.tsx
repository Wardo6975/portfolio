import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 pt-16"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-6 animate-fade-in">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white text-5xl font-bold">
            EI
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 animate-fade-in-up">
          Eduardo Ibarra
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-6 animate-fade-in-up animation-delay-200">
          Full Stack Developer 
        </p>

        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-400">
          I craft beautiful, user-friendly digital experiences with modern technologies.
          Passionate about creating solutions that make a difference.
        </p>

        <div className="flex justify-center space-x-4 mb-12 animate-fade-in-up animation-delay-600">
          <a
            href="https://github.com/Wardo6975"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-gray-700"
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/eduardo-ibarra-76b55329b"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-gray-700"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:eduardoibarra6975@gmail.com"
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-gray-700"
          >
            <Mail size={24} />
          </a>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="animate-bounce text-gray-400 hover:text-blue-600 transition-colors"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}
