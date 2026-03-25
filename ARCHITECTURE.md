# Inkami Website - Architecture Overview

## 🏗️ Application Structure

```
Inkami Website (Next.js 16)
│
├─ Pages Layer
│  ├─ / (Homepage)
│  │  ├─ Hero Section
│  │  ├─ Services Overview
│  │  ├─ Why Choose Us
│  │  └─ CTA Section
│  │
│  ├─ /bpo (BPO Division)
│  │  ├─ Hero Section
│  │  ├─ Core Services (4 cards)
│  │  ├─ Why Choose Inkami BPO
│  │  ├─ Performance Metrics
│  │  └─ CTA Section
│  │
│  ├─ /services/it (IT Solutions)
│  │  ├─ Hero Section
│  │  ├─ IT Capabilities (4 areas)
│  │  └─ CTA Section
│  │
│  ├─ /services/digital-marketing
│  │  ├─ Hero Section
│  │  ├─ Marketing Services (4 types)
│  │  ├─ Lead Generation Focus
│  │  └─ CTA Section
│  │
│  └─ /contact (Contact Form)
│     ├─ Contact Info
│     └─ Multi-Step Form
│        ├─ Service Selection
│        ├─ Details Collection
│        └─ Success Message
│
├─ API Layer
│  └─ /api/inquiries
│     └─ POST: Form submissions
│        ├─ Validation
│        ├─ Supabase integration (optional)
│        └─ Response
│
├─ Components Layer
│  ├─ UI Components (shadcn/ui)
│  │  ├─ Button
│  │  ├─ Card
│  │  ├─ Input
│  │  ├─ Textarea
│  │  └─ (50+ other components)
│  │
│  └─ Page Components
│     ├─ Navigation (in each page)
│     └─ Footer (in each page)
│
├─ Styling Layer
│  ├─ globals.css
│  │  ├─ Color system
│  │  ├─ Design tokens
│  │  └─ Tailwind config
│  │
│  └─ Tailwind CSS v4
│
├─ SEO Layer
│  ├─ sitemap.ts
│  ├─ robots.txt
│  ├─ metadata (in layout.tsx)
│  └─ Open Graph tags
│
└─ Hosting Layer
   ├─ Vercel (Deploy)
   ├─ Supabase (Database - optional)
   └─ Domain/DNS
```

## 📊 Data Flow

### Form Submission Flow
```
User Input (Contact Form)
    ↓
React State Management
    ↓
Form Validation
    ↓
API POST /api/inquiries
    ↓
Server-side Validation
    ↓
Supabase Insert (if configured)
    ↓
Success Response
    ↓
Success Page Display
```

### Page Request Flow
```
User Request
    ↓
Next.js Router
    ↓
Page Component Render
    ↓
Metadata Generation
    ↓
HTML/CSS/JS Sent
    ↓
Browser Render
    ↓
Hydration Complete
```

## 🎨 Design System

### Color Architecture
```
Inkami Color System
│
├─ Primary Brand Color
│  └─ Deep Blue (#0F3D6E)
│     ├─ Hero backgrounds
│     ├─ Primary buttons
│     └─ CTA elements
│
├─ Accent Colors
│  ├─ Innovation Teal (#0FA5A8)
│  │  ├─ Service highlights
│  │  └─ Secondary elements
│  │
│  └─ Premium Gold (#D4A574)
│     ├─ Digital Marketing section
│     └─ Accent icons
│
└─ Neutral Colors
   ├─ Light Gray (#F5F5F5) - Backgrounds
   ├─ White (#FFFFFF) - Cards
   └─ Dark Gray (#333333) - Text
```

### Typography Hierarchy
```
Headings (Geist Bold)
├─ H1: 48px/64px (Hero titles)
├─ H2: 32px/48px (Section titles)
├─ H3: 24px/32px (Card titles)
└─ H4: 18px/24px (Subsections)

Body Text (Geist Regular)
├─ Large: 18px, line-height 1.6
├─ Standard: 16px, line-height 1.6
└─ Small: 14px, line-height 1.6
```

## 🔄 Component Reusability

### Shared Components
```
Page Template
├─ Navigation (Navigation Bar)
│  └─ Logo + Links + CTA Button
├─ Hero Section
│  ├─ Title
│  ├─ Subtitle
│  ├─ CTA Button(s)
│  └─ Background
├─ Services Section
│  └─ Service Cards (variable count)
├─ Feature Section
│  └─ Feature Cards
└─ CTA Section
   ├─ Title
   ├─ Description
   └─ Primary Button

Footer (Shared)
├─ Links Grid
├─ Social Links
└─ Copyright
```

### UI Component Library
```
shadcn/ui Components Used:
├─ Button (all CTAs)
├─ Card (service cards, feature cards)
├─ Input (form fields)
├─ Textarea (messages)
├─ Icons via Lucide (hero icons)
└─ And many more pre-configured
```

## 🔐 Security Architecture

```
Security Layers
│
├─ Frontend Security
│  ├─ Input validation (React)
│  ├─ Form sanitization
│  └─ XSS prevention (React built-in)
│
├─ Network Security
│  ├─ HTTPS (Vercel enforced)
│  └─ CORS headers
│
├─ API Security
│  ├─ Input validation (server-side)
│  ├─ Email regex validation
│  ├─ Rate limiting (optional)
│  └─ Error handling
│
└─ Database Security (if using Supabase)
   ├─ Row Level Security (RLS)
   ├─ Environment variables
   ├─ Service role key (server-only)
   └─ Public key (client-only)
```

## 📈 Performance Architecture

```
Performance Optimization
│
├─ Code Level
│  ├─ Code splitting (Next.js automatic)
│  ├─ Tree shaking (unused code removal)
│  └─ CSS optimization
│
├─ Asset Level
│  ├─ Image optimization
│  ├─ Font optimization (Google Fonts)
│  └─ CSS/JS minification
│
├─ Network Level
│  ├─ CDN delivery (Vercel Edge Network)
│  ├─ Gzip compression
│  └─ Caching headers
│
└─ Build Level
   ├─ Turbopack (fast bundling)
   ├─ Static generation
   └─ Incremental Static Regeneration
```

## 🌐 Deployment Architecture

```
Development → GitHub → Vercel → Production
    ↓            ↓         ↓         ↓
localhost    Repository  Build    Live Site
  :3000      Version     Cache    (inkami.com)
             Control     Layer    with Edge
                                  Network
```

### Environment Structure
```
Environments:
│
├─ Development
│  ├─ Local machine
│  ├─ http://localhost:3000
│  └─ Full logs/debugging
│
├─ Preview
│  ├─ PR deployments
│  ├─ Unique preview URL
│  └─ Production-like environment
│
└─ Production
   ├─ Main branch
   ├─ https://inkami.com
   └─ CDN + Edge Functions
```

## 📱 Responsive Design Breakpoints

```
Mobile First Strategy:
│
├─ Mobile (< 640px)
│  ├─ Single column layouts
│  ├─ Stacked navigation
│  └─ Optimized touch targets
│
├─ Small (640px - 768px)
│  └─ Adjusted spacing
│
├─ Medium (768px - 1024px)
│  ├─ 2-column layouts
│  ├─ Full navigation
│  └─ Grid arrangements
│
└─ Large (> 1024px)
   ├─ Full layouts
   ├─ 3+ columns
   └─ Maximum content width
```

## 🔗 Routing Map

```
Route Structure (File-based):
│
├─ / 
│  └─ app/page.tsx
│
├─ /bpo
│  └─ app/bpo/page.tsx
│
├─ /services/it
│  └─ app/services/it/page.tsx
│
├─ /services/digital-marketing
│  └─ app/services/digital-marketing/page.tsx
│
├─ /contact
│  └─ app/contact/page.tsx
│
├─ /api/inquiries
│  └─ app/api/inquiries/route.ts
│
├─ /sitemap.xml (auto-generated)
│  └─ app/sitemap.ts
│
└─ /robots.txt
   └─ public/robots.txt
```

## 🔄 Integration Points

### Current Integrations
```
✅ Implemented:
├─ Vercel (Hosting & Analytics)
├─ Tailwind CSS (Styling)
├─ shadcn/ui (Components)
├─ Lucide (Icons)
└─ React Hook Form (Forms)

Ready for Integration:
├─ Supabase (Database)
├─ Google Analytics (Analytics)
├─ SendGrid/Resend (Email)
├─ Stripe (Payments - future)
└─ PostHog (Analytics - future)
```

### API Endpoints

```
/api/inquiries
├─ Method: POST
├─ Input: JSON body
│  ├─ companyName (string)
│  ├─ contactName (string)
│  ├─ email (string)
│  ├─ phone (string)
│  ├─ serviceType (string)
│  └─ message (string)
├─ Validation:
│  ├─ All fields required
│  ├─ Email format validation
│  └─ Error responses
└─ Output: JSON response
   ├─ Success: { message: "..." }
   └─ Error: { error: "..." }
```

## 📋 Metadata & SEO

```
SEO Implementation:
│
├─ Page Metadata (in each page)
│  ├─ Title
│  ├─ Description
│  ├─ Keywords
│  └─ Open Graph tags
│
├─ Sitemap Generation (sitemap.ts)
│  ├─ All pages listed
│  ├─ Change frequencies
│  └─ Priority levels
│
├─ robots.txt
│  ├─ Allow/Disallow rules
│  ├─ Sitemap location
│  └─ Crawl delays
│
└─ Structured Data (ready)
   ├─ Organization schema
   ├─ Service schema
   └─ FAQ schema
```

## 🎯 State Management

```
State Architecture:
│
├─ React State (local)
│  ├─ Form data (Contact page)
│  ├─ Form step (Contact wizard)
│  ├─ Loading states
│  └─ UI toggles
│
├─ URL State (querystrings)
│  └─ Currently not used
│
└─ Server State
   ├─ Supabase (when configured)
   └─ API responses
```

## 🔄 Event Flow

```
User Interactions:
│
├─ Navigation
│  ├─ Link click → Next.js router
│  └─ Page transition → instant
│
├─ Form Submission
│  ├─ Input validation (client)
│  ├─ API call (POST /api/inquiries)
│  ├─ Server validation
│  ├─ Database insert (if Supabase)
│  └─ Success/error response
│
└─ Button Interactions
   ├─ Hover effects
   ├─ Click animation
   └─ Navigation or form action
```

---

This architecture is designed for:
- ✅ **Scalability**: Easy to add new pages and features
- ✅ **Maintainability**: Clear folder structure and patterns
- ✅ **Performance**: Optimized build and delivery
- ✅ **Security**: Best practices at each layer
- ✅ **Flexibility**: Ready for multiple integrations

**Last Updated:** March 2026
