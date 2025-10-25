# Brunch by Pinkica - Deployment Checklist

## ✅ Pre-Deployment Steps

### 1. Test the Build Locally
```bash
cd brunch-by-pinkica
npm run build
npm start
```
Verify the production build runs without errors at [http://localhost:3000](http://localhost:3000)

### 2. Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Brunch by Pinkica website"
```

### 3. Create GitHub Repository
```bash
# Option A: Using GitHub CLI
gh repo create brunch-by-pinkica --public --source=. --push

# Option B: Manual
# 1. Go to https://github.com/new
# 2. Create repository named "brunch-by-pinkica"
# 3. Run these commands:
git remote add origin https://github.com/YOUR_USERNAME/brunch-by-pinkica.git
git branch -M main
git push -u origin main
```

---

## 🚀 Deploy to Vercel (Fastest Option)

### 4. Install Vercel CLI
```bash
npm install -g vercel
```

### 5. Login to Vercel
```bash
vercel login
```

### 6. Deploy to Production
```bash
vercel --prod
```

Follow the prompts:
- Set up and deploy: **Y**
- Which scope: **Select your account**
- Link to existing project: **N**
- Project name: **brunch-by-pinkica**
- Directory: **./** (default)
- Override settings: **N**

Your site will be live at: `https://brunch-by-pinkica.vercel.app`

---

## 🌐 Alternative: Deploy to Netlify

### 7. Install Netlify CLI
```bash
npm install -g netlify-cli
```

### 8. Login to Netlify
```bash
netlify login
```

### 9. Deploy to Production
```bash
netlify init
```

Follow the prompts and then:
```bash
netlify deploy --prod
```

---

## 🔧 Post-Deployment Configuration

### 10. Set Up Custom Domain (Optional)
**If using Vercel:**
1. Go to your project dashboard on Vercel
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed

**If using Netlify:**
1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow DNS configuration steps

### 11. Configure Environment Variables (If needed later)
```bash
# For Vercel
vercel env add VARIABLE_NAME

# For Netlify
netlify env:set VARIABLE_NAME value
```

### 12. Enable Analytics
**Vercel Analytics (Free):**
```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## 🧪 Verify Deployment

### 13. Test Production Site
- [ ] Check all navigation links work
- [ ] Test smooth scrolling to sections
- [ ] Verify mobile responsiveness
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Validate contact information displays correctly
- [ ] Check Instagram link works

### 14. Run Performance Audit
```bash
# Using Lighthouse
lighthouse https://your-site-url.vercel.app --view

# Or use Google PageSpeed Insights
# Visit: https://pagespeed.web.dev/
```

### 15. SEO Checklist
- [ ] Verify meta title appears correctly in browser tab
- [ ] Check meta description (view page source)
- [ ] Test social media preview using https://metatags.io/
- [ ] Submit sitemap to Google Search Console

---

## 📊 Monitoring & Maintenance

### 16. Set Up Continuous Deployment
Both Vercel and Netlify automatically redeploy when you push to GitHub:
```bash
# Make changes
git add .
git commit -m "Update menu items"
git push
```
Your site will automatically rebuild and deploy!

### 17. Monitor Site Health
**Vercel Dashboard:**
- View deployment logs
- Monitor bandwidth usage
- Check build times

**Netlify Dashboard:**
- Analytics overview
- Deploy logs
- Form submissions (if added)

### 18. Backup & Version Control
```bash
# Regular commits
git add .
git commit -m "Description of changes"
git push

# Create tags for major releases
git tag -a v1.0.0 -m "Initial production release"
git push --tags
```

---

## 🎯 Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build           # Create production build
npm start               # Run production build locally

# Deployment
vercel --prod           # Deploy to Vercel production
netlify deploy --prod   # Deploy to Netlify production

# Git
git status              # Check changes
git add .               # Stage all changes
git commit -m "msg"     # Commit changes
git push                # Push to GitHub (triggers auto-deploy)
```

---

## 🆘 Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Deployment Issues
```bash
# Check build logs in Vercel/Netlify dashboard
# Verify all dependencies are in package.json
# Ensure Node version compatibility (check package.json engines)
```

### Update Dependencies
```bash
npm update              # Update minor versions
npm outdated            # Check for outdated packages
```

---

## ✨ You're Done!

Your website is now live and accessible worldwide. Share your URL with customers and start growing your brunch business! 🥞☕️

**Next Step:** Customize the content (contact info, menu items, hours) and push changes to auto-deploy updates.
