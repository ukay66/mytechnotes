# ESP32 Projects & Tutorials Website

A professional, fully responsive website template for showcasing ESP32, microcontroller projects, and Chrome extensions with a complete admin dashboard for easy customization.

## 🚀 Features

### Core Features
- **Fully Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Admin Dashboard** - Complete control panel for editing all content, colors, and settings
- **Dark/Light Theme** - Built-in theme toggle with persistent preferences
- **SEO Optimized** - Meta tags, structured data, and semantic HTML
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Fast Performance** - Optimized loading and minimal dependencies

### Pages Included
1. **Home** - Hero section, featured projects, latest tutorials, CTA
2. **About** - Personal information, skills, experience timeline
3. **Projects** - Filterable project gallery with categories
4. **Blog** - Tutorials and articles with search functionality
5. **Contact** - Contact form and contact information
6. **Support** - Monetization page with donation options
7. **Admin Dashboard** - Full customization control panel

### Admin Dashboard Features
- ✏️ **Content Editor** - Edit all text content across the site
- 🎨 **Theme Customization** - Adjust colors, backgrounds, and accents
- 🔤 **Typography Settings** - Change fonts and text styles
- 📐 **Layout Controls** - Modify spacing and container widths
- 🔍 **SEO Manager** - Update meta tags and descriptions
- 🔗 **Social Links** - Manage all social media and support links
- 💾 **Import/Export** - Backup and restore all settings

## 📦 Installation

1. **Download** all files to your local directory
2. **Open** `index.html` in your browser
3. **Customize** using the admin dashboard at `admin.html`

No build process, no dependencies - just HTML, CSS, and JavaScript!

## 🎨 Customization

### Using the Admin Dashboard

1. Navigate to `/admin.html`
2. Use the sidebar to switch between different customization sections:
   - **Content Editor**: Change all text and copy
   - **Theme & Colors**: Adjust color scheme
   - **Typography**: Change fonts
   - **Layout**: Modify spacing and sizes
   - **SEO Settings**: Update meta information
   - **Social Links**: Add your social profiles
   - **Import/Export**: Backup your settings

3. Changes are saved automatically to localStorage
4. Refresh your pages to see changes

### Manual Customization

Edit these files directly:
- `styles.css` - Modify CSS variables for colors and spacing
- `script.js` - Add custom JavaScript functionality
- HTML files - Edit content directly with `data-editable` attributes

## 🔧 Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **Vanilla JavaScript** - No frameworks required
- **LocalStorage** - Persistent settings storage
- **Google Fonts** - JetBrains Mono & Syne fonts

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 968px
- Desktop: > 968px

## 🎯 SEO Features

- Semantic HTML structure
- Meta tags (title, description, keywords)
- Open Graph tags for social media
- Structured data ready
- Image alt attributes
- Sitemap.xml included
- Fast loading times

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Content Management

All content is managed through:
1. **Admin Dashboard** (recommended) - Visual editor at `/admin.html`
2. **HTML attributes** - Elements with `data-editable` attributes
3. **Direct editing** - Modify HTML files directly

Settings are stored in browser localStorage:
- `siteContent` - All text content
- `siteStyles` - Color and style customizations
- `theme` - Current theme (light/dark)

## 💡 Tips for Monetization

The support page includes integration points for:
- Ko-fi donations
- Patreon subscriptions
- GitHub Sponsors
- PayPal donations

Update the links in the admin dashboard under "Social Links" section.

## 🚀 Deployment

### GitHub Pages
1. Push files to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select main branch as source

### Netlify
1. Drag and drop folder to Netlify
2. Site will be live instantly

### Other Hosts
Upload all files to any static hosting service (Vercel, Cloudflare Pages, etc.)

## 📊 Adding Google Analytics

Add this code to the `<head>` of each HTML file:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

## 🔒 Security Notes

- No server-side code required
- All data stored locally in browser
- No database needed
- Export settings regularly as backup

## 📄 File Structure

```
├── index.html          # Home page
├── about.html          # About page
├── projects.html       # Projects gallery
├── blog.html          # Blog/Tutorials
├── contact.html       # Contact page
├── support.html       # Support/Donation page
├── admin.html         # Admin dashboard
├── styles.css         # Main stylesheet
├── script.js          # JavaScript functionality
├── sitemap.xml        # SEO sitemap
└── README.md          # Documentation
```

## 🎓 Learning Resources

This template demonstrates:
- Modern CSS Grid and Flexbox layouts
- CSS custom properties (variables)
- Vanilla JavaScript DOM manipulation
- LocalStorage API usage
- Responsive design principles
- Semantic HTML structure

## 📧 Support

For questions or issues:
- Open an issue on GitHub
- Check the documentation
- Review the admin dashboard tooltips

## 📜 License

This template is free to use for personal and commercial projects.

## 🙏 Credits

- Fonts: Google Fonts (JetBrains Mono, Syne)
- Images: Unsplash (placeholder images)
- Icons: Unicode emoji characters

---

**Happy Building! 🚀**

Made with ❤️ for the maker community
