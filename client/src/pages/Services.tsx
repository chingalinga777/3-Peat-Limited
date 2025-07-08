import { Link } from "wouter";
import { ArrowRight, CheckCircle, Zap, Bot, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import React from "react";

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [hoverTimeoutId, setHoverTimeoutId] = useState(null);
  
  const coreServices = [
    {
      title: "AI Readiness",
      description: "Assess your organization's current state and develop a strategic roadmap for AI implementation.",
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

  const handleMouseEnter = (index: number) => {
    if (hoverTimeoutId) {
      clearTimeout(hoverTimeoutId);
      setHoverTimeoutId(null);
    }
    setHoveredService(index);
  };

  const handleMouseLeave = () => {
    const timeoutId = setTimeout(() => {
      setHoveredService(null);
    }, 100); // Small delay to prevent flashing
    setHoverTimeoutId(timeoutId);
  };

  const cyanShades = ['#22d3ee', '#06b6d4', '#0891b2']; // Different shades of cyan

  const donutSegments = coreServices.map((service, index) => {
    const startAngle = (index * 120) - 90; // -90 to start from top
    const endAngle = ((index + 1) * 120) - 90;
    const largeArcFlag = 120 > 180 ? 1 : 0;
    
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;
    
    const outerRadius = hoveredService === index ? 160 : 140; // Enlarge on hover
    const innerRadius = 80;
    
    // Calculate offset for breakaway effect
    const offsetDistance = hoveredService === index ? 35 : 0;
    const centerAngle = (startAngle + endAngle) / 2;
    const centerAngleRad = (centerAngle * Math.PI) / 180;
    const offsetX = offsetDistance * Math.cos(centerAngleRad);
    const offsetY = offsetDistance * Math.sin(centerAngleRad);
    
    const centerX = 200 + offsetX;
    const centerY = 200 + offsetY;
    
    const x1 = centerX + outerRadius * Math.cos(startAngleRad);
    const y1 = centerY + outerRadius * Math.sin(startAngleRad);
    const x2 = centerX + outerRadius * Math.cos(endAngleRad);
    const y2 = centerY + outerRadius * Math.sin(endAngleRad);
    
    const x3 = centerX + innerRadius * Math.cos(endAngleRad);
    const y3 = centerY + innerRadius * Math.sin(endAngleRad);
    const x4 = centerX + innerRadius * Math.cos(startAngleRad);
    const y4 = centerY + innerRadius * Math.sin(startAngleRad);
    
    const pathData = [
      `M ${x1} ${y1}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
      'Z'
    ].join(' ');
    
    return (
      <g key={index}>
        <path
          d={pathData}
          fill={cyanShades[index]}
          stroke="none"
          className="transition-all duration-500 cursor-pointer"
          style={{
            opacity: hoveredService === null || hoveredService === index ? 1 : 0.4,
            filter: hoveredService === index ? 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' : 'none'
          }}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          onClick={() => scrollToService(index)}
        />
        {/* Invisible overlay for better hover detection */}
        <path
          d={pathData}
          fill="transparent"
          stroke="transparent"
          strokeWidth="20"
          className="cursor-pointer"
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          onClick={() => scrollToService(index)}
        />
      </g>
    );
  });

  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #611e96 0%, #4a1875 100%)'}}>
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Comprehensive AI solutions to transform your business operations and drive growth
          </p>
        </div>

        {/* Interactive Donut - Hidden on mobile */}
        <div className="hidden md:flex flex-col items-center mb-16 relative min-h-[600px]">
          <div className="relative">
            <svg 
              width="400" 
              height="400" 
              className="overflow-visible"
            >
              {donutSegments}
            </svg>
            

            
            {/* Service titles positioned around the donut */}
            {coreServices.map((service, index) => {
              const angle = (index * 120) + 60 - 90; // Center of each segment
              const baseRadius = 220;
              const hoverRadius = 280; // Move further out when hovered
              const radius = hoveredService === index ? hoverRadius : baseRadius;
              const x = 200 + radius * Math.cos((angle * Math.PI) / 180);
              const y = 200 + radius * Math.sin((angle * Math.PI) / 180);
              
              return (
                <div
                  key={index}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center cursor-pointer"
                  style={{ left: x, top: y }}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => scrollToService(index)}
                >
                  <div className={`px-4 py-2 rounded-lg transition-all duration-500 text-lg italic bg-transparent text-white ${
                    hoveredService === index 
                      ? 'scale-110 font-bold' 
                      : 'font-semibold'
                  }`}>
                    {service.title}
                  </div>
                </div>
              );
            })}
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
                      {index === 0 && (
                        <>
                          <p>• Comprehensive AI readiness assessment</p>
                          <p>• Strategic roadmap for AI implementation</p>
                          <p>• Team training and change management</p>
                          <p>• Ongoing support and optimization</p>
                        </>
                      )}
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