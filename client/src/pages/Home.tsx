import { Link } from "wouter";
import { Handshake, ServerCog, TrendingUp, CheckCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import React from "react";

// Core Services Donut Component
const CoreServicesDonut = () => {
  const [hoveredService, setHoveredService] = useState(null);
  
  const coreServices = [
    {
      title: "AI Readiness",
      description: "Assess your organization's current state and develop a strategic roadmap for AI implementation.",
    },
    {
      title: "Workflow Automation",
      description: "Streamline your business processes with intelligent automation solutions.",
    },
    {
      title: "AI Audit",
      description: "Evaluate your AI systems for performance, compliance, and optimization opportunities.",
    }
  ];

  const navigateToServices = () => {
    window.location.href = '/services';
  };

  const cyanShades = ['#22d3ee', '#06b6d4', '#0891b2'];

  const donutSegments = coreServices.map((service, index) => {
    const startAngle = (index * 120) - 90;
    const endAngle = ((index + 1) * 120) - 90;
    const largeArcFlag = 120 > 180 ? 1 : 0;
    
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;
    
    const outerRadius = hoveredService === index ? 160 : 140;
    const innerRadius = 80;
    
    const offsetDistance = hoveredService === index ? 15 : 0;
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
          stroke="white"
          strokeWidth="4"
          className="transition-all duration-500 cursor-pointer"
          style={{
            opacity: hoveredService === null || hoveredService === index ? 1 : 0.4,
            filter: hoveredService === index ? 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' : 'none'
          }}
          onMouseEnter={() => setHoveredService(index)}
          onMouseLeave={() => setHoveredService(null)}
          onClick={navigateToServices}
        />
        <path
          d={pathData}
          fill="transparent"
          stroke="transparent"
          strokeWidth="20"
          className="cursor-pointer"
          onMouseEnter={() => setHoveredService(index)}
          onMouseLeave={() => setHoveredService(null)}
          onClick={navigateToServices}
        />
      </g>
    );
  });

  return (
    <div className="flex flex-col items-center mb-8 relative min-h-[500px]">
      <div className="relative">
        <svg width="400" height="400" className="overflow-visible">
          {donutSegments}
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center bg-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-lg border-4 border-white">
            <div className="text-sm font-bold text-[#0A2342] leading-tight">Core Services</div>
          </div>
        </div>
        
        {coreServices.map((service, index) => {
          const angle = (index * 120) + 60 - 90;
          const labelRadius = 220;
          const x = 200 + labelRadius * Math.cos((angle * Math.PI) / 180);
          const y = 200 + labelRadius * Math.sin((angle * Math.PI) / 180);
          
          return (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none"
              style={{ left: x, top: y }}
            >
              <div className={`px-4 py-2 rounded-lg transition-all duration-500 ${
                hoveredService === index 
                  ? 'bg-white shadow-lg scale-110 text-[#0A2342] font-bold' 
                  : 'bg-gray-100 text-[#333333] font-semibold'
              }`}>
                {service.title}
              </div>
            </div>
          );
        })}
      </div>
      
      {hoveredService !== null && (
        <div className="mt-8 bg-white p-6 rounded-xl shadow-2xl border border-gray-200 max-w-md animate-in slide-in-from-bottom-2 duration-300">
          <h3 className="font-bold text-xl text-[#0A2342] mb-3">
            {coreServices[hoveredService].title}
          </h3>
          <p className="text-[#333333] text-sm mb-4 leading-relaxed">
            {coreServices[hoveredService].description}
          </p>
          <div className="text-center">
            <Button 
              className="bg-[#2CA58D] text-white hover:bg-[#249677] text-sm px-6 py-2"
              onClick={navigateToServices}
            >
              Learn More
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

const Home = () => {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const phrases = ["AI Automation", "Workflow Automation", "AI Auditing"];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPhrase((prev) => (prev + 1) % phrases.length);
        setIsAnimating(false);
      }, 200);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] md:min-h-screen flex items-center bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl pt-8 sm:pt-0 mx-auto text-center">
            <h1 className="font-bold text-4xl sm:text-5xl md:text-7xl text-white leading-tight mb-6">
              <em>We are</em>{" "}
              <span className={`text-cyan-400 transition-all duration-300 ease-in-out ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
                {phrases[currentPhrase]}
              </span>
            </h1>
          </div>
        </div>
      </section>
      {/* Core Services Donut Section */}
      <section className="py-20 bg-[#611e97]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-4xl md:text-5xl text-[#0A2342] mb-6">
              Our Core Services
            </h2>
            <p className="text-xl text-[#333333] max-w-3xl mx-auto">
              Three essential services designed to make your business AI-ready, streamline operations, and ensure optimal performance.
            </p>
          </div>
          
          <CoreServicesDonut />
        </div>
      </section>
      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div>
              <h2 className="font-bold text-3xl md:text-4xl text-white mb-6">
                Comprehensive AI Readiness Services
              </h2>
              <p className="text-lg text-gray-200 mb-8">
                From initial assessment to full implementation, we guide your journey to becoming AI-ready with services tailored specifically for SMEs.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white">AI Readiness Assessment</h4>
                    <p className="text-gray-200">Comprehensive evaluation of your current capabilities and AI potential.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white">Strategic Implementation</h4>
                    <p className="text-gray-200">Step-by-step roadmap for integrating AI into your business processes.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white">Team Training & Support</h4>
                    <p className="text-gray-200">Ongoing education and support to ensure your team maximizes AI benefits.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/services">
                <Button className="bg-[#2CA58D] text-white px-8 py-4 hover:bg-[#249677]">
                  Explore All Services
                </Button>
              </Link>
            </div>
            
            
          </div>
        </div>
      </section>
      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-200">
              Hear from SME leaders who've successfully implemented AI with our guidance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-[#333333] italic mb-4">
                "3 Peat Limited transformed our understanding of AI. What seemed impossible is now driving 30% efficiency gains in our operations."
              </p>
              <div>
                <p className="font-semibold text-[#0A2342]">Sarah Mitchell</p>
                <p className="text-sm text-gray-600">CEO, Mitchell Manufacturing</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-[#333333] italic mb-4">
                "The team's practical approach made AI adoption seamless. Our customer service quality improved dramatically."
              </p>
              <div>
                <p className="font-semibold text-[#0A2342]">James Rodriguez</p>
                <p className="text-sm text-gray-600">Operations Director, TechServe Solutions</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-[#333333] italic mb-4">
                "Finally, an AI consultancy that understands SME challenges. Their roadmap was realistic and achievable."
              </p>
              <div>
                <p className="font-semibold text-[#0A2342]">Emma Thompson</p>
                <p className="text-sm text-gray-600">Founder, Thompson Logistics</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-bold text-3xl md:text-4xl text-white mb-6">
            Ready to Transform Your Business with AI?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Join the growing number of SMEs that have successfully implemented AI solutions. 
            Let's discuss how we can make your business AI-ready.
          </p>
          <Link href="/contact">
            <Button className="bg-[#2CA58D] text-white px-8 py-4 text-lg hover:bg-[#249677]">
              Start Your AI Journey Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
