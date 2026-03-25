# Inkami Website - Quick Start Guide

## 🚀 Deploy in 5 Minutes

### Step 1: Install & Test (2 min)
```bash
pnpm install
pnpm dev
```
Visit `http://localhost:3000` to verify everything works.

### Step 2: Deploy (2 min)
```bash
vercel --prod
```
Your site is now live!

### Step 3: Set Custom Domain (1 min)
1. Go to Vercel Dashboard
2. Project Settings → Domains
3. Add `inkami.com`
4. Update DNS records at your registrar

---

## 📄 What You Get

✅ **5 Complete Pages**
- Homepage with hero and services overview
- BPO Division (detailed services + metrics)
- IT Solutions page
- Digital Marketing page
- Contact form with multi-step wizard

✅ **Professional Design**
- Enterprise color palette
- Mobile responsive
- Fast performance
- SEO optimized

✅ **Ready to Integrate**
- Contact form API endpoint
- Supabase integration guide
- Google Analytics ready
- Email notification setup

---

## 🔧 Important Files

| File | Purpose |
|------|---------|
| `/app/page.tsx` | Homepage |
| `/app/bpo/page.tsx` | BPO page |
| `/app/services/it/page.tsx` | IT services |
| `/app/services/digital-marketing/page.tsx` | Digital marketing |
| `/app/contact/page.tsx` | Contact form |
| `/app/api/inquiries/route.ts` | Form API |
| `/app/globals.css` | Colors & styles |
| `DEPLOYMENT.md` | Full deployment guide |

---

## 🎨 Customize Your Brand

### Change Colors
Edit `/app/globals.css`:
```css
--deep-blue: #0F3D6E;           /* Main color */
--innovation-teal: #0FA5A8;    /* Accent */
--premium-gold: #D4A574;       /* Secondary */
```

### Update Company Info
Search & replace:
- `"+1 (555) 123-4567"` → Your phone
- `"hello@inkami.com"` → Your email
- `"Inkami Global Services"` → Your company

---

## 📱 Test Checklist

- [ ] Homepage loads fast
- [ ] All page links work
- [ ] Mobile view looks good
- [ ] Contact form submits
- [ ] No console errors
- [ ] Styles look professional

---

## 🌐 Deploy to Vercel

### Option A: CLI (Easiest)
```bash
npm install -g vercel
vercel --prod
```

### Option B: GitHub Auto-Deploy
```bash
git push origin main
```
(Vercel will auto-deploy on push)

### Option C: Manual Upload
1. Go to https://vercel.com
2. Click "Add New Project"
3. Upload project folder
4. Click "Deploy"

---

## 🗄️ Add Database (Optional)

Want to capture leads in a database?

1. **Create Supabase account** at supabase.com
2. **Run SQL** to create `leads` table (see DEPLOYMENT.md)
3. **Add env variables** to Vercel:
   ```
   NEXT_PUBLIC_SUPABASE_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY
   SUPABASE_SERVICE_KEY
   ```
4. **Update API route** (code in DEPLOYMENT.md)
5. **Redeploy**: `vercel --prod`

---

## 📊 Analytics

Vercel Analytics is built-in and tracking automatically:
- Go to your Vercel dashboard
- Click "Analytics" tab
- See page views, performance metrics, etc.

---

## ✉️ Email Notifications (Optional)

Notified when forms are submitted:

1. **Using Resend** (recommended):
   - Get API key at resend.com
   - Add to environment variables
   - Update API route

2. **Using SendGrid**:
   - Get API key at sendgrid.com
   - Update API route

3. **Using Gmail**:
   - Configure in Supabase
   - Enable email triggers

See DEPLOYMENT.md for code examples.

---

## 🚨 Common Issues

**"Pages not loading"**
- Run: `pnpm install && pnpm dev`
- Check for syntax errors in files

**"Forms not submitting"**
- Check browser console for errors
- Verify API endpoint works
- Test in development first

**"Styles look weird"**
- Clear browser cache (Ctrl+Shift+R)
- Rebuild: `pnpm dev`

**"Domain not working"**
- Wait for DNS propagation (up to 48h)
- Verify domain added in Vercel
- Check SSL certificate status

---

## 📞 Need Help?

- **Deployment issues**: Read DEPLOYMENT.md
- **Styling questions**: Check `/app/globals.css`
- **Need more features**: See PROJECT_SUMMARY.md
- **Vercel docs**: https://vercel.com/docs
- **Next.js docs**: https://nextjs.org/docs

---

## 🎯 Next Steps

1. ✅ Customize company info
2. ✅ Update colors to match brand
3. ✅ Deploy to Vercel
4. ✅ Set custom domain
5. ✅ (Optional) Add Supabase for leads
6. ✅ Monitor analytics

---

**Time to deploy: ~5 minutes**  
**Time to customize: ~15 minutes**  
**Total time to launch: ~20 minutes**

Good luck! 🚀
