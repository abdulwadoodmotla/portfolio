'use client'

import React from 'react'

import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="pt-20 pb-16 md:pt-32 md:pb-24 section-padding bg-gradient-to-br from-secondary-50 to-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <p className="text-primary-600 font-medium text-lg">
                Hello, I'm
              </p>
              <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 leading-tight">
                Abdul <span className="gradient-text">Wadood</span>
              </h1>
              <h2 className="text-xl md:text-2xl font-semibold text-secondary-700">
                Data Analyst & AI Engineer
              </h2>
            </div>

            <p className="text-lg text-secondary-600 leading-relaxed max-w-2xl">
              Transforming complex data into actionable insights with expertise in machine learning, 
              cloud analytics, and enterprise solutions. Currently driving data-driven decision making 
              at a leading company while leveraging 
              AI to strengthen social care services.
            </p>

            <div className="flex items-center space-x-2 text-secondary-600">
              <MapPin size={18} />
              <span>London, UK (willing to relocate)</span>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 py-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">5+</div>
                <div className="text-sm text-secondary-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">15+</div>
                <div className="text-sm text-secondary-600">ML Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">3</div>
                <div className="text-sm text-secondary-600">Enterprise Roles</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('#projects')}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <span>View Projects</span>
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <Mail size={18} />
                <span>Get In Touch</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-6 pt-4">
              <a
                href="https://linkedin.com/in/abdul-wadood-motla"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/abdulwadoodmotla"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Github size={24} />
              </a>
              <a
                href="mailto:awadoodmotla@gmail.com"
                className="text-secondary-600 hover:text-primary-600 transition-colors duration-200"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center animate-slide-up animation-delay-400">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-primary-100 to-primary-200">
                <img
                  src="/me-grey-crop.jpg"
                  alt="Abdul Wadood - Data Analyst & AI Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Tech Badges */}
              {/* Top Row */}
              <div className="absolute -top-6 -right-2 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float">
                <span className="text-xs font-semibold text-primary-600">Python</span>
              </div>
              <div className="absolute -top-4 left-12 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-200">
                <span className="text-xs font-semibold text-primary-600">TensorFlow</span>
              </div>
              
              {/* Left Side */}
              <div className="absolute top-16 -left-8 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-400">
                <span className="text-xs font-semibold text-primary-600">React</span>
              </div>
              <div className="absolute top-1/3 -left-12 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-600">
                <span className="text-xs font-semibold text-primary-600">Machine Learning</span>
              </div>
              <div className="absolute bottom-1/3 -left-10 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-800">
                <span className="text-xs font-semibold text-primary-600">SQL</span>
              </div>
              
              {/* Right Side */}
              <div className="absolute top-20 -right-10 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-300">
                <span className="text-xs font-semibold text-primary-600">TypeScript</span>
              </div>
              <div className="absolute top-1/2 -right-14 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-500">
                <span className="text-xs font-semibold text-primary-600">Next.js</span>
              </div>
              <div className="absolute bottom-1/4 -right-8 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-700">
                <span className="text-xs font-semibold text-primary-600">Azure</span>
              </div>
              
              {/* Bottom Row */}
              <div className="absolute -bottom-4 left-8 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-100">
                <span className="text-xs font-semibold text-primary-600">Power BI</span>
              </div>
              <div className="absolute -bottom-6 right-12 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-900">
                <span className="text-xs font-semibold text-primary-600">Docker</span>
              </div>
              <div className="absolute bottom-4 -right-16 bg-white px-3 py-1.5 rounded-full shadow-lg border border-secondary-100 animate-float animation-delay-1000">
                <span className="text-xs font-semibold text-primary-600">AI/ML</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 animate-bounce-slow">
          <button
            onClick={() => scrollToSection('#about')}
            className="text-secondary-400 hover:text-primary-600 transition-colors duration-200"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
