'use client'

import React, { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Github, FileText, Send, CheckCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically handle form submission
    // For now, we'll just show a success message
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: 'awadoodmotla@gmail.com',
      link: 'mailto:awadoodmotla@gmail.com'
    },
    {
      icon: <Phone size={20} />,
      label: 'Phone',
      value: '+44 7469 181344',
      link: 'tel:+447469181344'
    },
    {
      icon: <MapPin size={20} />,
      label: 'Location',
      value: 'London, UK (willing to relocate)',
      link: null
    }
  ]

  const socialLinks = [
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/abdul-wadood-motla',
      username: 'abdul-wadood-motla'
    },
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      url: 'https://github.com/abdulwadoodmotla',
      username: 'abdulwadoodmotla'
    }
  ]

  return (
    <section id="contact" className="py-20 section-padding bg-secondary-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle mx-auto">
            Ready to transform your data into actionable insights? Let's discuss how I can contribute to your team's success
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-secondary-900 mb-6">Get In Touch</h3>
              <p className="text-secondary-600 mb-8 leading-relaxed">
                I'm currently seeking new opportunities as a Data Analyst or AI Engineer where I can apply my expertise 
                in machine learning, cloud analytics, and enterprise data solutions. Whether you're looking to discuss 
                a potential role, collaboration, or just want to connect, I'd love to hear from you.
              </p>

              {/* Contact Details */}
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary-800">{item.label}</h4>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-secondary-600 hover:text-primary-600 transition-colors duration-200"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-secondary-600">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-secondary-800 mb-4">Connect With Me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 card hover:shadow-lg transition-all duration-200 group"
                  >
                    <div className="text-secondary-600 group-hover:text-primary-600 transition-colors duration-200">
                      {social.icon}
                    </div>
                    <div>
                      <div className="font-medium text-secondary-800">{social.label}</div>
                      <div className="text-sm text-secondary-500">{social.username}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Request CV */}
            <div className="card p-6">
              <h4 className="text-lg font-semibold text-secondary-800 mb-3">Request My CV</h4>
              <p className="text-secondary-600 mb-4">
                Interested in my detailed experience and qualifications? Send me a message below and I'll share my comprehensive CV with you directly.
              </p>
              <button
                onClick={() => {
                  const element = document.querySelector('#contact-form')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                    // Focus on the message field and add a default message
                    setTimeout(() => {
                      const messageField = document.querySelector('#message') as HTMLTextAreaElement
                      if (messageField) {
                        messageField.focus()
                        if (!messageField.value.trim()) {
                          messageField.value = "Hi Abdul, I'd like to request your CV. "
                        }
                      }
                    }, 500)
                  }
                }}
                className="btn-primary flex items-center justify-center space-x-2 w-full"
              >
                <FileText size={18} />
                <span>Request CV</span>
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div id="contact-form" className="card p-8">
            <h3 className="text-2xl font-bold text-secondary-900 mb-6">Send Me a Message</h3>
            
            {isSubmitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
                <CheckCircle className="text-green-600" size={20} />
                <div>
                  <h4 className="font-semibold text-green-800">Message Sent!</h4>
                  <p className="text-green-700 text-sm">Thank you for reaching out. I'll get back to you soon.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary-800 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-800 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    placeholder="your.email@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-secondary-800 mb-2">
                  Company / Organization
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  placeholder="Your company name"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-secondary-800 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 resize-none"
                  placeholder="Tell me about your project, opportunity, or how we can work together..."
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <Send size={18} />
                <span>Send Message</span>
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-secondary-200">
              <p className="text-sm text-secondary-500 text-center">
                Prefer email? Reach me directly at{' '}
                <a
                  href="mailto:awadoodmotla@gmail.com"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  awadoodmotla@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Availability Notice */}
        <div className="text-center mt-16">
          <div className="card p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-secondary-900 mb-3">Currently Available</h3>
            <p className="text-secondary-600">
              I'm actively seeking new opportunities and available for immediate start. 
              Open to both permanent positions and consulting projects across the UK and internationally.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
