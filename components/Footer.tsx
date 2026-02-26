'use client'

import React from 'react'

import { Mail, Linkedin, Github, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary-900 text-white py-16">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand & Description */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4">Abdul Wadood</h3>
            <p className="text-secondary-300 mb-6 max-w-md leading-relaxed">
              Data Analyst & AI Engineer passionate about transforming complex datasets into strategic 
              business insights. Currently driving data-driven decision making with cutting-edge analytics 
              and machine learning solutions.
            </p>
            <div className="flex space-x-4">
              <a
                href="mailto:awadoodmotla@gmail.com"
                className="p-3 bg-secondary-800 hover:bg-primary-600 rounded-lg transition-colors duration-200"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://linkedin.com/in/abdul-wadood-motla"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary-800 hover:bg-primary-600 rounded-lg transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/abdulwadoodmotla"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary-800 hover:bg-primary-600 rounded-lg transition-colors duration-200"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About', href: '#about' },
                { name: 'Experience', href: '#experience' },
                { name: 'Projects', href: '#projects' },
                { name: 'Skills', href: '#skills' },
                { name: 'Achievements', href: '#achievements' }
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => {
                      const element = document.querySelector(link.href)
                      if (element) element.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-secondary-300 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-3 text-secondary-300">
              <div>
                <p className="text-sm">Email</p>
                <a
                  href="mailto:awadoodmotla@gmail.com"
                  className="hover:text-white transition-colors duration-200"
                >
                  awadoodmotla@gmail.com
                </a>
              </div>
              <div>
                <p className="text-sm">Phone</p>
                <a
                  href="tel:+447469181344"
                  className="hover:text-white transition-colors duration-200"
                >
                  +44 7469 181344
                </a>
              </div>
              <div>
                <p className="text-sm">Location</p>
                <p>London, UK</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-secondary-700">
          <div className="text-secondary-300 text-sm mb-4 md:mb-0">
            <p>© {currentYear} Abdul Wadood. All rights reserved.</p>
            <p className="mt-1">Built with Next.js, TypeScript & Tailwind CSS</p>
          </div>
          
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-secondary-300 hover:text-white transition-colors duration-200 p-2 hover:bg-secondary-800 rounded-lg"
          >
            <ArrowUp size={18} />
            <span>Back to top</span>
          </button>
        </div>

        {/* Availability Status */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-3 bg-green-900/20 border border-green-700/30 px-6 py-3 rounded-full">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-300 font-medium">Currently Available for New Opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
