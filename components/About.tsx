'use client'

import React from 'react'

import { GraduationCap, Award, Target, Users } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-20 section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle mx-auto">
            A data-driven professional passionate about transforming complex datasets into strategic business insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Story Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-secondary-900">
                From Academic Excellence to Enterprise Impact
              </h3>
              <p className="text-secondary-600 leading-relaxed">
                I bring a unique blend of academic rigor and practical experience to data analytics and AI engineering. 
                With distinction in MSc Advanced Computer Science from University of Leicester and first-class honors 
                in Computer Science with AI from Coventry University, I've built a strong foundation in both theoretical 
                concepts and real-world applications.
              </p>
              <p className="text-secondary-600 leading-relaxed">
                My journey spans from winning coding hackathons by IBM & Microsoft to developing enterprise-grade 
                solutions at Scottish Power and driving data transformation initiatives at Mencap. I specialize in 
                creating automated analytics pipelines, building predictive models, and translating complex data 
                insights into actionable business strategies.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-secondary-900">What I Solve</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Target className="text-primary-600 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h5 className="font-medium text-secondary-800">Enterprise Data Transformation</h5>
                    <p className="text-secondary-600 text-sm">Designing scalable analytics solutions that automate reporting and improve decision-making across organizations</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Target className="text-primary-600 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h5 className="font-medium text-secondary-800">AI-Driven Insights</h5>
                    <p className="text-secondary-600 text-sm">Implementing machine learning models and NLP techniques to extract actionable insights from structured and unstructured data</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Target className="text-primary-600 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h5 className="font-medium text-secondary-800">Cloud Analytics Architecture</h5>
                    <p className="text-secondary-600 text-sm">Building robust data pipelines and visualization dashboards using Azure, Power BI, and modern cloud technologies</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats & Credentials */}
          <div className="space-y-8">
            {/* Education Cards */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-secondary-900 flex items-center">
                <GraduationCap className="mr-3 text-primary-600" size={24} />
                Education
              </h4>
              
              <div className="card p-6 space-y-4">
                <div>
                  <h5 className="font-semibold text-secondary-800">MSc Advanced Computer Science</h5>
                  <p className="text-primary-600 font-medium">University of Leicester • Distinction • 2025</p>
                  <p className="text-sm text-secondary-600 mt-2">
                    Specialized in Big Data Analytics, Cloud Computing, Machine Learning, and Cybersecurity
                  </p>
                </div>
                
                <div className="border-t border-secondary-100 pt-4">
                  <h5 className="font-semibold text-secondary-800">BSc Computer Science with Artificial Intelligence</h5>
                  <p className="text-primary-600 font-medium">Coventry University • First Class Honours • 2024</p>
                  <p className="text-sm text-secondary-600 mt-2">
                    Focus on AI, Machine Learning, Data Science, and Software Engineering
                  </p>
                </div>
              </div>
            </div>

            {/* Key Achievements */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-secondary-900 flex items-center">
                <Award className="mr-3 text-primary-600" size={24} />
                Key Achievements
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-primary-50 p-4 rounded-lg border border-primary-100">
                  <div className="text-2xl font-bold text-primary-600">Winner</div>
                  <div className="text-sm text-secondary-700">Microsoft & IBM Hackathon</div>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg border border-primary-100">
                  <div className="text-2xl font-bold text-primary-600">Platinum</div>
                  <div className="text-sm text-secondary-700">Industrial Cadet Award</div>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg border border-primary-100">
                  <div className="text-2xl font-bold text-primary-600">88%</div>
                  <div className="text-sm text-secondary-700">Cybersecurity Module</div>
                </div>
                <div className="bg-primary-50 p-4 rounded-lg border border-primary-100">
                  <div className="text-2xl font-bold text-primary-600">84.7%</div>
                  <div className="text-sm text-secondary-700">Algorithms Analysis</div>
                </div>
              </div>
            </div>

            {/* Current Focus */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-secondary-900 flex items-center">
                <Users className="mr-3 text-primary-600" size={24} />
                Current Focus
              </h4>
              
              <div className="card p-6">
                <h5 className="font-semibold text-secondary-800 mb-2">Data Analyst at Mencap</h5>
                <p className="text-secondary-600 text-sm mb-4">
                  Leading advanced analytics initiatives to transform Quality and QMS datasets into actionable insights 
                  for senior leadership and operational teams across social care services.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Power BI</span>
                  <span className="tech-badge">Azure OpenAI</span>
                  <span className="tech-badge">Python</span>
                  <span className="tech-badge">Databricks</span>
                  <span className="tech-badge">SQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
