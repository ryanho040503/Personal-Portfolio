# Ryan Ho's Portfolio Website

A modern, responsive portfolio website showcasing my skills, projects, and experience as a Software Developer and Networking Intern.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with modern CSS Grid and Flexbox
- **Modern UI/UX**: Glassmorphism effects, smooth animations, and gradient accents
- **Performance Optimized**: Optimized images, CSS, and JavaScript for fast loading
- **SEO Friendly**: Semantic HTML structure and meta tags
- **Cross-browser Compatible**: Works on all modern browsers

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with modern features (Grid, Flexbox, Animations)
- **Build Tool**: Node.js build script
- **Deployment**: Netlify with automatic builds

## 📁 Project Structure

```
My Portfolio/
├── index.html          # Main HTML file
├── css/
│   └── styles.css     # Main stylesheet
├── js/
│   └── main.js        # JavaScript functionality
├── assets/
│   ├── images/        # Portfolio images
│   └── fonts/         # Custom fonts
├── build.js           # Build script for production
├── netlify.toml       # Netlify configuration
├── package.json       # Dependencies and scripts
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
```bash
git clone <your-repo-url>
cd My\ Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The website will open at `http://localhost:3000`

## 🔧 Available Scripts

- `npm run dev` - Start development server with live reload
- `npm run build` - Build for production (creates `dist/` folder)
- `npm run preview` - Preview production build locally
- `npm run clean` - Remove build directory
- `npm run deploy` - Deploy to Netlify production
- `npm run deploy:preview` - Deploy to Netlify preview

## 🌐 Deploy to Netlify

### Option 1: Automatic Deployment (Recommended)

1. **Push to GitHub**:
```bash
git add .
git commit -m "Build for Netlify deployment"
git push origin main
```

2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub account
   - Select your portfolio repository
   - Netlify will automatically detect the build settings

3. **Build Settings** (should auto-detect):
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18

### Option 2: Manual Deployment

1. **Build locally**:
```bash
npm run build
```

2. **Deploy to Netlify**:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

### Option 3: Drag & Drop

1. Run `npm run build`
2. Drag the `dist` folder to [netlify.com](https://netlify.com)
3. Your site will be live instantly!

## ⚙️ Netlify Configuration

The `netlify.toml` file includes:
- **Build settings**: Automatic build and publish configuration
- **Security headers**: XSS protection, frame options, content type options
- **Cache control**: Optimized caching for static assets
- **SPA routing**: All routes redirect to index.html for single-page app behavior
- **Performance**: Long-term caching for CSS, JS, and images

## 🔒 Security Features

- X-Frame-Options: DENY (prevents clickjacking)
- X-XSS-Protection: 1; mode=block (XSS protection)
- X-Content-Type-Options: nosniff (MIME type sniffing protection)
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: Restricted camera, microphone, and geolocation access

## 📱 Performance Optimizations

- **Image Optimization**: Compressed images with appropriate formats
- **CSS Optimization**: Minified and optimized stylesheets
- **JavaScript Optimization**: Efficient and lightweight scripts
- **Caching Strategy**: Long-term caching for static assets
- **Lazy Loading**: Images load only when needed

## 🌍 Custom Domain Setup

1. **In Netlify Dashboard**:
   - Go to Site settings > Domain management
   - Click "Add custom domain"
   - Enter your domain name

2. **DNS Configuration**:
   - Add CNAME record pointing to your Netlify site
   - Or use Netlify's nameservers for full DNS management

3. **SSL Certificate**:
   - Netlify automatically provides free SSL certificates
   - Force HTTPS redirect for security

## 📊 Analytics & Monitoring

- **Netlify Analytics**: Built-in analytics in your dashboard
- **Performance Monitoring**: Automatic performance insights
- **Uptime Monitoring**: 99.9% uptime guarantee
- **Error Tracking**: Automatic error reporting

## 🚀 Continuous Deployment

Every push to your main branch will automatically:
1. Trigger a new build
2. Run tests (if configured)
3. Deploy to production
4. Provide deployment previews for pull requests

## 📞 Support

If you encounter any issues:
1. Check the [Netlify documentation](https://docs.netlify.com)
2. Review the build logs in your Netlify dashboard
3. Ensure all dependencies are properly installed
4. Verify your build command and publish directory

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ by Ryan Ho**

*Ready to deploy your portfolio? Follow the steps above and your website will be live on Netlify in minutes!*
