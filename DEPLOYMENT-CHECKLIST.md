# Deployment Checklist for The Steel Lab Website

Use this checklist before deploying your website to ensure everything is ready.

## Pre-Deployment Checklist

### Content Verification
- [ ] All text content is accurate and up-to-date
- [ ] Contact email (steel@illinois.edu) is correct
- [ ] Office locations and room numbers are correct
- [ ] All publication information is accurate
- [ ] DOI links work for all publications
- [ ] External links (Google Scholar, ORCID, GitHub) work
- [ ] Lab description and tagline are approved

### Images and Media
- [ ] Logo displays correctly (`images/logo.png`)
- [ ] Hero image loads (`images/hero-image.jpg`)
- [ ] Headshot photo is present (`images/steel-headshot.jpg`)
- [ ] All images are optimized for web (reasonable file sizes)
- [ ] CV PDF is in place (`assets/steel_cv.pdf`) - **IMPORTANT: Add this file**

### Technical Checks
- [ ] Test website locally in browser
- [ ] Test on Chrome
- [ ] Test on Safari
- [ ] Test on Firefox
- [ ] Test on mobile device (or use browser dev tools)
- [ ] Mobile menu works correctly
- [ ] Publications search works
- [ ] Publications year filter works
- [ ] All navigation links work
- [ ] Footer links work
- [ ] Smooth scrolling works

### Responsive Design
- [ ] Website looks good on desktop (1920px+)
- [ ] Website looks good on laptop (1366px)
- [ ] Website looks good on tablet (768px)
- [ ] Website looks good on mobile (375px)
- [ ] Images scale properly at all sizes
- [ ] Text is readable at all sizes
- [ ] No horizontal scrolling on mobile

### SEO and Performance
- [ ] Page titles are descriptive
- [ ] Meta descriptions are present
- [ ] Images have alt text
- [ ] Page loads quickly (< 3 seconds)
- [ ] No console errors in browser dev tools
- [ ] All resources load (check Network tab)

## Deployment Steps

### 1. Create GitHub Repository
```bash
# In your terminal, from the website directory
git init
git add .
git commit -m "Initial commit: The Steel Lab website"
```

### 2. Create Repo on GitHub
1. Go to https://github.com/the-steel-lab
2. Click "New repository"
3. Name it "website" or "steel-lab-website"
4. Don't initialize with README (you already have one)
5. Click "Create repository"

### 3. Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/the-steel-lab/website.git
git push -u origin main
```

### 4. Enable GitHub Pages
1. Go to repository Settings
2. Click "Pages" in sidebar
3. Under "Source", select "main" branch
4. Select "/ (root)" folder
5. Click "Save"
6. Wait 2-5 minutes for deployment

### 5. Verify Deployment
- [ ] Visit: `https://the-steel-lab.github.io/website/`
- [ ] All pages load correctly
- [ ] Images display
- [ ] Links work
- [ ] Navigation functions

## Post-Deployment

### Immediate Actions
- [ ] Share website URL with lab members
- [ ] Test from different devices
- [ ] Monitor for any broken links or errors
- [ ] Add website to email signatures
- [ ] Update departmental directory with website link

### Optional: Custom Domain
If you want to use a custom domain (e.g., steellab.illinois.edu):

1. **Add CNAME file:**
   ```bash
   echo "steellab.illinois.edu" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

2. **Configure DNS with IT:**
   - Contact UIUC IT department
   - Request CNAME record: `steellab.illinois.edu` → `the-steel-lab.github.io`
   - Wait for DNS propagation (up to 24 hours)

3. **Enable HTTPS:**
   - In GitHub Pages settings, check "Enforce HTTPS"

### Analytics (Optional)
To track visitors, add Google Analytics:

1. Create Google Analytics account
2. Get tracking ID (G-XXXXXXXXXX)
3. Add to all HTML files before `</head>`:
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

## Maintenance Schedule

### Weekly
- [ ] Check for and respond to any inquiries

### Monthly
- [ ] Review and update publications
- [ ] Check all links still work
- [ ] Update team member information if changed

### Semester
- [ ] Review all content for accuracy
- [ ] Update research descriptions
- [ ] Refresh any outdated information
- [ ] Check image optimization

### Annually
- [ ] Major content review
- [ ] Update copyright year in footer
- [ ] Refresh design if needed
- [ ] Review and update CV

## Troubleshooting

### Site Not Showing After Deployment
1. Wait 5-10 minutes (initial deployment takes time)
2. Check GitHub Actions tab for build errors
3. Verify GitHub Pages settings
4. Try hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### Images Not Loading
1. Check file paths are correct
2. Verify images are in `images/` folder
3. Check file names match exactly (case-sensitive)
4. Clear browser cache

### Mobile Menu Not Working
1. Check browser console for JavaScript errors
2. Verify `js/main.js` is loading
3. Test in different browsers

### Changes Not Appearing
1. Wait a few minutes for GitHub Pages to rebuild
2. Clear browser cache
3. Try incognito/private browsing mode
4. Check that you pushed changes: `git status`

## Emergency Contacts

- **Primary**: Dr. Adam Steel - steel@illinois.edu
- **GitHub**: https://github.com/the-steel-lab
- **UIUC IT Support**: (if needed for domain/hosting issues)

## Success Metrics

After launch, track:
- [ ] Number of prospective student inquiries
- [ ] Publication page views
- [ ] Join Us page visits
- [ ] Average session duration
- [ ] Mobile vs desktop traffic

## Backup

Regularly back up your website:
```bash
# Clone to a backup location
git clone https://github.com/the-steel-lab/website.git steel-lab-website-backup

# Or create a zip
zip -r steel-lab-website-$(date +%Y%m%d).zip . -x "*.git*" "*.DS_Store"
```

---

**Deployment Date**: _______________

**Deployed By**: _______________

**Live URL**: _______________

**Notes**:
_______________________________________________
_______________________________________________
_______________________________________________
