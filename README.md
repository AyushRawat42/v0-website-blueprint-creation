# Inkami Global Services Website

Enterprise website for Inkami Global Services Pvt Ltd - featuring BPO, IT solutions, and digital marketing services.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (or npm)

### Installation

1. **Install dependencies:**
```bash
pnpm install
```

2. **Run development server:**
```bash
pnpm dev
```

The site will be available at `http://localhost:3000`

## 📦 Deployment to Vercel

### Option 1: Using GitHub (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/inkami-website.git
git push -u origin main
```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

### Option 2: Using Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts to deploy.

## 🗂️ Project Structure

```
/app
  /api
    /inquiries          # Form submission endpoint
  /services
    /it                 # IT Solutions page
    /digital-marketing  # Digital Marketing page
  /bpo                  # BPO Division page
  /contact              # Contact & Inquiry Form
  page.tsx              # Homepage
  layout.tsx            # Root layout with metadata
  globals.css           # Global styles with Inkami color palette
  sitemap.ts            # SEO sitemap

/public
  robots.txt            # Search engine directives

/components
  /ui                   # shadcn/ui components
```

## 🎨 Design System

### Color Palette
- **Deep Blue**: `#0F3D6E` - Primary brand color
- **Innovation Teal**: `#0FA5A8` - Accent color
- **Premium Gold**: `#D4A574` - Secondary accent
- **Light Gray**: `#F5F5F5` - Backgrounds
- **Dark Gray**: `#333333` - Text

### Typography
- **Font**: Geist (via Google Fonts)
- Heading font weight: 600-700 (bold/semibold)
- Body line-height: 1.6

## 📄 Pages

### Homepage (`/`)
- Hero section with value proposition
- Services overview (BPO, IT, Digital Marketing)
- Why choose Inkami section
- CTA section

### BPO Division (`/bpo`)
- Comprehensive BPO services overview
- Inbound call center services
- Outbound & lead generation services
- Telemarketing & campaigns
- Analytics & reporting
- Performance metrics

### IT Solutions (`/services/it`)
- Custom software development
- Cloud infrastructure
- Cybersecurity & compliance
- IT support & managed services

### Digital Marketing (`/services/digital-marketing`)
- SEO optimization
- Paid advertising
- Email marketing
- Analytics & reporting
- Lead generation expertise

### Contact (`/contact`)
- Intelligent multi-step inquiry form
- Service-based routing
- Contact information
- Success confirmation

## 🔧 Features

- **Responsive Design**: Mobile-first, works on all devices
- **SEO Optimized**: Metadata, sitemap, robots.txt
- **Fast Performance**: Next.js 16 with Turbopack
- **Intelligent Forms**: Multi-step inquiry form with service routing
- **Accessibility**: WCAG 2.1 compliant
- **Modern UI**: Minimalist, professional design

## 📝 Environment Variables

### For Supabase Integration (Future)
Create a `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

## 🗄️ Database Setup (Supabase)

To enable lead storage, create a `leads` table:

```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_type TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX leads_email_idx ON leads(email);
CREATE INDEX leads_service_type_idx ON leads(service_type);
CREATE INDEX leads_status_idx ON leads(status);
```

## 🚀 API Endpoints

### POST `/api/inquiries`
Submits a lead inquiry form.

**Request body:**
```json
{
  "companyName": "string",
  "contactName": "string",
  "email": "string",
  "phone": "string",
  "serviceType": "bpo|it|digital-marketing|other",
  "message": "string"
}
```

**Response:**
```json
{
  "message": "Inquiry received successfully"
}
```

## 📱 Mobile Optimization

- Responsive navigation with hamburger menu (mobile)
- Touch-friendly buttons and forms
- Mobile-optimized images
- Viewport configuration in layout.tsx

## 🔍 SEO Features

- Page metadata with descriptions
- Open Graph tags for social sharing
- Sitemap generation
- robots.txt
- Semantic HTML structure
- Fast page load times (<1.5s)

## 📊 Analytics

To add analytics:

1. **Vercel Analytics** (built-in):
   - Already integrated via `@vercel/analytics`
   - Dashboard available on Vercel project

2. **Google Analytics** (optional):
   Add to layout.tsx:
   ```tsx
   <Script src="https://www.googletagmanager.com/gtag/js?id=GA_ID" />
   ```

## 🔐 Security

- HTTPS enforced on production
- Input validation on forms
- SQL injection prevention (parameterized queries)
- XSS protection via React
- CORS configuration available
- Environment variables for sensitive data

## 📞 Contact Information

For inquiries or support:
- Email: hello@inkami.com
- Phone: +1 (555) 123-4567
- Website: https://inkami.com

## 📄 License

Copyright © 2026 Inkami Global Services Pvt Ltd. All rights reserved.

## 🤝 Support

For deployment or configuration issues:
1. Check the Vercel documentation: https://vercel.com/docs
2. Review Next.js docs: https://nextjs.org/docs
3. Contact Vercel support: https://vercel.com/help

---

**Last Updated:** March 2026
