# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- ✨ **Modern Design** - Clean, minimal design with gradient accents
- 🎨 **Smooth Animations** - Framer Motion animations throughout
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🌙 **Dark Mode** - Automatic dark mode support
- ⚡ **Fast Performance** - Optimized with Next.js 16
- 🎯 **SEO Friendly** - Built-in SEO optimization

## Sections

1. **Hero Section** - Animated background with introduction and CTA buttons
2. **About Section** - Bio, education, and experience timeline
3. **Skills Section** - Technical skills with progress bars and icons
4. **Projects Section** - Project showcase with filtering
5. **Contact Section** - Contact form and social media links

## Getting Started

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

### Build

```bash
npm run build
npm start
```

## Customization

### 1. Update Personal Information

**Hero Section** (`src/components/Hero.tsx`):
- Change name: Line 72 - `"Hi, I'm Your Name"`
- Change tagline: Line 81 - `"Full Stack Developer"`
- Update description: Line 90

**About Section** (`src/components/About.tsx`):
- Update bio: Lines 60-68
- Update education: Lines 10-20
- Update experience: Lines 22-33

**Contact Section** (`src/components/Contact.tsx`):
- Update email: Line 60 - `"your.email@example.com"`
- Update phone: Line 72 - `"+1 (234) 567-890"`
- Update location: Line 84 - `"Your City, Country"`
- Update social links: Lines 42-47

### 2. Update Skills

Edit `src/components/Skills.tsx`:
- Modify the `skills` array (lines 20-32)
- Add/remove skills as needed
- Adjust skill levels (0-100)

### 3. Update Projects

Edit `src/components/Projects.tsx`:
- Modify the `projects` array (lines 20-60)
- Add your project details
- Update GitHub and live demo links
- Add project images to `public/images/`

### 4. Update Metadata

Edit `src/app/layout.tsx`:
- Update title: Line 18
- Update description: Line 19

### 5. Add Your Images

1. Create `public/images/` folder
2. Add your profile photo and project images
3. Update image paths in components

## Color Scheme

The portfolio uses a blue-to-purple gradient theme. To change colors:

1. Update gradient classes in components (search for `from-blue-600 to-purple-600`)
2. Modify `globals.css` for global color changes

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically deploy your portfolio

Or use Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **Lucide React** - Additional icons

## License

MIT License - feel free to use this portfolio for your own projects!

## Support

If you have any questions or need help customizing your portfolio, feel free to open an issue or reach out!
