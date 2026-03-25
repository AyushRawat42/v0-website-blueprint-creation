'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Zap, Shield, TrendingUp, Globe, Phone, Code2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <main className="overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-purple-200/30 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Inkami
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm text-gray-700 hover:text-purple-600 transition">
              Services
            </Link>
            <Link href="/bpo" className="text-sm text-gray-700 hover:text-purple-600 transition">
              BPO Division
            </Link>
            <Link href="#about" className="text-sm text-gray-700 hover:text-purple-600 transition">
              About
            </Link>
            <Link href="/contact" className="text-sm font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-600/50 transition">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section with Background Image */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <Image
          src="/images/hero-bg.jpg"
          alt="Hero background"
          fill
          className="absolute inset-0 object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/80"></div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className={`space-y-6 ${isLoaded ? 'animate-float-up' : 'opacity-0'}`}>
              <div className="inline-block">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100/80 text-purple-700 rounded-full text-sm font-semibold">
                  <Zap className="h-4 w-4" />
                  IP-Driven Innovation
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Enterprise Solutions <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">Powered by IP</span>
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed max-w-lg">
                Inkami Global Services delivers premium BPO, IT, and digital marketing solutions engineered for enterprise excellence. Our intellectual property-driven approach ensures custom solutions that scale with your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/contact">
                  <Button className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/bpo">
                  <Button variant="outline" className="w-full sm:w-auto px-8 py-3 border-purple-300 text-purple-600 hover:bg-purple-50 font-semibold rounded-lg transition-all">
                    Explore BPO Services
                  </Button>
                </Link>
              </div>
            </div>

            <div className={`relative ${isLoaded ? 'animate-float-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-purple-200/50">
                <div className="space-y-4">
                  <div className="h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full w-3/4 animate-shimmer"></div>
                  <div className="h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full w-full animate-shimmer" style={{ animationDelay: '0.3s' }}></div>
                  <div className="h-3 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full w-5/6 animate-shimmer" style={{ animationDelay: '0.6s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-purple-50 via-pink-50 to-blue-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {[
              { label: '500+', value: 'Enterprise Clients' },
              { label: '50+', value: 'Expert Team Members' },
              { label: '99.9%', value: 'Uptime Guarantee' }
            ].map((stat, idx) => (
              <div key={idx} className={`text-center animate-bounce-in`} style={{ animationDelay: `${idx * 0.15}s` }}>
                <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {stat.label}
                </p>
                <p className="mt-2 text-gray-600 font-medium">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Our Premium Services
            </h2>
            <p className="text-xl text-gray-600">Comprehensive solutions tailored to your business needs</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* BPO Service */}
            <div className="group animate-slide-in-left">
              <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400"></div>
                <Image
                  src="/images/bpo-process.jpg"
                  alt="BPO Services"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Phone className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">BPO Services</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Inbound/outbound call centers, lead generation, telemarketing, and customer service excellence powered by AI and analytics.
                  </p>
                  <Link href="/bpo" className="inline-flex items-center text-purple-600 font-semibold hover:gap-2 transition-all">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* IT Service */}
            <div className="group animate-bounce-in">
              <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400"></div>
                <Image
                  src="/images/it-solutions.jpg"
                  alt="IT Solutions"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Code2 className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">IT Solutions</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Custom software development, cloud infrastructure, cybersecurity, and enterprise support systems designed for scale.
                  </p>
                  <Link href="/services/it" className="inline-flex items-center text-blue-600 font-semibold hover:gap-2 transition-all">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Digital Marketing Service */}
            <div className="group animate-slide-in-right">
              <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400"></div>
                <Image
                  src="/images/digital-marketing.jpg"
                  alt="Digital Marketing"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-pink-100 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-pink-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Digital Marketing</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    SEO, paid advertising, email campaigns, and data-driven lead generation strategies for maximum ROI.
                  </p>
                  <Link href="/services/digital-marketing" className="inline-flex items-center text-pink-600 font-semibold hover:gap-2 transition-all">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-20 sm:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Inkami
            </h2>
            <p className="text-xl text-gray-600">Industry-leading expertise and innovation</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Shield,
                title: 'Enterprise Security',
                desc: 'ISO-certified, encrypted, compliant with GDPR, HIPAA, and SOC 2'
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                desc: 'Global CDN, sub-second response times, 99.9% uptime'
              },
              {
                icon: TrendingUp,
                title: 'Proven Results',
                desc: '40% average improvement in customer satisfaction metrics'
              },
              {
                icon: Globe,
                title: 'Global Reach',
                desc: 'Operations in 15+ countries with multilingual support'
              }
            ].map((feature, idx) => (
              <div key={idx} className={`animate-float-up`} style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="group p-8 rounded-xl bg-white border border-gray-100 hover:border-purple-300 hover:shadow-lg transition-all duration-300">
                  <div className="mb-4 inline-block p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg group-hover:from-purple-200 group-hover:to-pink-200 transition">
                    <feature.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-bounce"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="relative mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-white/90 mb-8">Join 500+ enterprises leveraging Inkami's IP-driven solutions</p>
          <Link href="/contact">
            <Button className="px-8 py-4 bg-white text-purple-600 hover:bg-gray-100 font-semibold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
              Start Your Free Consultation <ArrowRight className="ml-2 h-4 w-4" />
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
              <p className="text-gray-400">Enterprise solutions powered by intellectual property.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/bpo" className="hover:text-white transition">BPO Services</Link></li>
                <li><Link href="/services/it" className="hover:text-white transition">IT Solutions</Link></li>
                <li><Link href="/services/digital-marketing" className="hover:text-white transition">Digital Marketing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#about" className="hover:text-white transition">About</Link></li>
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
