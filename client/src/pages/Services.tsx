import { Link } from "wouter";
import { Search, Route, Wrench, GraduationCap, Headphones, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "AI Readiness Assessment",
      description: "Comprehensive evaluation of your business processes, data infrastructure, and team capabilities to identify AI opportunities.",
      features: ["Process analysis", "Data quality review", "Technology gap analysis", "ROI projections"]
    },
    {
      icon: Route,
      title: "AI Strategy Development",
      description: "Custom AI roadmaps that align with your business goals, budget constraints, and growth timeline.",
      features: ["Strategic planning", "Technology selection", "Implementation timeline", "Risk mitigation"]
    },
    {
      icon: Wrench,
      title: "AI Implementation",
      description: "Hands-on implementation of AI solutions with minimal disruption to your daily operations.",
      features: ["System integration", "Pilot programs", "Quality assurance", "Performance monitoring"]
    },
    {
      icon: GraduationCap,
      title: "Team Training",
      description: "Comprehensive training programs to ensure your team can effectively use and maintain AI systems.",
      features: ["Custom workshops", "Hands-on practice", "Best practices guide", "Certification programs"]
    },
    {
      icon: Headphones,
      title: "Ongoing Support",
      description: "Continuous support and optimization to ensure your AI solutions deliver maximum value over time.",
      features: ["24/7 technical support", "Regular optimization", "System updates", "Performance reports"]
    },
    {
      icon: Shield,
      title: "AI Ethics & Compliance",
      description: "Ensure your AI implementations meet ethical standards and regulatory requirements.",
      features: ["Ethics framework", "Compliance audits", "Data privacy", "Risk assessment"]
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
