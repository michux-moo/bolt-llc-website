import React from 'react';
import { Target, Users, Zap, Briefcase, Code, Lightbulb, Rocket, Calendar, MapPin, Play, Heart } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 text-white">
      {/* Navigation */}
      <Navigation variant="dark" className="sticky top-0 z-50" />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-dark-800 to-secondary-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-white mb-6">Hi, I'm Michelle</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Lead designer and product and design leader, transforming product visions into reality through strategic design, data-informed insights, and innovative thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Experience & Perspective Section */}
      <section className="py-20 bg-gradient-to-br from-gray-300 to-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Experience & perspective</h2>
            
            <div className="space-y-12">
              {/* First paragraph with illustration */}
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <Target className="w-12 h-12 text-white" />
                </div>
                <p className="text-lg text-gray-600 leading-relaxed flex-1">
                  With over 15 years of experience in product, design, strategy and leadership, I've helped B2B and B2C companies, ranging from startups and scale ups to enterprises, create products that users love and businesses can scale.
                </p>
              </div>

              {/* Second paragraph with illustration */}
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-secondary-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <p className="text-lg text-gray-600 leading-relaxed flex-1">
                  From my experience working in diverse industries and company cultures has led me to the perspective that a customer's experience encompasses every touchpoint with the brand, marketing, sales, product, etc. I've learned that building cross-functional partnerships and collaboration, bringing diverse perspectives together and a culture of user-first thinking creates the best outcomes for our users & business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Approach Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">My approach</h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                  My approach combines iterative learning paired with user research, data-informed insights, creative design thinking practices and strategic thinking to solve complex problems. I believe the best products emerge when we work collaboratively to understand user needs and market opportunity, align those with business objectives and technology, and then iteratively deliver measurable value.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  What sets me apart is my ability to craft a vision, plot a course to get there, and then execute — helping teams to be inspired to build the right things in the right way.
                </p>
              </div> 
              <div className="bg-dark-700/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-primary-500/20">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Target className="w-6 h-6 text-primary-400" />
                    <span className="font-semibold text-white">Strategic Design Thinking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-6 h-6 text-secondary-400" />
                    <span className="font-semibold text-white">Team Leadership & Coaching</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="w-6 h-6 text-accent-400" />
                    <span className="font-semibold text-white">AI Integration & Innovation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Briefcase className="w-6 h-6 text-teal-400" />
                    <span className="font-semibold text-white">Hands-on Execution</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Heart className="w-6 h-6 text-primary-300" />
                    <span className="font-semibold text-white">Collaborative Design & Creation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Talks Section */}
      <section className="py-20 bg-gradient-to-br from-gray-300 to-neutral-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Past talks</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <Calendar className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">SDXD May Meetup: AI Design Tools Lightning Talks</h3>
                      <p className="text-gray-600 mb-3">"Lessons learned from AI prototyping at work"</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="w-4 h-4 mr-1" />
                          San Diego, CA
                        </div>
                        <a href="https://youtu.be/XqZeNlW0MXo" className="flex items-center text-secondary-500 hover:text-secondary-600 text-sm font-medium transition-colors">
                          <Play className="w-4 h-4 mr-1" />
                          Watch Video
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary-100 px-3 py-1 rounded-full">
                    <span className="text-primary-600 font-bold text-sm">2025</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <Calendar className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Flow Customer Group Best Practices</h3>
                      <p className="text-gray-600 mb-3">"Data-Driven Product Reviews"</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="w-4 h-4 mr-1" />
                          Virtual Event
                        </div>
                        <span className="text-sm text-gray-400">Video unavailable</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary-100 px-3 py-1 rounded-full">
                    <span className="text-primary-600 font-bold text-sm">2023</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <Calendar className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Pluralsight Navigate</h3>
                      <p className="text-gray-600 mb-3">"Pluralsight Flow Keynote, Leveraging DORA metrics to improve developer lives and business outcomes"</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="w-4 h-4 mr-1" />
                          Salt Lake City, UT
                        </div>
                        <a href="https://www.youtube.com/watch?v=2CWbZi8Unwc&list=PLif6_xhXJh4Qvh2DU8DzzEN9crUW2RbNw&index=9&t=2255s" className="flex items-center text-secondary-500 hover:text-secondary-600 text-sm font-medium transition-colors">
                          <Play className="w-4 h-4 mr-1" />
                          Watch Video
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary-100 px-3 py-1 rounded-full">
                    <span className="text-primary-600 font-bold text-sm">2022</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <Calendar className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Global Vista UX Best Practices Summit</h3>
                      <p className="text-gray-600 mb-3">"Transforming to a user-centric organization"</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="w-4 h-4 mr-1" />
                          Austin, TX
                        </div>
                        <span className="text-sm text-gray-400">Video unavailable</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary-100 px-3 py-1 rounded-full">
                    <span className="text-primary-600 font-bold text-sm">2022</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <Calendar className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Pluralsight Virtual Experience Summit</h3>
                      <p className="text-gray-600 mb-3">"Walking your user's holistic journey"</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="w-4 h-4 mr-1" />
                          Virtual Event
                        </div>
                        <span className="text-sm text-gray-400">Video unavailable</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary-100 px-3 py-1 rounded-full">
                    <span className="text-primary-600 font-bold text-sm">2021</span>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* AI & Innovation Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">Using and building with AI</h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-dark-700/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg mb-4 border border-secondary-500/20">
                  <Zap className="w-12 h-12 text-secondary-400 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">AI workflow integration</h3>
                <p className="text-gray-300">
                  Helping teams integrate AI tools into their daily workflows, from ideation to execution, giving PMs and designers time back, while keeping them in control as the experts and avoiding common pitfalls and risk.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-dark-700/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg mb-4 border border-secondary-500/20">
                  <Code className="w-12 h-12 text-teal-400 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Agentic AI prototyping</h3>
                <p className="text-gray-300">
                  Specializing in agentic AI prototyping for design iteration, communication, handoff, and building real applications. Sharing my lessons from using AI as a creator and as a designer on a team shipping products to customers.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-dark-700/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg mb-4 border border-secondary-500/20">
                  <Rocket className="w-12 h-12 text-primary-400 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Future-ready design</h3>
                <p className="text-gray-300">
                  Creating products and experiences that anticipate tomorrow's technologies while solving today's problems in ways we couldn't before. It's a technology, not another chatbot.
                </p>
              </div>
            </div>

            <div className="bg-dark-700/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-secondary-500/20">
              <div className="flex items-start space-x-4">
                <Lightbulb className="w-8 h-8 text-secondary-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">My experience building</h3>
                  <p className="text-lg text-gray-300 mb-4 leading-relaxed">
                    My experience with AI goes beyond theoretical knowledge. I actively build and prototype with cutting-edge AI technologies, 
                    understanding both their potential and limitations. This hands-on approach allows me to guide teams in making informed 
                    decisions about AI integration that deliver real business value.
                  </p>
                  <p className="text-lg text-gray-300 mb-4 leading-relaxed">
                    Whether it's implementing AI-powered features in existing products, designing entirely new AI-native experiences, 
                    or helping teams understand how to work alongside AI tools, I bring practical expertise that bridges the gap between 
                    possibility and reality.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    For example: This website was built entirely with Claude Code Sonnet 4.0, with Bolt and Claude Code CLI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Path Section - Horizontal Timeline */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-neutral-100 overflow-hidden">
        {/* Section Title - Centered with standard container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <h2 className="text-4xl font-bold text-gray-900 text-center">Career Path</h2>
        </div>
        
        {/* Full-width timeline container */}
        <div className="w-full">
          {/* Desktop Horizontal Timeline - Full Width with Hidden Scrollbar */}
          <div className="hidden lg:block">
            {/* Horizontal scrolling container with hidden scrollbar */}
            <div 
              className="overflow-x-auto scrollbar-hide"
              style={{ 
                scrollbarWidth: 'none', /* Firefox */
                msOverflowStyle: 'none', /* IE and Edge */
                marginRight: '40px',
              }}
            >
              {/* Hide scrollbar for WebKit browsers */}
              <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              
              {/* Timeline container with minimum width to ensure horizontal scrolling */}
              <div className="relative min-w-[2500px] min-h-[500px] flex items-center" style={{ marginLeft: '50px', paddingRight: '50px' }}>
                {/* Timeline items with fixed 250px gaps between cards */}
                <div className="relative flex justify-between w-full" style={{ gap: '50px' }}>
                  {/* Timeline line positioned to start at first dot and end at last dot */}
                  <div 
                    className="absolute top-1/2 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 transform -translate-y-1/2 z-10"
                    style={{ 
                      left: '144px',
                      right: '144px'
                    }}
                  ></div>
                  
                  {/* Timeline Item 1 - Above line (2024-Present) */}
                  <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '288px', height: '500px' }}>
                    {/* Card positioned above the line */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-8 w-[300px] h-[200px] overflow-hidden">
                      <div className="font-bold text-primary-600 mb-2">2024 - Present</div>
                      <div className="text-gray-900 font-semibold mb-2">Independent Consultant</div>
                      <div className="text-sm text-gray-600">Strategic design consulting, product leadership, and AI explorer. Working with AI startups (like SpecStory) and medTech company BD.</div>
                    </div>
                    {/* Dot positioned exactly on the timeline line */}
                    <div className="bg-primary-500 w-4 h-4 rounded-full border-4 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  </div>

                  {/* Timeline Item 2 - Below line (2019-2024) */}
                  <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '288px', height: '500px' }}>
                    {/* Dot positioned exactly on the timeline line */}
                    <div className="bg-secondary-500 w-4 h-4 rounded-full border-4 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                    {/* Card positioned below the line */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center absolute top-8 w-[380px] h-[200px] overflow-hidden">
                      <div className="font-bold text-secondary-600 mb-2">2019 - 2024</div>
                      <div className="text-gray-900 font-semibold mb-2">Head of Product & Design | Pluralsight Flow</div>
                      <div className="text-sm text-gray-600">Designed for enterprise growth, transformed to product-led, designed product vision, hired and led design team, scaled research, product and design ops.</div>
                    </div>
                  </div>

                  {/* Timeline Item 3 - Above line (2017-2019) */}
                  <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '288px', height: '500px' }}>
                    {/* Card positioned above the line */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-8 w-[320px] h-[200px] overflow-hidden">
                      <div className="font-bold text-teal-600 mb-2">2017 - 2019</div>
                      <div className="text-gray-900 font-semibold mb-2">Staff UX Designer | Qualcomm Life</div>
                      <div className="text-sm text-gray-600">Researched and designed complex, highly technical data-driven workflows to admin hospital patient monitoring systems.</div>
                    </div>
                    {/* Dot positioned exactly on the timeline line */}
                    <div className="bg-teal-500 w-4 h-4 rounded-full border-4 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  </div>

                  {/* Timeline Item 4 - Below line (2015-2017) */}
                  <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '288px', height: '500px' }}>
                    {/* Dot positioned exactly on the timeline line */}
                    <div className="bg-accent-500 w-4 h-4 rounded-full border-4 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                    {/* Card positioned below the line */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center absolute top-8 w-[300px] h-[200px] overflow-hidden">
                      <div className="font-bold text-accent-600 mb-2">2015 - 2017</div>
                      <div className="text-gray-900 font-semibold mb-2">Design Manager & Founding UX Designer | Neatly</div>
                      <div className="text-sm text-gray-600">Led design team of 4 for lawyer/client case management platform with AI chatbot.</div>
                    </div>
                  </div>

                  {/* Timeline Item 5 - Above line (2014-2015) */}
                  <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '288px', height: '500px' }}>
                    {/* Card positioned above the line */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-8 w-[280px] h-[200px] overflow-hidden">
                      <div className="font-bold text-teal-600 mb-2">2014 - 2015</div>
                      <div className="text-gray-900 font-semibold mb-2">UX Architect | Piksel (AT&T)</div>
                      <div className="text-sm text-gray-600">Designed video streaming experiences, like search, live events, etc for AT&T uverse platform.</div>
                    </div>
                    {/* Dot positioned exactly on the timeline line */}
                    <div className="bg-teal-500 w-4 h-4 rounded-full border-4 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  </div>

                  
                  {/* Timeline Item 6 - Below line (2009-2014) */}
                  <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '288px', height: '500px' }}>
                    {/* Dot positioned exactly on the timeline line */}
                    <div className="bg-primary-400 w-4 h-4 rounded-full border-4 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                    {/* Card positioned below the line */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center absolute top-8 w-[320px] h-[200px] overflow-hidden">
                      <div className="font-bold text-primary-400 mb-2">2009 - 2014</div>
                      <div className="text-gray-900 font-semibold mb-2">Lead UX Designer/PM | Websense</div>
                      <div className="text-sm text-gray-600">Led UX team transition to agile, built research ops, supported 9 scrum teams across 3 network security products as lead designer.</div>
                    </div>
                  </div>

                  {/* Timeline Item 7 - Above line (2010) - UC San Diego */}
                  <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '288px', height: '500px' }}>
                    {/* Card positioned above the line */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-8 w-[440px] h-[200px] overflow-hidden">
                      <div className="font-bold text-primary-600 mb-2">2010</div>
                      <div className="text-gray-900 font-semibold mb-2">Cognitive Science, Human Computer Interaction | UC San Diego</div>
                      <div className="text-sm text-gray-600">Lab research on learning modalities with eye tracking, ethnography, and interactive experimentation; researched and designed websites, mini-fridge, and other experiences.</div>
                    </div>
                    {/* Dot positioned exactly on the timeline line - this is the last dot where line terminates */}
                    <div className="bg-primary-500 w-4 h-4 rounded-full border-4 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Horizontal Timeline with Hidden Scrollbar */}
          <div className="lg:hidden">
            {/* Mobile horizontal scrolling container */}
            <div 
              className="overflow-x-auto scrollbar-hide px-4"
              style={{ 
                scrollbarWidth: 'none', /* Firefox */
                msOverflowStyle: 'none', /* IE and Edge */
                marginRight: '40px',
              }}
            >
              {/* Custom CSS for hiding scrollbar */}
              <style dangerouslySetInnerHTML={{
                __html: `
                  .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                  }
                `
              }}></style>
              
            {/* Mobile timeline container with minimum width */}
            <div className="relative min-h-[400px] flex items-center w-full" style={{ marginLeft: '20px', paddingRight: '20px' }}>
              {/* Timeline line for mobile */}

      
              <div className="relative flex justify-between" style={{ gap: '10px' }}>
              <div 
                className="absolute top-1/2 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 transform -translate-y-1/2 z-10"
                style={{ 
                  left: '90px', /* Adjusted for mobile spacing */
                  right: '90px'
                }}
              ></div>
                
              {/* Mobile timeline items with fixed 50px gaps */}
                {/* Mobile Timeline Item 1 */}
                <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '180px', maxHeight: '300px' }}>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-6 text-xs w-max min-w-[180px] max-h-[200px] overflow-hidden">
                    <div className="font-bold text-primary-600 mb-1">2024 - Present</div>
                    <div className="text-gray-900 font-semibold mb-1">Independent Consultant</div>
                    <div className="text-gray-600">Strategic design consulting</div>
                  </div>
                  <div className="bg-primary-500 w-3 h-3 rounded-full border-2 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>

                {/* Mobile Timeline Item 2 */}
                <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '180px', maxHeight: '300px' }}>
                  <div className="bg-secondary-500 w-3 h-3 rounded-full border-2 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center absolute top-6 text-xs w-max min-w-[180px] max-h-[200px] overflow-hidden">
                    <div className="font-bold text-secondary-600 mb-1">2019 - 2024</div>
                    <div className="text-gray-900 font-semibold mb-1">Head of Product & Design</div>
                    <div className="text-gray-600">Pluralsight Flow</div>
                  </div>
                </div>

                {/* Mobile Timeline Item 3 */}
                <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '180px', maxHeight: '300px' }}>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-6 text-xs w-max min-w-[180px] max-h-[200px] overflow-hidden">
                    <div className="font-bold text-teal-600 mb-1">2017 - 2019</div>
                    <div className="text-gray-900 font-semibold mb-1">Staff UX Designer</div>
                    <div className="text-gray-600">Qualcomm Life</div>
                  </div>
                  <div className="bg-teal-500 w-3 h-3 rounded-full border-2 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>

                {/* Mobile Timeline Item 4 */}
                <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '180px', maxHeight: '300px' }}>
                  <div className="bg-accent-500 w-3 h-3 rounded-full border-2 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center absolute top-6 text-xs w-max min-w-[180px] max-h-[200px] overflow-hidden">
                    <div className="font-bold text-accent-600 mb-1">2015 - 2017</div>
                    <div className="text-gray-900 font-semibold mb-1">Design Manager</div>
                    <div className="text-gray-600">Neatly</div>
                  </div>
                </div>

                {/* Mobile Timeline Item 5 */}
                <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '180px', maxHeight: '300px' }}>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-6 text-xs w-max min-w-[180px] max-h-[200px] overflow-hidden">
                    <div className="font-bold text-teal-600 mb-1">2014 - 2015</div>
                    <div className="text-gray-900 font-semibold mb-1">UX Architect</div>
                    <div className="text-gray-600">Piksel (AT&T)</div>
                  </div>
                  <div className="bg-teal-500 w-3 h-3 rounded-full border-2 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>

                {/* Mobile Timeline Item 6 */}
                <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '180px', maxHeight: '300px' }}>
                  <div className="bg-primary-400 w-3 h-3 rounded-full border-2 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center absolute top-6 text-xs w-max min-w-[180px] max-h-[200px] overflow-hidden">
                    <div className="font-bold text-primary-400 mb-1">2009 - 2014</div>
                    <div className="text-gray-900 font-semibold mb-1">Lead UX Designer/PM</div>
                    <div className="text-gray-600">Websense</div>
                  </div>
                </div>

                {/* Mobile Timeline Item 7 */}
                <div className="relative flex flex-col items-center flex-shrink-0" style={{ minWidth: '180px', maxHeight: '300px' }}>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center absolute bottom-6 text-xs w-max min-w-[180px] max-h-[200px] overflow-hidden">
                    <div className="font-bold text-primary-400 mb-1">2010</div>
                    <div className="text-gray-900 font-semibold mb-1">B.S. Cognitive Science</div>
                    <div className="text-gray-600">UC San Diego</div>
                  </div>
                  <div className="bg-primary-400 w-3 h-3 rounded-full border-2 border-gray-50 z-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
 
      {/* Call to Action Section */}
      {/* <section className="py-20 bg-gradient-to-br from-primary-900 to-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to transform your product vision?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how strategic design thinking and proven methodologies can help your team create exceptional products that users love and businesses can scale.
            </p>
            <ContactButton variant="dark" className="text-xl px-10 py-5">
              Start the conversation
            </ContactButton>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      <Footer variant="dark" />
    </div>
  );
}