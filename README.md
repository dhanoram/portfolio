# Professional Portfolio Website

A modern, responsive portfolio website built with React and Framer Motion, featuring beautiful animations and a professional design.

## 🚀 Features

- **Modern Design**: Clean, professional interface with gradient backgrounds and glass-morphism effects
- **Smooth Animations**: Powered by Framer Motion for delightful user interactions
- **Responsive**: Fully responsive design that works on all devices
- **Interactive**: Smooth scrolling navigation, animated components, and hover effects
- **Performance**: Optimized for fast loading and smooth performance
- **Professional Sections**: Hero, About, Skills, Experience, Projects, and Contact

## 🛠️ Technologies Used

- **React 18**: Latest React features with hooks
- **Framer Motion**: Smooth animations and transitions
- **React Router**: Navigation and routing
- **React Icons**: Beautiful icon library
- **CSS3**: Modern styling with flexbox and grid
- **Responsive Design**: Mobile-first approach

## 📋 Prerequisites

- Node.js (18.x or higher)
- npm or yarn

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Visit `http://localhost:3000` to view the portfolio

## 🎨 Customization

### Personal Information
Update the following files with your information:

- `src/components/Hero.js` - Name, title, description, and social links
- `src/components/About.js` - About section content
- `src/components/Experience.js` - Work experience details
- `src/components/Projects.js` - Your projects and portfolio items
- `src/components/Contact.js` - Contact information
- `src/components/Skills.js` - Your technical skills

### Colors and Styling
- Primary gradient colors can be changed in `src/App.css`
- Individual component styles in their respective `.css` files
- Global styles in `src/index.css`

### Adding Your Photo
- Replace the animated placeholder in `src/components/Hero.js` with your actual photo
- Update the image placeholder in `src/components/About.js`

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation bar
│   ├── Hero.js            # Hero/landing section
│   ├── About.js           # About me section
│   ├── Skills.js          # Skills and technologies
│   ├── Experience.js      # Work experience timeline
│   ├── Projects.js        # Portfolio projects
│   ├── Contact.js         # Contact form and info
│   └── Footer.js          # Footer section
├── App.js                 # Main app component
├── App.css               # Global app styles
├── index.js              # App entry point
└── index.css             # Global styles
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Various Platforms

#### Netlify
1. Run `npm run build`
2. Drag the `build` folder to Netlify
3. Or connect your Git repository for automatic deployments

#### Vercel
```bash
npm install -g vercel
vercel --prod
```

#### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d build"`
3. Run: `npm run deploy`

#### Docker (for Kubernetes deployment)
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🎯 Sections Overview

### Hero Section
- Introduction with animated text
- Professional title and description
- Statistics/achievements
- Call-to-action buttons
- Social media links

### About Section
- Professional story
- Key highlights and strengths
- Animated tech stack display

### Skills Section
- Categorized technical skills
- Animated progress bars
- Skill level indicators

### Experience Section
- Timeline layout
- Detailed job descriptions
- Key achievements
- Technologies used

### Projects Section
- Filterable project gallery
- Project details and features
- Live demo and source code links
- Project statistics

### Contact Section
- Contact form
- Contact information
- Availability status
- Social media links

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ✨ Acknowledgments

- Design inspiration from modern portfolio websites
- Icons from React Icons
- Animations powered by Framer Motion
- Font: Inter from Google Fonts

---

**Built with ❤️ using React and Framer Motion**
