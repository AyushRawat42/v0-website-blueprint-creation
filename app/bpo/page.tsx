import Link from 'next/link'
import { ArrowRight, Check, Phone, Users, BarChart3, Target, Zap, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function BPOPage() {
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
            <Link href="#" className="text-sm text-gray-700 hover:text-gray-900">
              Services
            </Link>
            <Link href="/contact" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32" style={{ backgroundColor: '#0F3D6E' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              BPO Division
            </h1>
            <p className="mt-6 text-xl text-blue-100">
              Premium inbound/outbound call center, lead generation, and customer service solutions engineered for enterprise excellence.
            </p>
            <div className="mt-10">
              <Link href="/contact">
                <Button className="bg-white text-blue-600 hover:bg-gray-100">
                  Discuss Your Needs <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Our BPO Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Inbound Services */}
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#0FA5A8' }}>
                <Phone className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">Inbound Call Center</h3>
              <p className="mt-4 text-gray-600 leading-8">
                Customer service excellence at scale. Our inbound teams handle customer inquiries, technical support, order processing, and retention campaigns with industry-leading response times and satisfaction metrics.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">24/7 multilingual support</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Average response time &lt;15 seconds</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">CRM integration & custom workflows</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Quality assurance & compliance monitoring</span>
                </li>
              </ul>
            </div>

            {/* Outbound Services */}
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F3D6E' }}>
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">Outbound & Lead Generation</h3>
              <p className="mt-4 text-gray-600 leading-8">
                Results-driven lead generation and outbound campaigns. We identify qualified prospects, nurture relationships, and drive conversions using data-driven methodologies and advanced call center technology.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Predictive dialing technology</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Advanced lead scoring & qualification</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">ROI-focused campaign management</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Real-time reporting & analytics</span>
                </li>
              </ul>
            </div>

            {/* Telemarketing */}
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#D4A574' }}>
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">Telemarketing & Campaigns</h3>
              <p className="mt-4 text-gray-600 leading-8">
                Strategic telemarketing campaigns that drive brand awareness and customer acquisition. Our teams are trained in consultative selling and objection handling for maximum conversion.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">B2B and B2C campaigns</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Scripting & training programs</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Appointment setting & scheduling</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Compliance with local regulations</span>
                </li>
              </ul>
            </div>

            {/* Analytics & Reporting */}
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#0FA5A8' }}>
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">Analytics & Insights</h3>
              <p className="mt-4 text-gray-600 leading-8">
                Data-driven intelligence to optimize your BPO operations. Real-time dashboards, predictive analytics, and actionable insights to improve performance metrics and ROI.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Custom KPI tracking</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Conversion & performance analysis</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Agent productivity metrics</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Monthly performance reviews</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Inkami BPO */}
      <section className="py-20 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Inkami for BPO</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <Shield className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900">Enterprise Security</h3>
              <p className="mt-2 text-gray-600">
                SOC2 certified, PCI DSS compliant, GDPR adherent. Your data and customer information are protected with enterprise-grade security.
              </p>
            </div>
            <div>
              <Zap className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900">Cutting-Edge Technology</h3>
              <p className="mt-2 text-gray-600">
                Cloud-based infrastructure, AI-powered call routing, advanced CRM integration, and omnichannel support capabilities.
              </p>
            </div>
            <div>
              <Users className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900">Dedicated Teams</h3>
              <p className="mt-2 text-gray-600">
                Trained, experienced agents with industry expertise. Custom training programs and continuous quality assurance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Performance Metrics</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="text-4xl font-bold" style={{ color: '#0FA5A8' }}>98%</div>
              <p className="text-gray-600 mt-2">Customer Satisfaction</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="text-4xl font-bold" style={{ color: '#0F3D6E' }}>24/7</div>
              <p className="text-gray-600 mt-2">Multilingual Support</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="text-4xl font-bold" style={{ color: '#D4A574' }}>15s</div>
              <p className="text-gray-600 mt-2">Avg Response Time</p>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="text-4xl font-bold" style={{ color: '#0FA5A8' }}>35%</div>
              <p className="text-gray-600 mt-2">Lead Conversion Avg</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32" style={{ backgroundColor: '#0FA5A8' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Scale Your Customer Operations?
          </h2>
          <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto">
            Contact our BPO Division team to discuss your specific requirements and discover how we can drive operational excellence.
          </p>
          <div className="mt-10">
            <Link href="/contact">
              <Button className="bg-white text-teal-600 hover:bg-gray-100">
                Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold">Inkami Global</h3>
              <p className="mt-2 text-sm">Enterprise BPO solutions powered by innovation.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/bpo" className="hover:text-white">BPO Division</Link></li>
                <li><Link href="/services/it" className="hover:text-white">IT Solutions</Link></li>
                <li><Link href="/services/digital-marketing" className="hover:text-white">Digital Marketing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:text-white">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Inkami Global Services Pvt Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
