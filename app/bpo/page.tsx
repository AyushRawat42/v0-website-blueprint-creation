'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Phone, BarChart3, Users, Target, MessageSquare, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function BPOPage() {
  const [activeTab, setActiveTab] = useState('inbound')

  return (
    <main className="overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-purple-200/30 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition">
              Inkami
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#services" className="text-sm text-gray-700 hover:text-purple-600 transition">Services</Link>
            <Link href="/contact" className="text-sm font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg transition">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-bounce"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-float-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
              <Phone className="h-4 w-4" />
              BPO Excellence
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
              Premier <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">BPO Services</span> for Global Enterprises
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              From inbound customer service to outbound lead generation, our IP-driven BPO division delivers measurable results with cutting-edge technology and expert teams.
            </p>
            <Link href="/contact?service=bpo">
              <Button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all">
                Request a Demo <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-12 animate-bounce-in">
            <Image
              src="/images/bpo-process.jpg"
              alt="BPO Process Flow"
              width={1200}
              height={600}
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Our BPO Capabilities</h2>
            <p className="text-xl text-gray-600">Comprehensive solutions across the customer lifecycle</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Phone,
                title: 'Inbound Services',
                desc: 'Customer support, technical assistance, order management, and helpdesk solutions with 24/7 availability.',
                color: 'from-purple-400 to-pink-400'
              },
              {
                icon: Target,
                title: 'Outbound Services',
                desc: 'Lead generation, telemarketing, appointment setting, and customer retention campaigns.',
                color: 'from-blue-400 to-cyan-400'
              },
              {
                icon: BarChart3,
                title: 'Analytics & Insights',
                desc: 'Real-time performance dashboards, quality metrics, and data-driven optimization recommendations.',
                color: 'from-pink-400 to-orange-400'
              },
              {
                icon: Users,
                title: 'Dedicated Teams',
                desc: 'Exclusive customer service teams trained specifically for your brand and industry.',
                color: 'from-green-400 to-teal-400'
              },
              {
                icon: MessageSquare,
                title: 'Omnichannel Support',
                desc: 'Voice, email, chat, social media, and messaging platforms integrated seamlessly.',
                color: 'from-yellow-400 to-orange-400'
              },
              {
                icon: CheckCircle2,
                title: 'Quality Assurance',
                desc: 'Rigorous QA processes, compliance monitoring, and continuous improvement initiatives.',
                color: 'from-indigo-400 to-purple-400'
              }
            ].map((service, idx) => (
              <div key={idx} className="animate-slide-in-left group" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`relative overflow-hidden rounded-xl p-8 bg-white border border-gray-100 hover:border-purple-300 hover:shadow-xl transition-all duration-300 h-full bg-gradient-to-br ${service.color} bg-opacity-5`}>
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color}`}></div>
                  <div className={`mb-4 inline-block p-3 bg-gradient-to-br ${service.color} rounded-lg`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabs Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Service Details</h2>
            <p className="text-xl text-gray-600">Deep dive into our core BPO offerings</p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            {[
              { id: 'inbound', label: 'Inbound Services', icon: '📞' },
              { id: 'outbound', label: 'Outbound Services', icon: '📤' },
              { id: 'leadgen', label: 'Lead Generation', icon: '🎯' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 animate-float-up">
            {activeTab === 'inbound' && (
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Inbound Customer Service Excellence</h3>
                <p className="text-gray-700 mb-6 text-lg">
                  Our inbound BPO services provide 24/7 customer support across multiple channels with industry-leading response times and satisfaction scores.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {['24/7 Availability', 'Multi-language Support', 'Sub-minute Answer Times', 'Dedicated Account Teams', 'Custom IVR Systems', '99.5% First-Call Resolution'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'outbound' && (
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Outbound Lead Generation & Telemarketing</h3>
                <p className="text-gray-700 mb-6 text-lg">
                  Drive qualified leads and revenue growth with our targeted outbound campaigns, powered by data analytics and AI-driven dialing systems.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {['Predictive Dialing', 'AI Call Scripts', 'Compliance Monitoring', 'Real-time Analytics', 'Lead Scoring', 'ROI Optimization'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'leadgen' && (
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Intelligent Lead Generation Solutions</h3>
                <p className="text-gray-700 mb-6 text-lg">
                  Combine voice, email, and digital channels to build a high-performing lead generation engine with superior conversion rates.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {['Multi-channel Outreach', 'Lead Qualification', 'CRM Integration', 'Conversion Tracking', 'A/B Testing', 'Performance Reporting'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-20 sm:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Proven Success Stories</h2>
            <p className="text-xl text-gray-600">See how leading enterprises have transformed with Inkami</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                company: 'Tech SaaS Company',
                metric: '45%',
                achievement: 'Improvement in Customer Satisfaction',
                details: 'Reduced response time from 4 minutes to 2 minutes with dedicated inbound team.'
              },
              {
                company: 'Financial Services Firm',
                metric: '3.5x',
                achievement: 'ROI in First Year',
                details: 'Outbound lead generation campaign generated $2.1M in pipeline.'
              }
            ].map((study, idx) => (
              <div key={idx} className="group animate-slide-in-left" style={{ animationDelay: `${idx * 0.2}s` }}>
                <div className="rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 p-8 hover:shadow-lg transition-all duration-300">
                  <p className="text-purple-600 font-semibold mb-2">{study.company}</p>
                  <h3 className="text-4xl font-bold text-gray-900 mb-2">{study.metric}</h3>
                  <p className="text-xl text-gray-700 font-semibold mb-4">{study.achievement}</p>
                  <p className="text-gray-600">{study.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-bounce"></div>
        </div>
        <div className="relative mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Ready to Optimize Your Operations?</h2>
          <p className="text-xl text-white/90 mb-8">Let's discuss how Inkami's BPO solutions can transform your business</p>
          <Link href="/contact?service=bpo">
            <Button className="px-8 py-4 bg-white text-purple-600 hover:bg-gray-100 font-semibold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all">
              Schedule Consultation <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Inkami</h3>
              <p className="text-gray-400">Enterprise BPO solutions powered by innovation.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white transition">Inbound Services</Link></li>
                <li><Link href="#" className="hover:text-white transition">Outbound Services</Link></li>
                <li><Link href="#" className="hover:text-white transition">Lead Generation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Inkami Global Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
