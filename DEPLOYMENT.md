# Inkami Global Services - Deployment Guide

Complete guide to deploy the Inkami website to Vercel, with optional Supabase integration for lead capture.

## 📋 Pre-Deployment Checklist

- [ ] All pages are working in development (`pnpm dev`)
- [ ] Forms submit successfully (currently logs to console)
- [ ] Navigation links are working
- [ ] Mobile responsive design verified
- [ ] Images are loading correctly
- [ ] No console errors

## 🚀 Step 1: Deploy to Vercel (Basic)

### Option A: Direct Vercel Deployment

1. **Ensure everything is committed:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   ```

2. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Follow prompts:**
   - Confirm project name
   - Link to existing Vercel project (or create new)
   - Choose production environment

### Option B: GitHub Integration (Recommended for Auto-Deploys)

1. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/inkami-website.git
   git branch -M main
   git push -u origin main
   ```

2. **On Vercel Dashboard:**
   - Go to https://vercel.com
   - Click "Add New Project"
   - Select "Import Git Repository"
   - Choose your GitHub repository
   - Click "Deploy"

3. **Automatic Deploys:**
   - Every push to `main` auto-deploys
   - Preview URLs for pull requests

## 🔧 Step 2: Configure Custom Domain

1. **In Vercel Dashboard:**
   - Go to Project Settings → Domains
   - Click "Add Domain"
   - Enter `inkami.com` (or your domain)

2. **Update DNS Records** (at your domain registrar):
   ```
   Type: CNAME
   Name: www (or @)
   Value: cname.vercel.com
   ```

3. **Wait for DNS propagation** (5-48 hours typically)

## 🗄️ Step 3: Enable Supabase Integration (For Lead Capture)

### 3a. Create Supabase Project

1. **Go to [supabase.com](https://supabase.com)**
2. **Create new project:**
   - Organization: Your organization
   - Project name: `inkami-website` or similar
   - Database password: Generate strong password
   - Region: Closest to your users
   - Click "Create new project"

3. **Wait for database creation** (2-3 minutes)

### 3b. Create Leads Table

In Supabase SQL Editor, run:

```sql
-- Create leads table
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_type TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX leads_email_idx ON public.leads(email);
CREATE INDEX leads_service_type_idx ON public.leads(service_type);
CREATE INDEX leads_status_idx ON public.leads(status);
CREATE INDEX leads_created_at_idx ON public.leads(created_at);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Create policy for inserting leads (public)
CREATE POLICY "Allow public to insert leads"
  ON public.leads
  FOR INSERT
  WITH CHECK (true);

-- Create policy for reading leads (authenticated only)
CREATE POLICY "Allow authenticated users to read leads"
  ON public.leads
  FOR SELECT
  USING (auth.role() = 'authenticated');
```

### 3c. Get Supabase Credentials

1. **In Supabase Dashboard:**
   - Go to Settings → API
   - Copy `Project URL`
   - Copy `anon` public API key

2. **In Vercel Dashboard:**
   - Go to Project Settings → Environment Variables
   - Add new variables:
     ```
     NEXT_PUBLIC_SUPABASE_URL = [Project URL]
     NEXT_PUBLIC_SUPABASE_ANON_KEY = [anon key]
     SUPABASE_SERVICE_KEY = [service_role key]
     ```

3. **Redeploy:**
   ```bash
   vercel --prod
   ```

### 3d: Update API Route

Replace the contents of `/app/api/inquiries/route.ts` with:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY

const supabase = createClient(supabaseUrl!, supabaseServiceKey!)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { companyName, contactName, email, phone, serviceType, message } = body

    // Validation
    if (!companyName || !contactName || !email || !phone || !serviceType || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Insert into Supabase
    const { data, error } = await supabase.from('leads').insert([
      {
        company_name: companyName,
        contact_name: contactName,
        email,
        phone,
        service_type: serviceType,
        message,
        status: 'new',
      }
    ]).select()

    if (error) {
      console.error('[v0] Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to save inquiry' },
        { status: 500 }
      )
    }

    console.log('[v0] Lead saved:', data)

    return NextResponse.json(
      { message: 'Inquiry received successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[v0] Error processing inquiry:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

## ✅ Step 4: Verification

### Check Deployment Success:

1. **Visit your deployed URL:**
   - https://inkami.com (or your domain)
   - Check that all pages load
   - Test responsive design

2. **Test Forms:**
   - Go to `/contact`
   - Fill out form with test data
   - Verify submission works

3. **Check Supabase (if integrated):**
   - Go to Supabase dashboard
   - Look at `leads` table
   - Verify new records appear

4. **Vercel Analytics:**
   - Go to Vercel project dashboard
   - Check analytics are tracking
   - View page load metrics

## 🔍 Post-Deployment: SEO & Performance

### 1. Verify SEO Settings:

```bash
# Check sitemap is accessible
curl https://inkami.com/sitemap.xml

# Check robots.txt
curl https://inkami.com/robots.txt
```

### 2. Test Performance:

- Use [PageSpeed Insights](https://pagespeed.web.dev/)
- Target: >90 desktop score
- Check Core Web Vitals

### 3. Google Search Console:

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add property: `https://inkami.com`
3. Verify with DNS record or HTML file
4. Submit sitemap

### 4. Monitor Uptime:

Set up monitoring:
- [Uptime Robot](https://uptimerobot.com) (free)
- Check status: `https://inkami.com/api/health` (optional endpoint)

## 📊 Setting Up Analytics

### Vercel Analytics (Built-In)

Already configured. Check on Vercel dashboard:
- Project → Analytics
- View page views, response times, etc.

### Google Analytics (Optional)

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get Measurement ID: `G-XXXXXXXXXX`
3. Add to layout.tsx:

```tsx
import Script from 'next/script'

// In your RootLayout component:
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

## 🔐 Security Checklist

- [ ] All environment variables are secrets (not in code)
- [ ] HTTPS enforced (automatic on Vercel)
- [ ] CORS configured for API
- [ ] Database RLS policies enabled
- [ ] No sensitive data in logs
- [ ] Rate limiting on forms (optional)

## 🚨 Troubleshooting

### Forms not submitting:
1. Check browser console for errors
2. Verify Supabase credentials in Vercel
3. Check Supabase RLS policies
4. Review API logs in Vercel

### Domain not working:
1. Check DNS propagation: https://mxtoolbox.com
2. Verify domain is added in Vercel settings
3. Check certificate status (should be auto-issued)

### Slow page loads:
1. Check Vercel analytics dashboard
2. Use [PageSpeed Insights](https://pagespeed.web.dev/)
3. Optimize images (consider using Vercel Image Optimization)
4. Enable caching headers

### Database connection issues:
1. Verify NEXT_PUBLIC_SUPABASE_URL is correct
2. Check Supabase project is running
3. Verify IP whitelist (Supabase → Settings → Database)
4. Test connection string locally

## 📝 Maintenance Tasks

### Daily:
- Monitor error rates in Vercel
- Check form submissions

### Weekly:
- Review analytics
- Check database growth

### Monthly:
- Update dependencies: `pnpm update`
- Review security advisories: `npm audit`
- Check PageSpeed scores

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Vercel Support**: https://vercel.com/help

---

**Deployment estimated time:** 15-30 minutes  
**Last Updated:** March 2026
