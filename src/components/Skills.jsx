
const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'Flutter', level: 90 },
        { name: 'Dart', level: 90 },
        { name: 'React', level: 85 },
        { name: 'React Native', level: 95 },
        { name: 'Vue', level: 70 },
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 90 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 85 },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Firebase', level: 95 },
        { name: 'Supabase', level: 80 },
        { name: 'Django', level: 80 },
        { name: 'MongoDB', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'Node.js', level: 70 },
        { name: 'Express.js', level: 70 },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', level: 95 },
        { name: 'Docker', level: 70 },
        { name: 'AWS', level: 65 },
        { name: 'Figma', level: 60 },
        { name: 'REST APIs', level: 90 },
        { name: 'AI Development', level: 70 },


      ],
    },
  ]

  return (
    <section id="skills" className="section-container bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-primary-300 rounded-full blur-3xl"></div>
      </div>

      <div className="text-center mb-16 relative z-10">
        <h2 className="heading-secondary gradient-text mb-6">Skills & Expertise</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Technologies and tools I work with to bring ideas to life
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        {skillCategories.map((category, index) => (
          <div key={index} className="card p-8 hover:scale-105 transition-all duration-300 group border-2 border-transparent hover:border-primary-200">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform inline-block">
                {category.title}
              </h3>
            </div>
            <div className="space-y-6">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="group/skill">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium group-hover/skill:text-primary-600 transition-colors">{skill.name}</span>
                    <span className="text-primary-600 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-1000 ease-out relative overflow-hidden group-hover/skill:from-primary-400 group-hover/skill:to-primary-500"
                      style={{ width: `${skill.level}%` }}
                    >
                      <div className="absolute inset-0 animate-shimmer"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
