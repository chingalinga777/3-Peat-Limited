import { Link } from "wouter";
import { Search, Cog, ClipboardCheck, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import React from "react";

const Services = () => {
  const [designOption, setDesignOption] = useState(1);
  
  const coreServices = [
    {
      icon: Search,
      title: "AI Readiness",
      description: "Comprehensive evaluation of your business processes, data infrastructure, and team capabilities to identify AI opportunities and readiness.",
      features: ["Process analysis", "Data quality review", "Technology gap analysis", "ROI projections"],
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: Cog,
      title: "Workflow Automation",
      description: "Design and implement automated workflows that streamline your operations and reduce manual tasks while maintaining quality.",
      features: ["Process mapping", "Automation design", "System integration", "Performance optimization"],
      color: "from-green-500 to-teal-600"
    },
    {
      icon: ClipboardCheck,
      title: "AI Audit",
      description: "Thorough review of existing AI systems and processes to ensure they're delivering value, operating efficiently, and meeting compliance standards.",
      features: ["Performance assessment", "Compliance review", "Security audit", "Optimization recommendations"],
      color: "from-orange-500 to-red-600"
    }
  ];

  // Design Option 1: Floating Cards with Hover Effects
  const DesignOption1 = () => (
    <div className="grid md:grid-cols-3 gap-8 mb-16">
      {coreServices.map((service, index) => {
        const IconComponent = service.icon;
        return (
          <div
            key={index}
            className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
          >
            <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <IconComponent className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-bold text-2xl text-[#0A2342] mb-4 group-hover:text-[#2CA58D] transition-colors duration-300">
              {service.title}
            </h3>
            <p className="text-[#333333] mb-6 leading-relaxed">
              {service.description}
            </p>
            <ul className="space-y-2 mb-6">
              {service.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center text-sm text-[#333333]">
                  <div className="w-2 h-2 bg-[#2CA58D] rounded-full mr-3"></div>
                  {feature}
                </li>
              ))}
            </ul>
            <Button className="w-full bg-[#2CA58D] hover:bg-[#249677] text-white group-hover:bg-[#0A2342] transition-all duration-300">
              Learn More <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        );
      })}
    </div>
  );

  // Design Option 2: Horizontal Cards with Side Animation
  const DesignOption2 = () => (
    <div className="space-y-6 mb-16">
      {coreServices.map((service, index) => {
        const IconComponent = service.icon;
        const isEven = index % 2 === 0;
        return (
          <div
            key={index}
            className={`group bg-[#F4F6F8] rounded-2xl p-8 hover:bg-white transition-all duration-500 hover:shadow-lg ${
              isEven ? 'hover:translate-x-2' : 'hover:-translate-x-2'
            }`}
          >
            <div className="flex items-center gap-8">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform duration-300`}>
                <IconComponent className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-2xl text-[#0A2342] mb-3 group-hover:text-[#2CA58D] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#333333] mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-3 py-1 bg-white rounded-full text-sm text-[#333333] border border-gray-200 group-hover:border-[#2CA58D] transition-colors duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <ChevronRight className="h-6 w-6 text-[#2CA58D] group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0" />
            </div>
          </div>
        );
      })}
    </div>
  );

  // Design Option 3: Minimalist Cards with Subtle Animations
  const DesignOption3 = () => (
    <div className="grid md:grid-cols-3 gap-1 mb-16">
      {coreServices.map((service, index) => {
        const IconComponent = service.icon;
        return (
          <div
            key={index}
            className="group bg-white p-8 hover:bg-[#F4F6F8] transition-all duration-300 relative overflow-hidden"
          >
            {/* Animated background accent */}
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500`}></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-6 group-hover:bg-[#2CA58D] transition-colors duration-300">
                <IconComponent className="h-6 w-6 text-[#0A2342] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-xl text-[#0A2342] mb-4">
                {service.title}
              </h3>
              <p className="text-[#333333] text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center text-xs text-[#333333] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Sparkles className="h-3 w-3 text-[#2CA58D] mr-2" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  // Design Option 4: Interactive Static Donut Chart with Breakaway Animation
  const DesignOption4 = () => {
    const [hoveredService, setHoveredService] = useState(null);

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
      const offsetDistance = hoveredService === index ? 25 : 0;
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
            onMouseEnter={() => {
              console.log('Hovering service:', index);
              setHoveredService(index);
            }}
            onMouseLeave={() => {
              console.log('Leaving service:', index);
              setHoveredService(null);
            }}
          />
          {/* Invisible overlay for better hover detection */}
          <path
            d={pathData}
            fill="transparent"
            stroke="transparent"
            strokeWidth="20"
            className="cursor-pointer"
            onMouseEnter={() => setHoveredService(index)}
            onMouseLeave={() => setHoveredService(null)}
          />
        </g>
      );
    });

    return (
      <div className="flex flex-col items-center mb-16 relative min-h-[600px]">
        <div className="relative">
          <svg 
            width="400" 
            height="400" 
            className="overflow-visible"
          >
            {donutSegments}
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center bg-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-lg border-4 border-white">
              <div className="text-sm font-bold text-[#0A2342] leading-tight">Core Services</div>
            </div>
          </div>
          
          {/* Service titles positioned around the donut */}
          {coreServices.map((service, index) => {
            const angle = (index * 120) + 60 - 90; // Center of each segment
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
        
        {/* Service description overlay */}
        {hoveredService !== null && (
          <div className="mt-8 bg-white p-6 rounded-xl shadow-2xl border border-gray-200 max-w-md animate-in slide-in-from-bottom-2 duration-300">
            <h3 className="font-bold text-xl text-[#0A2342] mb-3">
              {coreServices[hoveredService].title}
            </h3>
            <p className="text-[#333333] text-sm mb-4 leading-relaxed">
              {coreServices[hoveredService].description}
            </p>
            <ul className="space-y-2">
              {coreServices[hoveredService].features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center text-xs text-[#333333]">
                  <div className="w-1.5 h-1.5 bg-[#2CA58D] rounded-full mr-2"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl text-[#0A2342] mb-6">
            Our Core Services
          </h1>
          <p className="text-xl text-[#333333] max-w-3xl mx-auto mb-8">
            Three essential services designed to make your business AI-ready, streamline operations, and ensure optimal performance.
          </p>
          
          {/* Design Option Selector */}
          <div className="flex justify-center mb-12">
            <div className="bg-[#F4F6F8] p-2 rounded-lg inline-flex flex-wrap gap-1">
              <button
                onClick={() => setDesignOption(1)}
                className={`px-4 py-2 rounded-md transition-all duration-200 text-sm ${
                  designOption === 1 
                    ? 'bg-[#2CA58D] text-white shadow-md' 
                    : 'text-[#333333] hover:bg-white'
                }`}
              >
                Floating Cards
              </button>
              <button
                onClick={() => setDesignOption(2)}
                className={`px-4 py-2 rounded-md transition-all duration-200 text-sm ${
                  designOption === 2 
                    ? 'bg-[#2CA58D] text-white shadow-md' 
                    : 'text-[#333333] hover:bg-white'
                }`}
              >
                Horizontal Cards
              </button>
              <button
                onClick={() => setDesignOption(3)}
                className={`px-4 py-2 rounded-md transition-all duration-200 text-sm ${
                  designOption === 3 
                    ? 'bg-[#2CA58D] text-white shadow-md' 
                    : 'text-[#333333] hover:bg-white'
                }`}
              >
                Minimalist
              </button>
              <button
                onClick={() => setDesignOption(4)}
                className={`px-4 py-2 rounded-md transition-all duration-200 text-sm ${
                  designOption === 4 
                    ? 'bg-[#2CA58D] text-white shadow-md' 
                    : 'text-[#333333] hover:bg-white'
                }`}
              >
                Rotating Donut
              </button>
            </div>
          </div>
        </div>

        {/* Render Selected Design Option */}
        {designOption === 1 && <DesignOption1 />}
        {designOption === 2 && <DesignOption2 />}
        {designOption === 3 && <DesignOption3 />}
        {designOption === 4 && <DesignOption4 />}

        {/* Design Option Descriptions */}
        <div className="bg-[#F4F6F8] p-8 rounded-xl mb-16">
          <h3 className="font-bold text-xl text-[#0A2342] mb-4 text-center">Design Options Overview</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className={`p-4 rounded-lg transition-all duration-200 ${designOption === 1 ? 'bg-white shadow-md' : ''}`}>
              <h4 className="font-semibold text-[#0A2342] mb-2">Floating Cards</h4>
              <p className="text-sm text-[#333333]">Elegant cards with lift animation, gradient icons, and smooth hover effects.</p>
            </div>
            <div className={`p-4 rounded-lg transition-all duration-200 ${designOption === 2 ? 'bg-white shadow-md' : ''}`}>
              <h4 className="font-semibold text-[#0A2342] mb-2">Horizontal Cards</h4>
              <p className="text-sm text-[#333333]">Wide layout with alternating slide animations and feature tags.</p>
            </div>
            <div className={`p-4 rounded-lg transition-all duration-200 ${designOption === 3 ? 'bg-white shadow-md' : ''}`}>
              <h4 className="font-semibold text-[#0A2342] mb-2">Minimalist</h4>
              <p className="text-sm text-[#333333]">Clean, minimal design with subtle animations and colored accents.</p>
            </div>
            <div className={`p-4 rounded-lg transition-all duration-200 ${designOption === 4 ? 'bg-white shadow-md' : ''}`}>
              <h4 className="font-semibold text-[#0A2342] mb-2">Rotating Donut</h4>
              <p className="text-sm text-[#333333]">Dynamic rotating donut chart with hover popups. Interactive and engaging visual presentation.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="font-bold text-2xl text-[#0A2342] mb-4">Ready to Get Started?</h2>
          <p className="text-[#333333] mb-6">Let's discuss which services are right for your business.</p>
          <Link href="/contact">
            <Button className="bg-[#2CA58D] text-white px-8 py-4 text-lg hover:bg-[#249677]">
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
