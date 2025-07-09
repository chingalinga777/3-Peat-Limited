import { Link } from "wouter";
import { ArrowRight, CheckCircle, Zap, Bot, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import React from "react";

const Services = () => {
  const coreServices = [
    {
      title: "AI Readiness",
      description: "What is it? 3 Peat will assess your organization's current state of operations and develop a strategic roadmap for AI implementation, only for parts where it is deemed necessary",
      features: [
        "Comprehensive AI maturity assessment",
        "Strategic roadmap development",
        "Team training and change management",
        "Technology infrastructure evaluation"
      ],
      icon: CheckCircle
    },
    {
      title: "Workflow Automation",
      description: "Streamline your business processes with intelligent automation solutions.",
      features: [
        "Process analysis and optimization",
        "Custom automation development",
        "Integration with existing systems",
        "Performance monitoring and reporting"
      ],
      icon: Zap
    },
    {
      title: "AI Audit",
      description: "Evaluate your AI systems for performance, compliance, and optimization opportunities.",
      features: [
        "AI system performance analysis",
        "Risk assessment and mitigation",
        "Compliance and governance review",
        "Optimization recommendations"
      ],
      icon: Target
    }
  ];

  // Scroll to service section
  const scrollToService = (serviceIndex: number) => {
    const element = document.getElementById(`service-${serviceIndex}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #611e96 0%, #4a1875 100%)'}}>
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">3 Peat provides comprehensive AI solutions to transform your business operations and drive growth</p>
        </div>

        {/* What We Are / What We Are Not Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 gap-12">
            {/* What We Are */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">What We Are</h2>
              <ul className="space-y-4">
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-[#2CA58D] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Real consultants with over 30 years of corporate experience
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-[#2CA58D] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Problem solvers who utilise AI technologies to help with real world challenges
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-[#2CA58D] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Business owners; we've faced the same issues as other SMEs and help others navigate the way forward
                </li>
              </ul>
            </div>

            {/* What We Are Not */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">What We Are Not</h2>
              <ul className="space-y-4">
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Not Software Developers: Our consultants view your organisation's issues from a business lense
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Not affiliated to any AI tech stacks, we just focus on providing the best solutions for your business
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Not Pie in the Sky consultants: Our engagements deliver immediate implementable actions
                </li>
              </ul>
            </div>
          </div>
        </div>

        

        {/* Mobile-friendly service navigation */}
        <div className="md:hidden flex flex-col items-center mb-16 space-y-4">
          <h2 className="text-2xl font-bold text-white mb-6">Our Core Services</h2>
          <div className="w-full max-w-md space-y-4">
            {coreServices.map((service, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 cursor-pointer hover:bg-white/20 transition-all duration-300"
                onClick={() => scrollToService(index)}
              >
                <h3 className="text-lg font-bold text-white italic mb-2">{service.title}</h3>
                <p className="text-sm text-gray-200">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Service Sections */}
        <div className="space-y-16 mt-20">
          {coreServices.map((service, index) => (
            <div key={index} id={`service-${index}`} className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-6">{service.title}</h2>
                <p className="text-xl text-gray-200 mb-8">{service.description}</p>
                
                {index === 0 ? (
                  // Timeline for AI Readiness service
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-8 text-center">Typical AI Readiness Consult</h3>
                    <div className="relative max-w-3xl mx-auto">
                      {/* Timeline line */}
                      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#2ca58d]"></div>
                      
                      <div className="space-y-12">
                        {/* Stage 1 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            1
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Scoping and stakeholder interviews</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">2-5 days</p>
                            <p className="text-gray-200">Initial assessment of your business needs, stakeholder alignment, and project scope definition.</p>
                          </div>
                        </div>
                        
                        {/* Stage 2 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            2
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Database and Systems Analysis</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">4-7 days</p>
                            <p className="text-gray-200">Comprehensive evaluation of your current technology infrastructure and data readiness for AI implementation.</p>
                          </div>
                        </div>
                        
                        {/* Stage 3 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            3
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Strategic Roadmap and Team Training</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">1-5 days</p>
                            <p className="text-gray-200">Delivery of actionable AI implementation roadmap with team training and change management support.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Keep existing layout for other services
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4">Key Benefits</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start text-gray-200">
                            <div className="w-2 h-2 bg-[#2CA58D] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4">What You Get</h3>
                      <div className="space-y-3 text-gray-200">
                        {index === 1 && (
                          <>
                            <p>• Process analysis and optimization</p>
                            <p>• Custom automation solutions</p>
                            <p>• Integration with existing systems</p>
                            <p>• Performance monitoring and reporting</p>
                          </>
                        )}
                        {index === 2 && (
                          <>
                            <p>• In-depth AI capability assessment</p>
                            <p>• Risk analysis and mitigation strategies</p>
                            <p>• Compliance and governance framework</p>
                            <p>• Actionable improvement recommendations</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="mt-8 text-center">
                  <Button 
                    className="bg-[#2CA58D] text-white hover:bg-[#249677] text-lg px-8 py-3"
                    onClick={() => window.location.href = '/contact'}
                  >
                    Learn More About {service.title}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-gray-200 mb-8">
            Let's discuss how our AI solutions can help you achieve your goals
          </p>
          <Button 
            className="bg-[#2CA58D] text-white hover:bg-[#249677] text-lg px-8 py-3"
            onClick={() => window.location.href = '/contact'}
          >
            Get Started Today
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Services;