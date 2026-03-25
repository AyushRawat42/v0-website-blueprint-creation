'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Step = 'service' | 'details' | 'success'

export default function ContactPage() {
  const [step, setStep] = useState<Step>('service')
  const [selectedService, setSelectedService] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleServiceSelect = (service: string) => {
    setSelectedService(service)
    setStep('details')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          serviceType: selectedService,
        }),
      })

      if (response.ok) {
        setStep('success')
        setFormData({ companyName: '', contactName: '', email: '', phone: '', message: '' })
        setSelectedService('')
      } else {
        alert('Error submitting form. Please try again.')
      }
    } catch (error) {
      console.log("[v0] Form submission error:", error)
      alert('Error submitting form. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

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
            <Link href="/bpo" className="text-sm text-gray-700 hover:text-purple-600 transition">BPO Division</Link>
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
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Let's <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Work Together</span>
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Tell us about your business needs, and we'll connect you with the right team to drive results.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Phone className="h-6 w-6 text-blue-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <p className="text-gray-600 mt-1">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="h-6 w-6 text-blue-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600 mt-1">hello@inkami.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="h-6 w-6 text-blue-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Address</h3>
                    <p className="text-gray-600 mt-1">Global Operations Center<br />Enterprise Tower, Floor 42<br />New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {step === 'service' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-8">What service are you interested in?</h2>
                  <div className="space-y-4">
                    <button
                      onClick={() => handleServiceSelect('bpo')}
                      className="w-full text-left p-6 border-2 border-purple-200 rounded-lg hover:border-purple-600 hover:shadow-lg transition-all group bg-gradient-to-br from-purple-50 to-pink-50"
                    >
                      <h3 className="font-semibold text-gray-900 flex items-center justify-between">
                        BPO Division
                        <ArrowRight className="h-4 w-4 text-purple-400 group-hover:text-purple-600" />
                      </h3>
                      <p className="text-gray-600 mt-2">Inbound/outbound call center, lead generation, customer service</p>
                    </button>

                    <button
                      onClick={() => handleServiceSelect('it')}
                      className="w-full text-left p-6 border-2 border-blue-200 rounded-lg hover:border-blue-600 hover:shadow-lg transition-all group bg-gradient-to-br from-blue-50 to-cyan-50"
                    >
                      <h3 className="font-semibold text-gray-900 flex items-center justify-between">
                        IT Solutions
                        <ArrowRight className="h-4 w-4 text-blue-400 group-hover:text-blue-600" />
                      </h3>
                      <p className="text-gray-600 mt-2">Custom software, cloud infrastructure, enterprise support</p>
                    </button>

                    <button
                      onClick={() => handleServiceSelect('digital-marketing')}
                      className="w-full text-left p-6 border-2 border-pink-200 rounded-lg hover:border-pink-600 hover:shadow-lg transition-all group bg-gradient-to-br from-pink-50 to-orange-50"
                    >
                      <h3 className="font-semibold text-gray-900 flex items-center justify-between">
                        Digital Marketing
                        <ArrowRight className="h-4 w-4 text-pink-400 group-hover:text-pink-600" />
                      </h3>
                      <p className="text-gray-600 mt-2">SEO, lead generation, marketing campaigns, analytics</p>
                    </button>

                    <button
                      onClick={() => handleServiceSelect('other')}
                      className="w-full text-left p-6 border-2 border-green-200 rounded-lg hover:border-green-600 hover:shadow-lg transition-all group bg-gradient-to-br from-green-50 to-teal-50"
                    >
                      <h3 className="font-semibold text-gray-900 flex items-center justify-between">
                        Other Inquiry
                        <ArrowRight className="h-4 w-4 text-green-400 group-hover:text-green-600" />
                      </h3>
                      <p className="text-gray-600 mt-2">General inquiries, partnerships, career opportunities</p>
                    </button>
                  </div>
                </div>
              )}

              {step === 'details' && (
                <form onSubmit={handleSubmit}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-8">
                    Tell us more about your {selectedService === 'bpo' ? 'BPO' : selectedService === 'it' ? 'IT' : selectedService === 'digital-marketing' ? 'digital marketing' : ''} needs
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-900">Company Name</label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        required
                        className="mt-2 w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white"
                        placeholder="Your company name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900">Contact Name</label>
                      <input
                        type="text"
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleInputChange}
                        required
                        className="mt-2 w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white"
                        placeholder="Your name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-900">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="mt-2 w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white"
                          placeholder="your@company.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-900">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="mt-2 w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900">Tell us more</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="mt-2 w-full px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white"
                        placeholder="Describe your needs, current challenges, and timeline..."
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setStep('service')
                          setSelectedService('')
                        }}
                        className="flex-1"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold"
                      >
                        {isLoading ? 'Sending...' : 'Submit'} <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </form>
              )}

              {step === 'success' && (
                <div className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">
                    We've received your inquiry and will connect with you within 24 hours. Our team will review your needs and propose the best solution.
                  </p>
                  <Link href="/">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Return to Home
                    </Button>
                  </Link>
                </div>
              )}
            </div>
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
