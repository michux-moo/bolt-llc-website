import React from 'react';
import { ArrowLeft, Target, Users, Zap, Briefcase, Code, Lightbulb, Rocket, Calendar, MapPin, Play } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { Navigation } from './Navigation';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation variant="solid" className="sticky top-0 z-50" />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-primary-900 mb-6">Hi, I'm Michelle</h1>
            <p className="text-xl text-primary-700 leading-relaxed">
              Lead designer and product and design leader, transforming product visions into reality through strategic design, data-informed insights, and innovative thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Experience & perspective</h2>
            
            <div className="text-center">
              <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                With over 15 years of experience in product, design, strategy and leadership, I've helped B2B and B2C companies, ranging from startups and scale ups to enterprises, create products that users love and businesses can scale. 
              </p>
              <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                From my experience working in diverse industries and company cultures has led me to the perspective that a customer's experience encompasses every touchpoint with the brand, marke?ng, sales, product, etc. I've learned that building cross-functional partnerships and collabora?on, bringing diverse perspec?ves together and a culture of user-first thinking creates the best outcomes for our users & business. 
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* My Approach Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">My approach</h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  My approach combines iterative learning paired with user research, data-informed insights, creative design thinking practices and strategic thinking to solve complex problems. I believe the best products emerge when we work collaboratively to understand user needs and market opportunity, align those with business objectives and technology, and then iteratively deliver measurable value.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  What sets me apart is my ability to craft a vision, plot a course to get there, and then execute — helping teams to be inspired to build the right things in the right way.
                </p>
              </div> 
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-primary-100">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Target className="w-6 h-6 text-primary-500" />
                    <span className="font-semibold text-gray-900">Strategic Design Thinking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-6 h-6 text-teal-500" />
                    <span className="font-semibold text-gray-900">Team Leadership & Coaching</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="w-6 h-6 text-accent-500" />
                    <span className="font-semibold text-gray-900">AI Integration & Innovation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Briefcase className="w-6 h-6 text-secondary-500" />
                    <span className="font-semibold text-gray-900">Hands-on Execution</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Talks Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Past talks</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-neutral-50 p-8 rounded-2xl border border-gray-100">
                <div className="flex items-start space-x-4 mb-4">
                  <Calendar className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">SDXD May Meetup: AI Design Tools Lightning Talks, 2025</h3>
                    <p className="text-gray-600 mb-3">"Lessons learned from AI prototyping at work"</p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-1" />
                        San Diego, CA
                      </div>
                      <a href="https://youtu.be/XqZeNlW0MXo" className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium">
                        <Play className="w-4 h-4 mr-1" />
                        Watch Video
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-neutral-50 p-8 rounded-2xl border border-gray-100">
                <div className="flex items-start space-x-4 mb-4">
                  <Calendar className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Flow Customer Group Best Practices, 2023</h3>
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
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-neutral-50 p-8 rounded-2xl border border-gray-100">
                <div className="flex items-start space-x-4 mb-4">
                  <Calendar className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Pluralsight Navigate, 2022</h3>
                    <p className="text-gray-600 mb-3">"Pluralsight Flow Keynote, Leveraging DORA metrics to improve developer lives and business outcomes"</p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-1" />
                        Austin, TX
                      </div>
                       <a href="https://www.youtube.com/watch?v=2CWbZi8Unwc&list=PLif6_xhXJh4Qvh2DU8DzzEN9crUW2RbNw&index=9&t=2255s" className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium">
                        <Play className="w-4 h-4 mr-1" />
                        Watch Video
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-neutral-50 p-8 rounded-2xl border border-gray-100">
                <div className="flex items-start space-x-4 mb-4">
                  <Calendar className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Global Vista UX Best Practices Summit, 2022</h3>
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
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-neutral-50 p-8 rounded-2xl border border-gray-100">
                <div className="flex items-start space-x-4 mb-4">
                  <Calendar className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Pluralsight Virtual Experience Summit, 2020</h3>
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI & Innovation Section */}
      <section className="py-20 bg-gradient-to-br from-accent-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Using and building with AI</h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-white p-6 rounded-2xl shadow-sm mb-4">
                  <Zap className="w-12 h-12 text-accent-500 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI workflow integration</h3>
                <p className="text-gray-600">
                  Helping teams integrate AI tools into their daily workflows, from ideation to execution, giving PMs and designers time back, while keeping them in control as the experts and avoiding common pitfalls and risk.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-white p-6 rounded-2xl shadow-sm mb-4">
                  <Code className="w-12 h-12 text-teal-500 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Agentic AI prototyping</h3>
                <p className="text-gray-600">
                  Specializing in agentic AI prototyping for design iteration, communication, handoff, and building real applications. Sharing my lessons from using AI as a creator and as a designer on a team shipping products to customers.
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-white p-6 rounded-2xl shadow-sm mb-4">
                  <Rocket className="w-12 h-12 text-primary-500 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Future-ready design</h3>
                <p className="text-gray-600">
                  Creating products and experiences that anticipate tomorrow's technologies while solving today's problems effectively. Please, don't just shoehorn in another chatbot. AI is a technology, use it where it makes sense to solve real problems in ways we couldn't before.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-start space-x-4">
                <Lightbulb className="w-8 h-8 text-accent-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Building the future, today</h3>
                  <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                    My experience with AI goes beyond theoretical knowledge. I actively build and prototype with cutting-edge AI technologies, 
                    understanding both their potential and limitations. This hands-on approach allows me to guide teams in making informed 
                    decisions about AI integration that deliver real business value.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Whether it's implementing AI-powered features in existing products, designing entirely new AI-native experiences, 
                    or helping teams understand how to work alongside AI tools, I bring practical expertise that bridges the gap between 
                    possibility and reality.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    For example: This website was built entirely with Claude Code Sonnet 4.0, with Bolt and Claude Code CLI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Path Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Career Path</h2>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">2024 - Present</div>
                    <div className="text-gray-600">Independent Consultant</div>
                    <div className="text-sm text-gray-500">Strategic design consulting, product leadership, and AI explorer. I've worked primarily with AI startups. I'm currently also working with a large healthcare company to spin up a new, modern project.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">2019 - 2024</div>
                    <div className="text-gray-600">Head of Product & Design, Pluralsight Flow</div>
                    <div className="text-sm text-gray-500">Designed key experiences to support enterprise growth, then grew and led the design team and design culture, transformed the company to product-led, designed and executed toward the product vision, helped the company scale, then took on leading product, research, design, and ops.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">2017 - 2019</div>
                    <div className="text-gray-600">Staff UX Designer, Qualcomm Life</div>
                    <div className="text-sm text-gray-500">Researched and designed highly complex, data-driven workflows to admin bedside patient monitors for hospitals. These complied with complex technical constraints & patient health risk assessments.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">2015 - 2017</div>
                    <div className="text-gray-600">Design Manager & Founding UX Designer, Neatly (pre-seed startup)</div>
                    <div className="text-sm text-gray-500">Led a design team of 4 in creating a lawyer/client case management platform, including an AI chatbot, secure video chat and messaging, billing and more.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">2014 - 2015</div>
                    <div className="text-gray-600">UX Architect, Piksel (client: AT&T Uverse.com)</div>
                    <div className="text-sm text-gray-500">Collaborate closely with client's product team to design best-in-class experiences for search and browse, live events, product/player pages,
and more, using research and user data, that met the user and business needs and the client's budget.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">2009 - 2014</div>
                    <div className="text-gray-600">Lead UX designer/PM, Websense</div>
                    <div className="text-sm text-gray-500">Led UX team transition into agile development framework & build UX research ops to include 400+ participants, while being PM and designer
for 9 scrum teams (in China) simultaneously across 3 network security products.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">2010</div>
                    <div className="text-gray-600">Cognitive science, Human Computer Interaction, UC San Diego</div>
                    <div className="text-sm text-gray-500">As part of gaining my degree, I worked in labs doing research on learning modalities in preschool and college-aged students, using interactive games, eye tracking, and on site observations. Also, I designed websites, researched and prototyped a mini-fridge, and spent hours researching, analyzing and then translating that research into products that solved real problems, within real-world constraints.</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Key Achievement</div>
                    <div className="text-gray-600">15+ Years Experience</div>
                    <div className="text-sm text-gray-500">Startups to enterprises across B2B & B2C</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to transform your product vision?</h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let's discuss how strategic design and innovative thinking can drive your business forward.
            </p>
            <ContactButton className="bg-primary-500 text-white hover:bg-primary-600 px-10 py-5 text-xl font-semibold">
              Start the conversation
            </ContactButton>
          </div>
        </div>
      </section>
    </div>
  );
};