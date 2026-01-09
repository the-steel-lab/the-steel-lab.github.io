# Step-by-Step Guide: Building Your Lab Website with Claude Code

## Prerequisites Setup

### 1. Install Claude Code
If you haven't already installed Claude Code:

**For Mac/Linux:**
```bash
curl -sL https://install.claude.ai/code | sh
```

**For Windows:**
Download the installer from https://claude.ai/code

### 2. Verify Installation
```bash
claude-code --version
```

### 3. Set Up GitHub Account (if needed)
- Go to https://github.com
- Create an account if you don't have one
- Verify your email address

### 4. Install Git (if needed)
**Mac:**
```bash
brew install git
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install git
```

**Windows:**
Download from https://git-scm.com/download/win

## Part 1: Initial Project Setup

### Step 1: Create Project Directory
```bash
# Create a directory for your website project
mkdir steel-lab-website
cd steel-lab-website
```

### Step 2: Initialize Git Repository
```bash
git init
git branch -M main
```

### Step 3: Prepare Your Assets
```bash
# Create an images directory
mkdir images

# Copy your logo to the images directory
# (Replace path below with actual path to your logo file)
cp /path/to/steel-lab-temp1Asset_1_4x.png images/logo.png
```

### Step 4: Place the Specification File
Copy the specification file I created into your project directory:
```bash
cp /path/to/steel-lab-website-spec.md .
```

## Part 2: Using Claude Code

### Step 5: Launch Claude Code
From your project directory:
```bash
claude-code
```

This will open Claude Code in your terminal.

### Step 6: Give Claude Code the Initial Prompt

Copy and paste this prompt to Claude Code:

```
I need you to build a professional academic lab website for The Steel Lab. 

Please read the complete specification document in steel-lab-website-spec.md and build the entire website according to those specifications.

Key requirements:
1. Use the logo file in images/logo.png
2. Primary color is #4682b4 (steel blue)
3. Modern, vibrant, professional design
4. Fully responsive (mobile, tablet, desktop)
5. GitHub Pages compatible
6. Easy to update/maintain

Please start by:
1. Reading the full specification
2. Setting up the file structure
3. Building the HTML pages
4. Creating the CSS styling
5. Adding any necessary JavaScript
6. Creating a README with deployment instructions

Focus on creating a polished, professional site that makes a strong first impression.
```

### Step 7: Review and Iterate

Claude Code will start building your website. It will:
- Read the specification
- Create the file structure
- Build HTML pages
- Create styling
- Add interactivity

**During the process:**
- Review the code it creates
- Ask questions if you don't understand something
- Request changes: "Can you make the hero section larger?"
- Test the site: "Can you add a way for me to preview this locally?"

**Example follow-up prompts:**
- "Can you show me how to preview the site locally?"
- "The navigation menu needs more contrast"
- "Can you add smooth scroll animations?"
- "Make the publication list sortable by year"

### Step 8: Test Locally

Ask Claude Code:
```
How can I preview this website locally before deploying?
```

It will likely suggest:
```bash
# If using Python
python -m http.server 8000

# Or if you have Node.js
npx http-server
```

Then open: http://localhost:8000

## Part 3: Deploy to GitHub Pages

### Step 9: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `steel-lab` (or `yourusername.github.io` for main site)
3. Make it public
4. Don't initialize with README (you already have one)
5. Click "Create repository"

### Step 10: Connect Your Local Repository

GitHub will show you commands like these (use the ones from YOUR repository):
```bash
git remote add origin https://github.com/yourusername/steel-lab.git
```

### Step 11: Commit and Push Your Code

```bash
# Stage all files
git add .

# Commit with a message
git commit -m "Initial Steel Lab website"

# Push to GitHub
git push -u origin main
```

### Step 12: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Click "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Under "Branch", select "main" and "/ (root)" or "/docs" if code is in docs folder
6. Click "Save"

### Step 13: Wait for Deployment

- GitHub Pages will build your site (takes 1-5 minutes)
- Your site will be available at: `https://yourusername.github.io/steel-lab/`
- Or `https://yourusername.github.io/` if using username.github.io repository

## Part 4: Adding Your Personal Information

### Step 14: Update Contact Information

Ask Claude Code:
```
I need to update the contact information. Can you help me:
1. Add my email address: yourname@illinois.edu
2. Add my office location: [Building Name, Room Number]
3. Update the bio section with any additional information
```

### Step 15: Add Your Photo

```bash
# Add your photo to images folder
cp /path/to/your-photo.jpg images/adam-steel.jpg
```

Then tell Claude Code:
```
I've added my photo as images/adam-steel.jpg. Can you update the People page to display it?
```

### Step 16: Fine-tune Content

Continue iterating with Claude Code:
```
Can you:
- Make the research descriptions more concise
- Add icons to the research themes cards
- Improve the mobile menu animation
- Add a scroll-to-top button
```

## Part 5: Future Updates

### Adding Publications

Ask Claude Code:
```
I need to add a new publication to the publications page. Here's the citation:
[paste citation]

Can you add it to the appropriate year section?
```

### Adding Team Members

```
I need to add a new graduate student to the People page:
Name: [Name]
Program: PhD in Psychology
Interests: [Research interests]
Photo: images/student-name.jpg
```

### Making Design Changes

```
Can you:
- Change the primary color to a slightly darker blue
- Make the font size larger on mobile
- Add a news/updates section to the homepage
```

## Troubleshooting

### Site Not Showing Up on GitHub Pages

1. Check Settings > Pages - make sure it's enabled
2. Check the branch and folder are correct
3. Wait up to 10 minutes for first deploy
4. Check for build errors in the "Actions" tab

### Images Not Loading

```
The images aren't loading on GitHub Pages. Can you help me fix the image paths?
```

### Responsive Issues

```
The site doesn't look right on mobile. Can you check the responsive breakpoints?
```

## Advanced: Custom Domain (Optional)

If you want to use a custom domain like `steellab.org`:

1. Buy a domain from a registrar (Namecheap, Google Domains, etc.)
2. In your repository, create a file named `CNAME` with your domain
3. In your domain registrar, add these DNS records:
   - Type: A, Host: @, Value: 185.199.108.153
   - Type: A, Host: @, Value: 185.199.109.153
   - Type: A, Host: @, Value: 185.199.110.153
   - Type: A, Host: @, Value: 185.199.111.153
4. Wait 24-48 hours for DNS propagation

## Tips for Success

1. **Be Specific**: When asking Claude Code for changes, be as specific as possible
2. **Iterate**: Don't try to get everything perfect in one go
3. **Test Locally**: Always preview changes locally before pushing
4. **Version Control**: Commit frequently with good messages
5. **Ask Questions**: If you don't understand something Claude Code does, ask for explanation

## Getting Help

If you run into issues:

1. **Ask Claude Code**: "I'm getting this error: [error message]. Can you help?"
2. **GitHub Pages Docs**: https://docs.github.com/en/pages
3. **Claude Code Docs**: https://claude.ai/code/docs

## Maintenance Schedule

Regular updates to consider:
- **Weekly**: Check for typos, broken links
- **Monthly**: Add new publications, update news
- **Quarterly**: Review and update research descriptions
- **Yearly**: Update CV, refresh design if needed

---

## Quick Reference Commands

```bash
# Start Claude Code
claude-code

# Preview site locally
python -m http.server 8000

# Git workflow
git add .
git commit -m "Description of changes"
git push

# Check GitHub Pages status
# Go to: https://github.com/yourusername/repo-name/deployments
```

## Next Steps After Website is Live

1. Share the URL with colleagues for feedback
2. Add the URL to your email signature
3. Link to it from your department profile
4. Share on social media
5. Submit to academic search engines if desired

Good luck with your website! The combination of Claude Code and this specification should give you a professional, modern lab website quickly.
