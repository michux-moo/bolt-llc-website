import React from 'react';
import { ArrowLeft, User, Target, Briefcase, Zap } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { BlogLink } from './BlogLink';
import { LinkedInLink } from './LinkedInLink';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

export const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: <User className="w-8 h-8" />,
      title: "Coaching & mentoring",
      description: <p>I approach coaching and mentoring by learning an individual's goals and then leaning into their strengths and finding opportunities to improve aligned to those goals. We create a plan with small, actionable steps to improve, build confidence, reflect on, and learn. I'm here to help every step of the way. <br></br><br></br>
I have successfully coached designers, PMs, program managers, and product and design managers to multiple promotions, through career pivots, and through very difficult situations. <br></br><br></br>From a skills standpoint, I have particular expertise in using data to inform decisions, create hypotheses and experiments, perform research, measuring outcomes effectively, and executive communication and presentation. </p>
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Business strategy consulting",
      description: <p>I have expertise in improving efficiencies through PDLC and SDLC imrpovements. <br></br><br></br>I am a strong advocate of moving from a requirements and output-oriented business to outcome-oriented and user-centric. <br></br><br></br>This starts from crafting a vision for tomorrow and a strategy to get there, the team being inspired by these, knowing how to make decisions aligned to them, and then empowering your teams to execute on solving real user problems today to move the needle for your business and delight users.</p>
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Contract leadership",
      description: "With 15 years experience in PM/design hybrid roles, 6 of these in leadership positions, I can onboard quickly and provide immediate in-house support as a contract product or design lead or leader, able to support your team or project."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI integration & workflow",
      description: <p>I've crafted visions with AI, delivered products with ML and AI, and integrated AI in my design workflow as an individual and within a team. I've built products from zero-production with agentic AI coding, and have many lessons learned. <br></br><br></br>Instead of asking your team to play with AI and see how it goes, kick start using AI while avoiding some of the key pitfalls that lead to time sink, frustration, and risk. <br></br><br></br>Instead of asking them to figure out how to build an AI-first product, use a process that keeps business and user problems at the center while incorporating AI as the technology to push your product to the forefront. Start tackling how to create and design with AI for the future, not just today's chatbot.</p>
    }
  ];

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      {/* Navigation */}
      <Navigation variant="transparent" className="sticky top-0 z-50" />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-white mb-6">Services</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Four key ways I support businesses and teams in creating exceptional products and experiences
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-dark-700/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-primary-500/20 hover:border-primary-400/40">
                <div className="text-secondary-400 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <ContactButton className="bg-secondary-500 text-white hover:bg-secondary-600 px-10 py-5 text-xl font-semibold shadow-2xl">
              Get started today
            </ContactButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer variant="dark" />
    </div>
  );
};