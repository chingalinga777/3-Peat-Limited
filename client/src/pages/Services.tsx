import { Link } from "wouter";
import { Search, Cog, ClipboardCheck, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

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
            <div className="bg-[#F4F6F8] p-2 rounded-lg inline-flex">
              <button
                onClick={() => setDesignOption(1)}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  designOption === 1 
                    ? 'bg-[#2CA58D] text-white shadow-md' 
                    : 'text-[#333333] hover:bg-white'
                }`}
              >
                Option 1: Floating Cards
              </button>
              <button
                onClick={() => setDesignOption(2)}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  designOption === 2 
                    ? 'bg-[#2CA58D] text-white shadow-md' 
                    : 'text-[#333333] hover:bg-white'
                }`}
              >
                Option 2: Horizontal Cards
              </button>
              <button
                onClick={() => setDesignOption(3)}
                className={`px-6 py-2 rounded-md transition-all duration-200 ${
                  designOption === 3 
                    ? 'bg-[#2CA58D] text-white shadow-md' 
                    : 'text-[#333333] hover:bg-white'
                }`}
              >
                Option 3: Minimalist
              </button>
            </div>
          </div>
        </div>

        {/* Render Selected Design Option */}
        {designOption === 1 && <DesignOption1 />}
        {designOption === 2 && <DesignOption2 />}
        {designOption === 3 && <DesignOption3 />}

        {/* Design Option Descriptions */}
        <div className="bg-[#F4F6F8] p-8 rounded-xl mb-16">
          <h3 className="font-bold text-xl text-[#0A2342] mb-4 text-center">Design Options Overview</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className={`p-4 rounded-lg transition-all duration-200 ${designOption === 1 ? 'bg-white shadow-md' : ''}`}>
              <h4 className="font-semibold text-[#0A2342] mb-2">Option 1: Floating Cards</h4>
              <p className="text-sm text-[#333333]">Elegant cards with lift animation, gradient icons, and smooth hover effects. Great for showcasing services prominently.</p>
            </div>
            <div className={`p-4 rounded-lg transition-all duration-200 ${designOption === 2 ? 'bg-white shadow-md' : ''}`}>
              <h4 className="font-semibold text-[#0A2342] mb-2">Option 2: Horizontal Cards</h4>
              <p className="text-sm text-[#333333]">Wide layout with alternating slide animations and feature tags. Perfect for detailed service descriptions.</p>
            </div>
            <div className={`p-4 rounded-lg transition-all duration-200 ${designOption === 3 ? 'bg-white shadow-md' : ''}`}>
              <h4 className="font-semibold text-[#0A2342] mb-2">Option 3: Minimalist</h4>
              <p className="text-sm text-[#333333]">Clean, minimal design with subtle animations and colored accents. Ideal for a professional, understated look.</p>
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
