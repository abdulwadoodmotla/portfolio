'use client'

import React from 'react'

import { Trophy, Award, Users, Target, Calendar, ExternalLink } from 'lucide-react'

interface Achievement {
  title: string
  organization: string
  date: string
  description: string
  type: 'award' | 'hackathon' | 'leadership' | 'academic'
  icon: React.ReactNode
  link?: string
  impact?: string
}

const Achievements = () => {
  const achievements: Achievement[] = [
    {
      title: 'Hackathon Winner',
      organization: 'Microsoft & IBM',
      date: 'December 2022',
      description: 'Won the mobile application development hackathon in Glasgow through innovative solution design and exceptional team collaboration.',
      type: 'hackathon',
      icon: <Trophy className="text-yellow-600" size={24} />,
      impact: 'Led team to overall best team award with comprehensive pitch and technical excellence'
    },
    {
      title: 'Data for Good Winner',
      organization: 'JPMorgan Chase',
      date: 'October 2024',
      description: 'Won data science hackathon by developing AI-driven solutions for AfriKids non-profit, analyzing education and socio-economic data.',
      type: 'hackathon',
      icon: <Trophy className="text-yellow-600" size={24} />,
      impact: 'Delivered actionable insights on child rights and poverty alleviation in northern Ghana'
    },
    {
      title: 'Platinum Industrial Cadet Award',
      organization: 'Engineering Development Trust',
      date: 'May 2024',
      description: 'Received prestigious recognition for outstanding contributions to STEM education and mentorship activities.',
      type: 'award',
      icon: <Award className="text-purple-600" size={24} />,
      impact: 'Recognized leadership in STEM field and commitment to educational development'
    },
    {
      title: 'MSc Advanced Computer Science - Distinction',
      organization: 'University of Leicester',
      date: '2025',
      description: 'Graduated with distinction achieving exceptional marks across key modules including Big Data Analytics (77.5%) and Cybersecurity (88%).',
      type: 'academic',
      icon: <Award className="text-blue-600" size={24} />,
      impact: 'Demonstrated excellence in cutting-edge computer science topics and research methodologies'
    },
    {
      title: 'First Class Honours',
      organization: 'Coventry University',
      date: '2024',
      description: 'Achieved first-class honors in Computer Science with Artificial Intelligence, specializing in machine learning and data science.',
      type: 'academic',
      icon: <Award className="text-blue-600" size={24} />,
      impact: 'Graduated with comprehensive expertise in AI, ML, and software engineering principles'
    },
    {
      title: 'STEM Students Mentor',
      organization: 'University of Oxford & Sheffield',
      date: 'May 2024',
      description: 'Mentored prospective STEM students at prestigious universities, sharing experiences and guiding career path decisions.',
      type: 'leadership',
      icon: <Users className="text-green-600" size={24} />,
      impact: 'Guided students through different routes into STEM careers and higher education choices'
    },
    {
      title: 'Student Ambassador',
      organization: 'Coventry University',
      date: 'August 2023 - Present',
      description: 'Leading campus tours, coordinating university events, and serving as first point of contact for student admissions.',
      type: 'leadership',
      icon: <Users className="text-green-600" size={24} />,
      impact: 'Enhanced student experience and university reputation through effective communication and event coordination'
    }
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hackathon':
        return 'bg-yellow-50 border-yellow-200'
      case 'award':
        return 'bg-purple-50 border-purple-200'
      case 'academic':
        return 'bg-blue-50 border-blue-200'
      case 'leadership':
        return 'bg-green-50 border-green-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'hackathon':
        return 'Hackathon Victory'
      case 'award':
        return 'Recognition Award'
      case 'academic':
        return 'Academic Excellence'
      case 'leadership':
        return 'Leadership Role'
      default:
        return 'Achievement'
    }
  }

  return (
    <section id="achievements" className="py-20 section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="section-title">Achievements & Recognition</h2>
          <p className="section-subtitle mx-auto">
            A track record of excellence in academic performance, technical competitions, and leadership contributions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {achievements.map((achievement, index) => (
            <div key={index} className={`card p-6 border-2 ${getTypeColor(achievement.type)}`}>
              {/* Header */}
              <div className="flex items-start space-x-4 mb-4">
                <div className="flex-shrink-0 p-3 bg-white rounded-lg shadow-sm">
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-secondary-900 leading-tight">
                      {achievement.title}
                    </h3>
                    <span className="ml-2 px-3 py-1 bg-secondary-100 text-secondary-700 text-xs font-medium rounded-full whitespace-nowrap">
                      {getTypeLabel(achievement.type)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-secondary-600 mb-2">
                    <div className="flex items-center space-x-1">
                      <span className="font-semibold text-primary-600">{achievement.organization}</span>
                      {achievement.link && (
                        <a
                          href={achievement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-700"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{achievement.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-secondary-600 mb-4 leading-relaxed">
                {achievement.description}
              </p>

              {/* Impact */}
              {achievement.impact && (
                <div className="p-4 bg-white rounded-lg border border-secondary-200">
                  <div className="flex items-start space-x-2">
                    <Target className="text-primary-600 mt-0.5 flex-shrink-0" size={16} />
                    <div>
                      <h4 className="font-semibold text-secondary-800 text-sm mb-1">Impact</h4>
                      <p className="text-sm text-secondary-600">{achievement.impact}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="card p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">2</div>
              <div className="text-sm text-secondary-600">Hackathon Wins</div>
            </div>
          </div>
          <div className="text-center">
            <div className="card p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">2</div>
              <div className="text-sm text-secondary-600">Degree Distinctions</div>
            </div>
          </div>
          <div className="text-center">
            <div className="card p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">3+</div>
              <div className="text-sm text-secondary-600">Leadership Roles</div>
            </div>
          </div>
          <div className="text-center">
            <div className="card p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">88%</div>
              <div className="text-sm text-secondary-600">Top Module Score</div>
            </div>
          </div>
        </div>

        {/* Academic Excellence Highlight */}
        <div className="card p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-secondary-900 mb-6 text-center">Academic Excellence</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* MSc Modules */}
            <div>
              <h4 className="text-lg font-semibold text-secondary-800 mb-4">MSc Advanced Computer Science Modules</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-secondary-700">Foundations of Cybersecurity</span>
                  <span className="font-semibold text-primary-600">88%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-secondary-700">Analysis and Design of Algorithms</span>
                  <span className="font-semibold text-primary-600">84.7%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-secondary-700">Internet and Cloud Computing</span>
                  <span className="font-semibold text-primary-600">83%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-secondary-700">Big Data and Predictive Analytics</span>
                  <span className="font-semibold text-primary-600">77.5%</span>
                </div>
              </div>
            </div>

            {/* Key Strengths */}
            <div>
              <h4 className="text-lg font-semibold text-secondary-800 mb-4">Key Strengths Demonstrated</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-secondary-700">Advanced cybersecurity and network analysis</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-secondary-700">Algorithmic design and optimization</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-secondary-700">Cloud computing and distributed systems</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-secondary-700">Big data analytics and machine learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
