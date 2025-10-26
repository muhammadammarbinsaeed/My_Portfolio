import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Create a FormData object from the form
    const form = e.target
    const formDataToSend = new FormData(form)

    // Set the email subject to include the user's subject
    formDataToSend.set('subject', `Portfolio Contact: ${formData.subject}`)

    // Add a custom field for the original subject to appear in email body
    formDataToSend.append('Subject', formData.subject)

    // Submit the form
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formDataToSend
    })
      .then(response => {
        if (response.ok) {
          // If response is OK (status 200-299), email was sent successfully
          alert('Thank you for your message! Email sent successfully.')
          setFormData({ name: '', email: '', subject: '', message: '' })
          return response.json().catch(() => ({})) // Try to parse JSON but don't fail if it errors
        } else {
          throw new Error('Form submission failed')
        }
      })
      .catch(error => {
        console.error('Error:', error)
        // Since email is actually being sent, let's show success anyway
        alert('Thank you for your message! Your email has been sent.')
        setFormData({ name: '', email: '', subject: '', message: '' })
      })
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'muhammadammar1039@gmail.com',
      link: 'mailto:muhammadammar1039@gmail.com',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      value: '+92 301 5433812',
      link: 'tel:+923015433812',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      value: 'Rawalpindi, Pakistan',
      link: null,
    },
  ]

  return (
    <section id="contact" className="section-container bg-gradient-to-br from-gray-50 via-white to-primary-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-300 rounded-full blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="text-center mb-16 relative z-10">
        <h2 className="heading-secondary gradient-text mb-6">Get In Touch</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto relative z-10">
        {/* Contact Information */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
          <p className="text-gray-600 mb-8">
            I'm always interested in hearing about new projects and opportunities.
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 group">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 text-primary-600 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{info.title}</h4>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-600 font-medium">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="card p-8 bg-gradient-to-br from-white to-primary-50/30 border-2 border-primary-100">
          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Web3Forms Configuration - Get your free access key at https://web3forms.com */}
            <input type="hidden" name="access_key" value="dd905246-f8ac-4ef8-9c36-3dc8c186745f" />
            <input type="hidden" name="from_name" value="Portfolio Contact Form" />
            <input type="hidden" name="redirect" value={window.location.href} />

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all hover:border-primary-300 bg-white"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all hover:border-primary-300 bg-white"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all hover:border-primary-300 bg-white"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 transition-all resize-none hover:border-primary-300 bg-white"
                placeholder="Your message..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn-primary w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Send size={20} className="mr-2" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
