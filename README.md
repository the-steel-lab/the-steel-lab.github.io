# The Steel Lab Website

A modern, professional academic lab website for The Steel Lab at the University of Illinois Urbana-Champaign.

![The Steel Lab](images/logo.png)

## Overview

This website showcases the research, publications, and team of The Steel Lab, which investigates how interactions between the brain's distributed networks give rise to intelligent behavior.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **Research Showcase**: Dedicated pages for research themes, projects, and methodologies
- **Publications**: Searchable and filterable publications list with links to papers
- **Team Profiles**: Pages for lab members with contact information
- **Easy Navigation**: Sticky header with smooth scrolling and mobile-friendly menu
- **Performance Optimized**: Fast loading with lazy-loaded images and optimized assets
- **GitHub Pages Ready**: Static HTML/CSS/JS site ready for deployment

## Site Structure

```
steel-lab-website/
├── index.html              # Home page
├── research.html           # Research page
├── publications.html       # Publications page
├── people.html            # People/Team page
├── join.html              # Join Us page
├── contact.html           # Contact page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js            # JavaScript for interactivity
├── images/
│   ├── logo.png           # Lab logo
│   ├── hero-image.jpg     # Hero section image
│   └── steel-headshot.jpg # PI headshot
├── assets/
│   └── steel_cv.pdf       # CV (to be added)
└── README.md              # This file
```

## Pages

### 1. Home (index.html)
- Hero section with lab mission
- Research themes overview
- Recent publication highlights
- Lab location and contact

### 2. Research (research.html)
- Research vision and approach
- Current projects
- Methods and techniques
- Featured publications

### 3. Publications (publications.html)
- Complete publication list organized by year
- Search functionality
- Filter by year
- Links to DOIs and papers

### 4. People (people.html)
- Principal Investigator profile and bio
- Graduate students section (placeholder)
- Undergraduate researchers section (placeholder)
- CV download link

### 5. Join Us (join.html)
- Information for prospective graduate students
- Undergraduate research opportunities
- Application instructions
- Lab benefits and culture

### 6. Contact (contact.html)
- Contact information
- Office and lab locations
- Interactive map
- Social media links

## Deployment to GitHub Pages

### Option 1: Using the Main Branch

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: The Steel Lab website"
   git branch -M main
   git remote add origin https://github.com/the-steel-lab/website.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Navigate to Settings → Pages
   - Under "Source", select "main" branch
   - Select "/ (root)" as the folder
   - Click Save

3. **Access your site**
   - Your site will be available at: `https://the-steel-lab.github.io/website/`
   - Or with a custom domain: `https://steellab.illinois.edu/`

### Option 2: Using GitHub Pages with docs Folder

1. **Move files to docs folder**
   ```bash
   mkdir docs
   mv *.html docs/
   mv css js images assets docs/
   ```

2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Organize for GitHub Pages deployment"
   git push
   ```

3. **Configure GitHub Pages**
   - Go to Settings → Pages
   - Select "main" branch
   - Select "/docs" as the folder
   - Click Save

### Option 3: Using a Custom Domain

1. **Add a CNAME file**
   ```bash
   echo "steellab.illinois.edu" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

2. **Configure DNS**
   - Add a CNAME record pointing to: `the-steel-lab.github.io`
   - Or add A records pointing to GitHub Pages IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153

3. **Enable HTTPS**
   - In GitHub Pages settings, check "Enforce HTTPS"

## Updating Content

### Adding Publications

Edit [publications.html](publications.html):

```html
<article class="pub-item first-author fade-in">
    <div class="pub-marker">First Author</div>
    <h3 class="pub-title">Your Paper Title</h3>
    <p class="pub-authors"><strong>Steel, A.</strong>, Co-Author, B., et al.</p>
    <p class="pub-journal">Journal Name, Volume, Pages</p>
    <div class="pub-links">
        <a href="https://doi.org/YOUR-DOI" target="_blank" class="pub-link">DOI</a>
    </div>
</article>
```

### Adding Team Members

Edit [people.html](people.html) to add graduate students or undergraduate researchers:

```html
<div class="team-member">
    <img src="images/member-name.jpg" alt="Member Name">
    <h3>Member Name</h3>
    <p>Position/Year</p>
    <p>Research interests...</p>
</div>
```

### Updating Research Projects

Edit [research.html](research.html) to add or modify projects:

```html
<div class="project-card fade-in">
    <div class="project-number">04</div>
    <div class="project-content">
        <h3>Project Title</h3>
        <p>Project description...</p>
        <div class="project-tags">
            <span class="tag">Method 1</span>
            <span class="tag">Method 2</span>
        </div>
    </div>
</div>
```

### Adding the CV

Place the CV PDF file in the `assets/` folder:

```bash
cp /path/to/steel_cv.pdf assets/
```

The People page already links to `assets/steel_cv.pdf`.

## Customization

### Colors

Edit CSS variables in [css/style.css](css/style.css):

```css
:root {
    --primary-color: #4682b4;      /* Steel blue */
    --primary-dark: #2c5aa0;       /* Darker blue */
    --primary-light: #6fa3d8;      /* Lighter blue */
}
```

### Fonts

The site uses Google Fonts (Open Sans and Montserrat). To change fonts, edit the `<link>` tag in the HTML files and update the font-family in CSS:

```css
body {
    font-family: 'Your-Font', sans-serif;
}
```

### Logo

Replace [images/logo.png](images/logo.png) with your updated logo (recommended size: 200x50px or similar aspect ratio).

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- All images use lazy loading
- CSS and JavaScript are minification-ready
- Mobile-first responsive design
- Optimized for fast load times

## Accessibility

- Semantic HTML5 markup
- ARIA labels for interactive elements
- Sufficient color contrast ratios
- Keyboard navigation support
- Screen reader friendly

## Maintenance

### Regular Updates

1. **Publications**: Add new papers as they're published
2. **Team Members**: Update when people join or leave
3. **Research**: Update projects and descriptions as research evolves
4. **Contact Info**: Keep office locations and email current

### Image Optimization

Before adding new images:

```bash
# Optimize JPEGs
jpegoptim --max=85 --strip-all image.jpg

# Optimize PNGs
optipng -o7 image.png
```

### Testing

Before deploying updates:

1. Test on multiple browsers
2. Test responsive design on different screen sizes
3. Validate HTML: https://validator.w3.org/
4. Check links are working
5. Test search and filter functionality

## Troubleshooting

### Images Not Loading

- Check file paths are correct (case-sensitive on Unix systems)
- Ensure images are in the `images/` folder
- Verify image file extensions match HTML references

### GitHub Pages Not Updating

- Check GitHub Actions for build errors
- Clear browser cache
- Wait 5-10 minutes for changes to propagate
- Verify branch and folder settings in GitHub Pages configuration

### Mobile Menu Not Working

- Check that JavaScript file is loading: [js/main.js](js/main.js)
- Open browser console for JavaScript errors
- Verify the mobile-menu-toggle class is present in HTML

## Credits

- **Design & Development**: Built for The Steel Lab
- **Fonts**: Google Fonts (Open Sans, Montserrat)
- **Icons**: SVG icons (inline)
- **Hosting**: GitHub Pages

## Contact

For website issues or updates, contact:
- **Dr. Adam Steel**: steel@illinois.edu
- **GitHub**: https://github.com/the-steel-lab

## License

© 2025 The Steel Lab, University of Illinois Urbana-Champaign. All rights reserved.

---

**Last Updated**: January 2025
