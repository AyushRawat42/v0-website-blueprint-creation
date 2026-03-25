import Link from 'next/link'
import { ArrowRight, TrendingUp, Target, BarChart3, Search, Mail, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function DigitalMarketingPage() {
  return (
    <main>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-2xl font-bold" style={{ color: '#0F3D6E' }}>
            Inkami
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-gray-700 hover:text-gray-900">
              Home
            </Link>
            <Link href="/contact" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32" style={{ backgroundColor: '#D4A574' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Digital Marketing
            </h1>
            <p className="mt-6 text-xl text-white/90">
              Data-driven marketing strategies that drive qualified leads, increase conversions, and maximize ROI for your business.
            </p>
            <div className="mt-10">
              <Link href="/contact">
                <Button className="bg-white text-amber-600 hover:bg-gray-100">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Our Marketing Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="border border-gray-200 rounded-lg p-8">
              <Search className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">SEO Optimization</h3>
              <p className="mt-4 text-gray-600">
                Increase organic visibility and drive qualified traffic from search engines. Technical and content-driven strategies.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• Keyword research & strategy</li>
                <li>• On-page & technical SEO</li>
                <li>• Link building & authority</li>
                <li>• Monthly performance reports</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <Target className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">Paid Advertising</h3>
              <p className="mt-4 text-gray-600">
                Strategic paid campaigns across Google, Facebook, LinkedIn, and more. Optimized for conversions and ROI.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• Google Ads & PPC management</li>
                <li>• Social media advertising</li>
                <li>• Retargeting campaigns</li>
                <li>• Bid optimization & scaling</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <Mail className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">Email Marketing</h3>
              <p className="mt-4 text-gray-600">
                Automated email campaigns that nurture leads and drive customer retention and repeat business.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• Email campaign management</li>
                <li>• Automation & segmentation</li>
                <li>• A/B testing & optimization</li>
                <li>• List building & management</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <BarChart3 className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">Analytics & Reporting</h3>
              <p className="mt-4 text-gray-600">
                Comprehensive tracking and reporting that shows exactly where your leads and sales come from.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• GA4 & conversion tracking</li>
                <li>• Custom dashboards</li>
                <li>• Monthly performance reviews</li>
                <li>• ROI analysis & optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Generation Focus */}
      <section className="py-20 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Lead Generation Expertise</h2>
          <p className="text-lg text-gray-600 max-w-3xl mb-8">
            Our specialized lead generation services combine multiple channels to identify, qualify, and nurture high-value prospects for your business.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Multi-Channel Approach</h3>
              <p className="text-gray-600">Integrated campaigns across organic, paid, email, and content channels to maximize lead volume.</p>
            </div>
            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Lead Qualification</h3>
              <p className="text-gray-600">Advanced scoring and qualification ensures your sales team focuses on the highest-value prospects.</p>
            </div>
            <div className="bg-white rounded-lg p-8 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Optimization</h3>
              <p className="text-gray-600">Continuous testing and optimization increases lead quality and conversion rates over time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-32" style={{ backgroundColor: '#D4A574' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Grow Your Business?</h2>
          <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto">
            Let's create a data-driven marketing strategy that drives results for your business.
          </p>
          <div className="mt-10">
            <Link href="/contact">
              <Button className="bg-white text-amber-600 hover:bg-gray-100">
                Get Marketing Strategy <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm">
            <p>&copy; 2026 Inkami Global Services Pvt Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
