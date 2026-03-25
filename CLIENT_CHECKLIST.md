# Inkami Website - Client Implementation Checklist

Welcome! Your Inkami website is ready to launch. Follow this checklist to customize and deploy your site.

---

## ✅ Phase 1: Customization (1-2 hours)

### 1.1 Update Company Information

- [ ] **Phone Number**
  - File: `/app/contact/page.tsx` and `/app/page.tsx`
  - Find: `+1 (555) 123-4567`
  - Replace with: Your actual phone number

- [ ] **Email Address**
  - Files: Multiple pages
  - Find: `hello@inkami.com`
  - Replace with: Your actual email

- [ ] **Company Address**
  - File: `/app/contact/page.tsx`
  - Update address in contact info section
  - Add city, country if needed

- [ ] **Company Name**
  - File: `/app/layout.tsx`
  - Optional: Change if different from "Inkami Global Services"

### 1.2 Customize Colors (Optional)

If you want different brand colors:

- [ ] Edit `/app/globals.css`
- [ ] Find the color variables section (lines 7-13):
  ```css
  --deep-blue: #0F3D6E;           /* Change primary color */
  --innovation-teal: #0FA5A8;    /* Change accent color */
  --premium-gold: #D4A574;       /* Change secondary color */
  ```
- [ ] Replace with your brand colors

### 1.3 Review Content

- [ ] Homepage text - Does it match your messaging?
- [ ] BPO page - Accurate service descriptions?
- [ ] IT Services page - Correct capabilities listed?
- [ ] Digital Marketing page - Services match your offerings?
- [ ] Contact page - All contact info correct?

### 1.4 Add Your Logo (Optional)

If you want to add a logo:

1. Save your logo as: `/public/logo.png` (or .jpg)
2. Update `/app/page.tsx` and other pages
3. Replace text "Inkami" with: `<Image src="/logo.png" alt="Inkami" />`

---

## ✅ Phase 2: Testing (30 minutes)

### 2.1 Local Testing

- [ ] Install dependencies:
  ```bash
  pnpm install
  ```

- [ ] Start development server:
  ```bash
  pnpm dev
  ```

- [ ] Open browser to `http://localhost:3000`

- [ ] Test each page:
  - [ ] Homepage loads and looks good
  - [ ] BPO page displays correctly
  - [ ] IT Services page looks good
  - [ ] Digital Marketing page displays correctly
  - [ ] Contact page shows all fields

- [ ] Test mobile view:
  - [ ] Open DevTools (F12)
  - [ ] Click mobile icon
  - [ ] Test on iPhone SE (375px)
  - [ ] Test on iPad (768px)
  - [ ] Test on large screen (1440px)

- [ ] Test form:
  - [ ] Click "Contact" in navigation
  - [ ] Select a service type
  - [ ] Fill in all form fields
  - [ ] Click Submit
  - [ ] Verify success message appears

- [ ] Test navigation:
  - [ ] All links work
  - [ ] No broken links
  - [ ] Navigation menu appears on all pages

- [ ] Check for errors:
  - [ ] Open Developer Console (F12)
  - [ ] Should see no red errors
  - [ ] Should see "Ready in XXms" message

---

## ✅ Phase 3: Domain Setup (15 minutes)

### 3.1 Register Domain (if needed)

- [ ] Domain registered (e.g., inkami.com)
- [ ] Domain registrar accessible
- [ ] Have access to DNS settings

### 3.2 Point Domain to Vercel

- [ ] Vercel account created
- [ ] Project deployed to Vercel
- [ ] Go to Vercel Project Settings
- [ ] Click "Domains" tab
- [ ] Click "Add Domain"
- [ ] Enter your domain (e.g., inkami.com)
- [ ] Note the DNS records to add

### 3.3 Update DNS Records

At your domain registrar (GoDaddy, Namecheap, etc.):

- [ ] Log in to DNS management
- [ ] Find DNS/CNAME records section
- [ ] Add Vercel CNAME record:
  ```
  Type: CNAME
  Name: www (or @ for root)
  Value: cname.vercel.com
  ```
- [ ] Add DNS A records (for non-www):
  ```
  Type: A
  Name: @
  Value: 76.76.19.131
  ```
- [ ] Save changes
- [ ] Wait 15 minutes to 48 hours for propagation
- [ ] Test: Visit https://inkami.com

---

## ✅ Phase 4: Deployment (5 minutes)

### 4.1 Deploy to Vercel

**Option A: Using CLI (Easiest)**

- [ ] Open terminal
- [ ] Navigate to project folder
- [ ] Run: `vercel --prod`
- [ ] Follow prompts
- [ ] Wait for deployment to complete
- [ ] Visit provided URL

**Option B: GitHub (Recommended for Auto-Deploys)**

- [ ] Create GitHub account (if not already)
- [ ] Create new private repository
- [ ] Push your code to GitHub
- [ ] Go to Vercel dashboard
- [ ] Click "Add New Project"
- [ ] Select your GitHub repo
- [ ] Click "Deploy"
- [ ] Automatic deploys on every push

### 4.2 Verify Deployment

- [ ] Visit your deployed site
- [ ] All pages load (no 404 errors)
- [ ] Styles look correct
- [ ] Images appear
- [ ] Mobile view works
- [ ] Form submits successfully

---

## ✅ Phase 5: Optional Enhancements (1-2 hours)

### 5.1 Add Database (Capture Leads)

Want to save form submissions to a database?

- [ ] Create Supabase account at supabase.com
- [ ] Create new project
- [ ] Follow "DATABASE SETUP" in DEPLOYMENT.md
- [ ] Get connection credentials
- [ ] Add environment variables to Vercel
- [ ] Test form submission
- [ ] Verify data appears in Supabase

### 5.2 Add Email Notifications

Get notified when someone submits a form:

- [ ] Create Resend account (or SendGrid)
- [ ] Get API key
- [ ] Add to Vercel environment variables
- [ ] Update `/app/api/inquiries/route.ts`
- [ ] Test form submission
- [ ] Check you received email

### 5.3 Add Analytics

Monitor your website traffic:

- [ ] Analytics already running (Vercel Analytics)
- [ ] Visit Vercel dashboard → Analytics
- [ ] View page views, performance metrics

- [ ] Optional: Add Google Analytics
  - [ ] Create Google Analytics account
  - [ ] Get Measurement ID
  - [ ] Add Google Analytics script (see DEPLOYMENT.md)

### 5.4 Add Team Members

Give your team access:

- [ ] Go to Vercel Team Settings
- [ ] Click "Add Member"
- [ ] Enter team member email
- [ ] Set permissions

---

## ✅ Phase 6: Launch & Monitor (Ongoing)

### 6.1 Pre-Launch Checklist

- [ ] All pages customized
- [ ] Tested on mobile and desktop
- [ ] Forms working correctly
- [ ] Domain pointing to Vercel
- [ ] SSL certificate active (automatic)
- [ ] No console errors

### 6.2 Launch Day

- [ ] Deploy final version
- [ ] Announce website on social media
- [ ] Email announcement to contacts
- [ ] Add to email signature
- [ ] Update LinkedIn profile

### 6.3 Monitor Performance

- [ ] Check Vercel Analytics daily for first week
- [ ] Monitor form submissions
- [ ] Check server error logs
- [ ] Respond to form inquiries within 24 hours

---

## 📊 Useful Links

| Task | Link |
|------|------|
| **Vercel Dashboard** | https://vercel.com/dashboard |
| **Vercel Documentation** | https://vercel.com/docs |
| **Next.js Documentation** | https://nextjs.org/docs |
| **Supabase Console** | https://app.supabase.com |
| **Google Analytics** | https://analytics.google.com |
| **GitHub** | https://github.com |

---

## 🆘 Troubleshooting

### "Form not submitting"
1. Check browser console (F12) for errors
2. Verify all form fields are filled
3. Check internet connection
4. Try refreshing page

### "Site not loading"
1. Check domain DNS settings
2. Wait up to 48 hours for DNS propagation
3. Try visiting: https://inkami-XXXX.vercel.app (Vercel URL)

### "Styles look broken"
1. Clear browser cache (Ctrl+Shift+Delete)
2. Refresh page (Ctrl+F5)
3. Try different browser

### "Mobile view doesn't look right"
1. Check viewport meta tag in layout.tsx
2. Test in actual mobile device
3. Check Tailwind responsive classes

### "Need to change something"
1. Edit files locally
2. Test with `pnpm dev`
3. Push to GitHub (auto-deploys)
4. Or run `vercel --prod`

---

## 📞 Support Resources

- **Documentation Files:**
  - `README.md` - Project setup
  - `DEPLOYMENT.md` - Deployment guide
  - `ARCHITECTURE.md` - Technical overview
  - `PROJECT_SUMMARY.md` - What was built
  - `QUICK_START.md` - 5-minute guide

- **External Help:**
  - Vercel Help: https://vercel.com/help
  - Next.js Discord: https://discord.gg/nextjs
  - Stack Overflow: Tag your question with `next.js` and `vercel`

---

## 🎉 Congratulations!

You've successfully:
- ✅ Customized your website
- ✅ Tested all functionality
- ✅ Deployed to production
- ✅ Set up your domain

Your Inkami website is now live! 

**Next Steps:**
1. Start driving traffic to your site
2. Monitor form submissions
3. Follow up with leads quickly
4. Iterate based on feedback

---

**Last Updated:** March 2026  
**Questions?** See the documentation files or contact your development team.
