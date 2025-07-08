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

  const packages = [
    {
      name: "Starter Package",
      description: "Perfect for SMEs beginning their AI journey",
      features: ["AI Readiness Assessment", "Basic Strategy Development", "Initial Team Training"],
      price: "From £5,000",
      popular: false
    },
    {
      name: "Growth Package",
      description: "Comprehensive AI implementation for growing businesses",
      features: ["Complete Assessment & Strategy", "AI Implementation", "Team Training & Support", "3 Months Ongoing Support"],
      price: "From £15,000",
      popular: true
    },
    {
      name: "Enterprise Package",
      description: "Full-scale AI transformation for established SMEs",
      features: ["Complete AI Transformation", "Multiple System Integration", "Advanced Training Programs", "12 Months Support"],
      price: "From £30,000",
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl text-[hsl(207,90%,14%)] mb-6">
            Our Services
          </h1>
          <p className="text-xl text-[hsl(0,0%,20%)] max-w-3xl mx-auto">
            Comprehensive AI consultancy services designed specifically for Small and Medium Enterprises. 
            From initial assessment to full implementation and beyond.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-[hsl(213,27%,96%)] p-8 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <div className="text-[hsl(164,35%,46%)] mb-4">
                  <IconComponent className="h-12 w-12" />
                </div>
                <h3 className="font-semibold text-xl text-[hsl(207,90%,14%)] mb-4">{service.title}</h3>
                <p className="text-[hsl(0,0%,20%)] mb-6">
                  {service.description}
                </p>
                <ul className="text-sm text-[hsl(0,0%,20%)] space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <div className="w-2 h-2 bg-[hsl(164,35%,46%)] rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Service Packages */}
        <div className="bg-[hsl(213,27%,96%)] p-8 rounded-xl">
          <h2 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-6 text-center">Service Packages</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className={`bg-white p-6 rounded-lg text-center ${pkg.popular ? 'border-2 border-[hsl(164,35%,46%)]' : ''}`}>
                {pkg.popular && (
                  <div className="bg-[hsl(164,35%,46%)] text-white px-3 py-1 rounded-full text-sm font-semibold mb-2">Most Popular</div>
                )}
                <h3 className="font-semibold text-lg text-[hsl(207,90%,14%)] mb-4">{pkg.name}</h3>
                <p className="text-[hsl(0,0%,20%)] mb-4">{pkg.description}</p>
                <ul className="text-sm text-[hsl(0,0%,20%)] space-y-2 mb-6">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>{feature}</li>
                  ))}
                </ul>
                <div className="text-2xl font-bold text-[hsl(164,35%,46%)] mb-4">{pkg.price}</div>
                <Link href="/contact">
                  <Button className="bg-[hsl(164,35%,46%)] text-white hover:bg-[hsl(164,35%,36%)]">
                    {index === 0 ? 'Get Started' : index === 1 ? 'Learn More' : 'Contact Us'}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-4">Ready to Get Started?</h2>
          <p className="text-[hsl(0,0%,20%)] mb-6">Let's discuss which services are right for your business.</p>
          <Link href="/contact">
            <Button className="bg-[hsl(164,35%,46%)] text-white px-8 py-4 text-lg hover:bg-[hsl(164,35%,36%)]">
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
