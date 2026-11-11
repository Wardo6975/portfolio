import { Code, Palette, Rocket } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <Code size={32} />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code that stands the test of time',
    },
    {
      icon: <Palette size={32} />,
      title: 'Beautiful Design',
      description: 'Creating intuitive interfaces that users love to interact with',
    },
    {
      icon: <Rocket size={32} />,
      title: 'Fast Delivery',
      description: 'Turning ideas into reality with efficient development practices',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">About Me</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            I'm a passionate developer who is going into their senior year ready to graduate may 2027.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            When I'm not coding, you'll find me exploring new technologies, continuing to learn new skills, especially in this time of A.I
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-gray-50 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="text-blue-600 mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
