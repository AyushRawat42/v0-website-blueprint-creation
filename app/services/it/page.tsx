import Link from 'next/link'
import { ArrowRight, Code, Cloud, Shield, Zap, BarChart3, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ITServicesPage() {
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
      <section className="relative overflow-hidden py-20 sm:py-32" style={{ backgroundColor: '#0F3D6E' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              IT Solutions
            </h1>
            <p className="mt-6 text-xl text-blue-100">
              Custom software development, cloud infrastructure, and enterprise IT services built on our proprietary innovation framework.
            </p>
            <div className="mt-10">
              <Link href="/contact">
                <Button className="bg-white text-blue-600 hover:bg-gray-100">
                  Get Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Our IT Capabilities</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="border border-gray-200 rounded-lg p-8">
              <Code className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">Custom Software Development</h3>
              <p className="mt-4 text-gray-600">
                Enterprise-grade applications built on modern tech stacks. From concept to deployment, we deliver scalable, maintainable solutions.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• Full-stack web applications</li>
                <li>• Mobile app development (iOS & Android)</li>
                <li>• API and microservices architecture</li>
                <li>• Legacy system modernization</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <Cloud className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">Cloud Infrastructure</h3>
              <p className="mt-4 text-gray-600">
                AWS, Azure, and GCP infrastructure design and management. Optimized for performance, cost-efficiency, and security.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• Cloud migration & transformation</li>
                <li>• DevOps and CI/CD pipelines</li>
                <li>• Database optimization</li>
                <li>• Disaster recovery & backup</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <Shield className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">Cybersecurity & Compliance</h3>
              <p className="mt-4 text-gray-600">
                Protect your enterprise with comprehensive security solutions and compliance frameworks.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• Security audits & penetration testing</li>
                <li>• GDPR, SOC2, HIPAA compliance</li>
                <li>• Identity & access management</li>
                <li>• Incident response & monitoring</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-8">
              <Users className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">IT Support & Managed Services</h3>
              <p className="mt-4 text-gray-600">
                24/7 IT support and managed services to keep your systems running smoothly.
              </p>
              <ul className="mt-6 space-y-2 text-gray-600">
                <li>• 24/7 help desk support</li>
                <li>• Proactive monitoring & maintenance</li>
                <li>• Network infrastructure management</li>
                <li>• System administration & optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-32" style={{ backgroundColor: '#0F3D6E' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Transform Your IT?</h2>
          <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
            Contact our IT team to discuss your technology needs.
          </p>
          <div className="mt-10">
            <Link href="/contact">
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                Schedule Consultation <ArrowRight className="ml-2 h-4 w-4" />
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
