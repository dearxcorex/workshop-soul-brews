# Resume Website

A modern, responsive resume website built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations and transitions
- **Responsive Layout**: Fully responsive design that works on all devices
- **Type Safety**: Built with TypeScript for type safety and better development experience
- **Fast Performance**: Optimized with Next.js 15 and Turbopack for fast development and production builds
- **SEO Friendly**: Built-in SEO optimization with proper metadata
- **Accessible**: Semantic HTML5 and accessibility best practices

## 📋 Sections

- **Hero**: Introduction with name, title, and contact information
- **About**: Professional summary and key statistics
- **Experience**: Work experience timeline with detailed descriptions
- **Skills**: Technical skills organized by category with progress indicators
- **Projects**: Featured projects with links to live demos and repositories
- **Education**: Academic background and achievements
- **Contact**: Contact form and professional links

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd resume-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ⚙️ Customization

### Personal Information

Edit `src/data/resume.ts` to update your personal information:

```typescript
export const resumeData: Resume = {
  personalInfo: {
    name: "Your Name",
    title: "Your Title",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    location: "Your Location",
    website: "https://yourwebsite.com",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourusername",
    summary: "Your professional summary...",
  },
  // ... other sections
};
```

### Adding Sections

Each section is a separate component in `src/components/sections/`. You can:

- Modify existing sections
- Add new sections
- Reorder sections in `src/app/page.tsx`

### Styling

The project uses Tailwind CSS. You can customize:

- Colors: Modify Tailwind config in `tailwind.config.ts`
- Fonts: Update font imports in `src/app/layout.tsx`
- Custom styles: Add to `src/app/globals.css`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main page
├── components/
│   ├── layout/
│   │   ├── Header.tsx   # Navigation header
│   │   └── Footer.tsx   # Footer
│   └── sections/
│       ├── About.tsx    # About section
│       ├── Contact.tsx  # Contact section
│       ├── Education.tsx # Education section
│       ├── Experience.tsx # Experience section
│       ├── Hero.tsx     # Hero section
│       ├── Projects.tsx # Projects section
│       └── Skills.tsx   # Skills section
├── data/
│   └── resume.ts        # Resume data
└── types/
    └── resume.ts        # TypeScript types
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you have any questions or need help customizing the template, feel free to open an issue.
