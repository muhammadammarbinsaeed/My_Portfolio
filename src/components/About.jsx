import { Code, Palette, Users, Zap } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices',
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Modern Design',
      description: 'Creating beautiful interfaces with attention to detail and user experience',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Fast Performance',
      description: 'Optimizing applications for speed and performance across all devices',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Collaboration',
      description: 'Working effectively in teams and communicating technical concepts clearly',
    },
  ]

  return (
    <section id="about" className="section-container bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary-100 rounded-full blur-3xl opacity-20 -z-0"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-20 -z-0"></div>

      <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
        <h2 className="heading-secondary gradient-text mb-6 animate-fade-in">About Me</h2>
        <p className="text-lg text-gray-600 leading-relaxed animate-slide-up">
          I'm a passionate developer with a love for creating elegant solutions to complex problems.
          With expertise in modern app and web technologies, I specialize in building responsive,
          user-friendly applications that make a difference.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="card p-6 text-center hover:scale-105 hover:-rotate-1 transition-all duration-300 group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 text-primary-600 mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
