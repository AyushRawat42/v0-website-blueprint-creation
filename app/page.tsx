import Link from 'next/link'
import { ArrowRight, Zap, Shield, TrendingUp, Globe, Headphones, Brain } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="text-2xl font-bold" style={{ color: '#0F3D6E' }}>
            Inkami
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm text-gray-700 hover:text-gray-900">
              Services
            </Link>
            <Link href="/bpo" className="text-sm text-gray-700 hover:text-gray-900">
              BPO Division
            </Link>
            <Link href="#about" className="text-sm text-gray-700 hover:text-gray-900">
              About
            </Link>
            <Link href="/contact" className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl text-balance">
                Enterprise Solutions Powered by <span style={{ color: '#0FA5A8' }}>Intellectual Property</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 leading-8">
                Inkami Global Services delivers premium BPO, IT, and digital marketing solutions engineered for enterprise excellence. Our IP-driven approach ensures custom solutions that scale with your business.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/bpo">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Explore BPO Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <div 
                className="absolute inset-0 rounded-lg opacity-10"
                style={{ backgroundColor: '#0FA5A8' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Globe className="h-40 w-40 text-blue-300 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-20 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Core Services
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Comprehensive solutions designed for enterprise success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* BPO Services */}
            <Link href="/bpo" className="group">
              <div className="h-full rounded-lg border border-gray-200 bg-white p-8 hover:shadow-lg transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#0FA5A8' }}>
                  <Headphones className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  BPO Division
                </h3>
                <p className="mt-2 text-gray-600">
                  Inbound and outbound call center services with custom lead generation, customer support, and telemarketing solutions.
                </p>
                <div className="mt-4 text-blue-600 font-medium flex items-center">
                  Learn more <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* IT Services */}
            <Link href="/services/it" className="group">
              <div className="h-full rounded-lg border border-gray-200 bg-white p-8 hover:shadow-lg transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F3D6E' }}>
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  IT Solutions
                </h3>
                <p className="mt-2 text-gray-600">
                  Custom software development, cloud infrastructure, and enterprise tech support powered by our innovation framework.
                </p>
                <div className="mt-4 text-blue-600 font-medium flex items-center">
                  Learn more <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Digital Marketing */}
            <Link href="/services/digital-marketing" className="group">
              <div className="h-full rounded-lg border border-gray-200 bg-white p-8 hover:shadow-lg transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#D4A574' }}>
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  Digital Marketing
                </h3>
                <p className="mt-2 text-gray-600">
                  Data-driven marketing strategies, SEO optimization, and lead generation campaigns designed for ROI.
                </p>
                <div className="mt-4 text-blue-600 font-medium flex items-center">
                  Learn more <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Inkami */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Inkami
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#0FA5A8' }}>
                <Brain className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">IP-Driven Innovation</h3>
              <p className="mt-2 text-gray-600">
                Our proprietary methodologies and custom frameworks ensure solutions tailored specifically to your business.
              </p>
            </div>
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#0F3D6E' }}>
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Enterprise Grade</h3>
              <p className="mt-2 text-gray-600">
                Security, compliance, and reliability built into every solution. SOC2 certified, GDPR compliant.
              </p>
            </div>
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: '#D4A574' }}>
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Global Reach</h3>
              <p className="mt-2 text-gray-600">
                Operating across continents with local expertise. 24/7 support in multiple languages and time zones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32" style={{ backgroundColor: '#0F3D6E' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Transform Your Business?
          </h2>
          <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
            Connect with our enterprise solutions team to discuss how Inkami can drive growth for your organization.
          </p>
          <div className="mt-10">
            <Link href="/contact">
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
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
              <p className="mt-2 text-sm">Enterprise solutions powered by innovation.</p>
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
                <li><Link href="#about" className="hover:text-white">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="#" className="hover:text-white">Careers</Link></li>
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
