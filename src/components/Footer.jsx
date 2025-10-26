import { Github, Heart, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/muhammadammarbinsaeed', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/muhammad-ammar-bin-saeed-7b061526b/', label: 'LinkedIn' },
    { icon: <Mail size={20} />, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=muhammadammar1039@gmail.com&su=Hello%20Ammar&body=Hi%20there!', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Portfolio</h3>
            <p className="text-gray-400 mb-4">
              Creating beautiful and functional Digital experiences with modern technologies.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-gray-800 hover:bg-primary-600 transition-colors"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Get In Touch</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=muhammadammar1039@gmail.com&su=Hello%20Ammar&body=Hi%20there!"
                  className="hover:text-primary-400 transition-colors"
                >
                  muhammadammar1039@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923015433812"
                  className="hover:text-primary-400 transition-colors"
                >
                  +92 301 5433812
                </a>
              </li>
              <li className="text-gray-400">Rawalpindi, Pakistan</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            © {currentYear} Portfolio. Made with <Heart size={16} className="text-red-500" /> by Muhammad Ammar
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
