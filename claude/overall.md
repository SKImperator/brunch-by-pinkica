# Brunch by Pinkica - Deployment Guide

## Overview

This guide will help you deploy the "Brunch by Pinkica" website to Vercel using Next.js. Follow these steps carefully to maintain the exact same design.

## Prerequisites

- Node.js installed (v18 or higher recommended)
- Git installed
- A Vercel account (free tier is sufficient)
- Claude Code for assistance

---

## Step 1: Create Next.js Project

```bash
npx create-next-app@latest brunch-by-pinkica
```

When prompted, configure with these settings:

- ✅ Would you like to use TypeScript? → **Yes**
- ✅ Would you like to use ESLint? → **Yes**
- ✅ Would you like to use Tailwind CSS? → **Yes**
- ❌ Would you like to use `src/` directory? → **No**
- ✅ Would you like to use App Router? → **Yes**
- ❌ Would you like to customize the default import alias? → **No**

```bash
cd brunch-by-pinkica
```

---

## Step 2: Install Required Dependencies

```bash
npm install lucide-react
```

This installs the icon library used in the design.

---

## Step 3: Project Structure

Your project should have this structure:

```
brunch-by-pinkica/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── public/
├── components/
│   └── BrunchWebsite.tsx
├── package.json
└── tailwind.config.js
```

---

## Step 4: Create the Component

1. Create a `components` folder in the root directory:

```bash
mkdir components
```

2. Copy the `brunch-website.tsx` file content into `components/BrunchWebsite.tsx`
   - The file should be named `BrunchWebsite.tsx` (capital B, capital W)
   - Make sure all the code is exactly as provided

---

## Step 5: Update the Main Page

Replace the content of `app/page.tsx` with:

```typescript
import BrunchWebsite from "@/components/BrunchWebsite";

export default function Home() {
  return <BrunchWebsite />;
}
```

---

## Step 6: Update Metadata (SEO)

Update `app/layout.tsx` to include proper metadata:

```typescript
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brunch by Pinkica - Handcrafted Brunch Experiences",
  description:
    "Where every morning becomes magic. Handcrafted brunch experiences made with love, creativity, and the finest ingredients.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

---

## Step 7: Update Tailwind Configuration (Important!)

Update `tailwind.config.ts` to ensure all Tailwind classes work properly:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
```

---

## Step 8: Test Locally

Run the development server to ensure everything works:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000`

**Check that:**

- ✅ All sections are visible (Hero, Story, Menu, Contact)
- ✅ Navigation works smoothly
- ✅ Colors are correct (amber/orange gradients)
- ✅ Hover effects work
- ✅ Responsive design works on mobile view
- ✅ Smooth scrolling works between sections

---

## Step 9: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Brunch by Pinkica website"
```

---

## Step 10: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Login to Vercel:

```bash
vercel login
```

3. Deploy:

```bash
vercel
```

Follow the prompts:

- Set up and deploy? → **Yes**
- Which scope? → Choose your account
- Link to existing project? → **No**
- What's your project's name? → **brunch-by-pinkica**
- In which directory is your code located? → **./`** (press Enter)
- Want to override the settings? → **No**

4. Deploy to production:

```bash
vercel --prod
```

### Option B: Using Vercel Dashboard

1. Push your code to GitHub:

   - Create a new repository on GitHub
   - Follow GitHub's instructions to push your code

2. Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Click "Deploy"

---

## Step 11: Custom Domain (Optional)

If you want a custom domain like `brunchbypinkica.com`:

1. Go to your project on Vercel Dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow Vercel's instructions to update DNS records

---

## Customization Guide

### To Update Content:

**Business Hours** (line ~379):

```typescript
<p className="text-gray-600">Saturday - Sunday: 9:00 AM - 3:00 PM</p>
<p className="text-gray-600">Wednesday - Friday: 10:00 AM - 2:00 PM</p>
```

**Location** (line ~390):

```typescript
<p className="text-gray-600">123 Sunshine Avenue</p>
<p className="text-gray-600">Your City, ST 12345</p>
```

**Contact Info** (line ~401):

```typescript
<p className="text-gray-600">hello@brunchbypinkica.com</p>
<p className="text-gray-600">(555) 123-4567</p>
```

**Personal Story** (line ~172-198):
Update the text in the story section with Pinkica's real story.

**Menu Items** (line ~23-82):
Update the `menuItems` array with actual dishes, descriptions, and prices.

**Instagram Handle** (line ~417):

```typescript
<span className="font-semibold">@brunchbypinkica</span>
```

### To Change Colors:

The current color scheme uses Tailwind's amber and orange colors. To change:

- Primary color: Search for `amber-` and replace with another color (e.g., `rose-`, `purple-`, `teal-`)
- Accent color: Search for `orange-` and replace
- Gradient: Look for `from-amber-400 via-orange-400 to-pink-400` (line ~112)

---

## Troubleshooting

### Build Errors:

1. **"'use client' directive missing"**

   - Add `'use client';` at the very top of `BrunchWebsite.tsx`

2. **"Module not found: lucide-react"**

   - Run `npm install lucide-react`

3. **Tailwind classes not working**
   - Verify `tailwind.config.ts` includes `components/**/*.tsx`
   - Check that `globals.css` has Tailwind directives

### Deployment Issues:

1. **Build fails on Vercel**

   - Check build logs in Vercel dashboard
   - Ensure all dependencies are in `package.json`
   - Run `npm run build` locally first

2. **Site looks different when deployed**
   - Clear browser cache
   - Check if all imports are correct
   - Verify environment is production

---

## Maintenance

### To Update Content After Deployment:

1. Make changes locally
2. Test with `npm run dev`
3. Commit changes: `git add . && git commit -m "Update menu"`
4. Deploy: `vercel --prod` (CLI) or push to GitHub (auto-deploys)

### Performance Optimization:

The site is already optimized, but consider:

- Adding images in WebP format
- Using Next.js Image component for photos
- Implementing loading states for interactive elements

---

## Final Checklist

Before considering the site complete:

- [ ] Test on mobile devices
- [ ] Test on different browsers (Chrome, Safari, Firefox)
- [ ] Update all placeholder content with real information
- [ ] Test all navigation links
- [ ] Verify contact information is correct
- [ ] Check social media links work
- [ ] Test smooth scrolling
- [ ] Verify SEO metadata is correct
- [ ] Check site loads quickly
- [ ] Share link with friends for feedback

---

## Your Vercel URL

After deployment, your site will be available at:

- `https://brunch-by-pinkica.vercel.app`
- Or your custom domain if configured

---

## Support

If you encounter issues:

1. Use Claude Code to help debug
2. Check Vercel documentation: https://vercel.com/docs
3. Check Next.js documentation: https://nextjs.org/docs

---

## Pro Tips

1. **Add a 'use client' directive**: Since the component uses React hooks (useState, useEffect), add `'use client';` at the very top of `BrunchWebsite.tsx` for Next.js App Router.

2. **Preview deployments**: Every git push creates a preview deployment on Vercel - great for testing changes.

3. **Analytics**: Enable Vercel Analytics in your dashboard to see visitor statistics.

4. **Environment variables**: If you add backend features later, use Vercel's environment variables feature.

5. **Continuous deployment**: Once connected to GitHub, every push to main branch auto-deploys.

---

Good luck! This website will be a wonderful surprise for Pinkica. 🥞☕💗
