# Modern Portfolio Website

A beautiful, responsive portfolio website built with React, Vite, and TailwindCSS.

## ✨ Features

- **Modern Design**: Clean and professional UI with smooth animations
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Fast Performance**: Built with Vite for lightning-fast development and build times
- **Smooth Scrolling**: Elegant navigation with smooth scroll behavior
- **Contact Form**: Functional contact form for visitor inquiries
- **Project Showcase**: Beautiful grid layout to display your projects
- **Skills Section**: Visual representation of your technical skills
- **Social Links**: Easy access to your GitHub, LinkedIn, and email

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd e:\portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🛠️ Build for Production

To create a production-ready build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📝 Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Change "Your Name" to your actual name
   - Update the job title and description
   - Add your social media links (GitHub, LinkedIn, Email)

2. **About Section** (`src/components/About.jsx`):
   - Customize the about text to describe yourself
   - Modify the feature cards to highlight your strengths

3. **Skills Section** (`src/components/Skills.jsx`):
   - Update the skills list with your actual skills
   - Adjust the skill levels (percentage values)
   - Add or remove skill categories as needed

4. **Projects Section** (`src/components/Projects.jsx`):
   - Replace placeholder projects with your actual projects
   - Update project images, descriptions, and tags
   - Add your GitHub and demo links

5. **Contact Section** (`src/components/Contact.jsx`):
   - Update email, phone, and location information
   - Configure the form to send emails (integrate with a backend or service like EmailJS)

6. **Footer** (`src/components/Footer.jsx`):
   - Update contact information and social links
   - Change "Your Name" to your actual name

### Colors and Styling

The color scheme can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Customize these color values
    500: '#0ea5e9',
    600: '#0284c7',
    // ... etc
  },
}
```

### Adding New Sections

To add a new section:

1. Create a new component in `src/components/`
2. Import and add it to `src/App.jsx`
3. Add a navigation link in `src/components/Navbar.jsx`

## 📦 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎨 Design Features

- Smooth scroll behavior
- Animated hero section with floating elements
- Hover effects on cards and buttons
- Responsive navigation with mobile menu
- Gradient backgrounds
- Modern card-based layouts
- Progress bars for skills
- Image hover overlays for projects

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

For questions or feedback, please reach out through the contact form on the website.

---

Made with ❤️ using React and TailwindCSS
