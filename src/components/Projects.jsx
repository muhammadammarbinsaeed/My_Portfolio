import { Github } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Cafe App',
      description: 'A full-stack solution for cafe management system  with user authentication, admin dashboard (separately other app )',
      image: 'https://images.unsplash.com/photo-1521917441209-e886f0404a7b?w=800&h=600&fit=crop',
      tags: ['Flutter', 'Firebase', 'Sqflite', 'State Management'],
      github: 'https://github.com/muhammadammarbinsaeed/Cafe-app',

    },
    {
      title: 'Alumni System',
      description: 'A cross-platform app that connects university alumni and students for networking, mentorship, and job opportunities.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      tags: ['Flutter', 'Django', 'Firebase', 'Sqflite', 'State Management'],
      github: 'https://github.com/muhammadammarbinsaeed/Alumni_System/tree/master?tab=readme-ov-file',

    },
    {
      title: 'Recipe Finder',
      description: 'A recipe Finder app where you can find different recipes from different categories.',
      image: 'https://plus.unsplash.com/premium_photo-1742908206161-f7214f136ae5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170',
      tags: ['React Native', 'API Integration', 'Node Js', 'Express', 'MongoDB'],
      github: 'https://github.com/muhammadammarbinsaeed/recipe_finder-React-Native-',

    },
    {
      title: 'Clothing App UI',
      description: 'Clothing App UI with different categories and products.',
      image: 'https://plus.unsplash.com/premium_photo-1683288295841-782fa47e4770?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735',
      tags: ['Flutter', 'Dart'],
      github: 'https://github.com/muhammadammarbinsaeed/Clothes_Simple_UI_Practice',

    },
    {
      title: 'Library Management System UI',
      description: 'Analytics dashboard for library management system.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tags: ['Flutter'],
      github: 'https://github.com/muhammadammarbinsaeed/library_management_UI',

    },
    {
      title: 'Fitness Tracker',
      description: 'Mobile-responsive fitness tracking app',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
      tags: ['Flutter', 'Dart', 'Firebase', 'State Management'],
      github: 'https://github.com/muhammadammarbinsaeed/Fitness_Tracker',

    },
  ]

  return (
    <section id="projects" className="section-container bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-10"></div>

      <div className="text-center mb-16 relative z-10">
        <h2 className="heading-secondary gradient-text mb-6">Featured Projects</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          A selection of my recent work and personal projects
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="card group hover:scale-105 hover:-translate-y-2 transition-all duration-300 border-2 border-transparent hover:border-primary-200"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Project Image */}
            <div className="relative overflow-hidden h-48 bg-gradient-to-br from-primary-100 to-primary-200">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-primary-600 hover:text-white transition-all transform hover:scale-110 shadow-lg"
                  aria-label="View on GitHub"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>

            {/* Project Info */}
            <div className="p-6 bg-gradient-to-b from-white to-gray-50">
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{project.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 text-sm bg-gradient-to-r from-primary-100 to-primary-200 text-primary-700 rounded-full font-medium hover:from-primary-200 hover:to-primary-300 transition-all cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
