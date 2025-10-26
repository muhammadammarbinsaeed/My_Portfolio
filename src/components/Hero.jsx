import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative section-container text-center">
        <div className="animate-slide-up">
          {/* Profile Picture with Creative Border */}
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              {/* Animated Ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-200 via-primary-300 to-primary-400 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              {/* Profile Image */}
              <div className="relative">
                <img
                  src="/profile-picture.png"
                  alt="Profile"
                  className="w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full object-cover border-4 border-white shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
                />
                {/* Status Badge */}
                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-400 rounded-full border-4 border-white animate-pulse"></div>
              </div>
            </div>
          </div>

          <h1 className="heading-primary mb-6">
            Hi, I'm &nbsp;<span className="text-primary-200 inline-block hover:scale-110 transition-transform cursor-default">Muhammad Ammar</span>
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-primary-100 mb-4 font-semibold">
            Full Stack Developer
          </p>
          <p className="text-lg sm:text-xl text-primary-200 mb-12 max-w-2xl mx-auto leading-relaxed">
            I create beautiful, functional, and user-friendly digital experiences
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#projects" className="btn-primary bg-white text-primary-600 hover:bg-primary-50">
              View My Work
            </a>
            <a href="#contact" className="btn-secondary border-white text-primary-600 hover:bg-primary-50">
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 justify-center">
            <a
              href="https://github.com/muhammadammarbinsaeed"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-ammar-bin-saeed-7b061526b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=muhammadammar1039@gmail.com&su=Hello%20Ammar&body=Hi%20there!"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 hover:scale-110"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ArrowDown size={32} className="text-white/70" />
        </a>
      </div>
    </section>
  )
}

export default Hero
