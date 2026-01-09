# Quick Start Guide - The Steel Lab Website

## Immediate Next Steps

### 1. Add Your CV (Optional but Recommended)
Place your CV file in the `assets/` folder:
```bash
cp /path/to/your/cv.pdf assets/steel_cv.pdf
```

### 2. Preview the Website Locally

**Option A: Using Python (Built-in on Mac)**
```bash
cd /Users/adamsteel/Documents/steel-lab-website
python3 -m http.server 8000
```
Then open: http://localhost:8000

**Option B: Using VS Code Live Server**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

**Option C: Simply Open in Browser**
```bash
open index.html
```

### 3. Deploy to GitHub Pages

**Step-by-step:**

```bash
# 1. Initialize git repository
cd /Users/adamsteel/Documents/steel-lab-website
git init

# 2. Add all files
git add .

# 3. Create initial commit
git commit -m "Initial commit: The Steel Lab website"

# 4. Create GitHub repository
# Go to https://github.com/new
# Create a repo named "website" or "steel-lab-website"

# 5. Connect and push
git branch -M main
git remote add origin https://github.com/the-steel-lab/website.git
git push -u origin main

# 6. Enable GitHub Pages
# Go to: Settings → Pages
# Source: main branch, / (root)
# Click Save
```

Your site will be live at: `https://the-steel-lab.github.io/website/`

### 4. Quick Content Updates

**Add a Publication:**
Edit `publications.html` and add:
```html
<article class="pub-item first-author fade-in">
    <div class="pub-marker">First Author</div>
    <h3 class="pub-title">Your New Paper Title</h3>
    <p class="pub-authors"><strong>Steel, A.</strong>, et al.</p>
    <p class="pub-journal">Journal Name, 2025</p>
    <div class="pub-links">
        <a href="https://doi.org/YOUR-DOI" class="pub-link">DOI</a>
    </div>
</article>
```

**Add a Team Member:**
Edit `people.html` in the Graduate Students or Undergraduate sections.

**Update Research:**
Edit `research.html` to add or modify project descriptions.

### 5. Customization

**Change Colors:**
Edit `css/style.css` at the top:
```css
:root {
    --primary-color: #4682b4;  /* Your color here */
}
```

**Update Logo:**
Replace `images/logo.png` with your new logo file.

## File Overview

| File | Purpose |
|------|---------|
| `index.html` | Home page - lab overview and highlights |
| `research.html` | Research projects and methods |
| `publications.html` | Complete publication list with search |
| `people.html` | Team member profiles |
| `join.html` | Recruitment information |
| `contact.html` | Contact information and map |
| `css/style.css` | All styling and design |
| `js/main.js` | Interactive features |

## Testing Checklist

Before going live, test:
- [ ] All pages load correctly
- [ ] Navigation works on desktop and mobile
- [ ] All links work (especially publication DOIs)
- [ ] Images display properly
- [ ] Search and filter work on publications page
- [ ] Mobile menu opens and closes
- [ ] Contact form (if you add one)
- [ ] Responsive design on phone/tablet

## Common Fixes

**Images not showing?**
- Check file names match exactly (case-sensitive)
- Verify images are in the `images/` folder

**Menu not working on mobile?**
- Clear browser cache
- Check browser console for errors

**GitHub Pages not updating?**
- Wait 5 minutes for changes to deploy
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

## Support

Questions? Contact:
- Email: steel@illinois.edu
- GitHub: https://github.com/the-steel-lab

## What's Included

✅ 6 complete HTML pages
✅ Responsive CSS styling
✅ Interactive JavaScript
✅ Mobile-friendly navigation
✅ Publication search/filter
✅ Smooth animations
✅ SEO-friendly markup
✅ Accessibility features
✅ GitHub Pages ready

## Next Steps (Optional Enhancements)

1. **Add a News/Blog section** for lab updates
2. **Create a gallery** for lab photos and events
3. **Add Google Analytics** for tracking visitors
4. **Set up a custom domain** (e.g., steellab.illinois.edu)
5. **Add a contact form** using Formspree or similar
6. **Optimize images** further for faster loading

Happy building! 🧠✨
