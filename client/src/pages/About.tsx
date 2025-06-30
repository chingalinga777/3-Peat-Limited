import { Link } from "wouter";
import { Heart, Lightbulb, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Human-Centric",
      description: "AI should enhance human capabilities, not replace them. We design solutions that empower your team and strengthen your customer relationships."
    },
    {
      icon: Lightbulb,
      title: "Practical Innovation",
      description: "We focus on proven, practical AI solutions that deliver immediate value rather than pursuing cutting-edge technology for its own sake."
    },
    {
      icon: Users,
      title: "Partnership",
      description: "We work as partners, not vendors. Your success is our success, and we're committed to long-term relationships built on trust and results."
    }
  ];

  const team = [
    {
      name: "Dr. Michael Chen",
      role: "Founder & CEO",
      description: "15+ years in AI research and SME consulting. PhD in Machine Learning from Cambridge University.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "Sarah Williams",
      role: "CTO & Co-Founder",
      description: "Technology strategist with 12 years in enterprise AI implementations and SME digital transformation.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "James Rodriguez",
      role: "Head of Implementation",
      description: "Former SME owner turned AI consultant. Specializes in practical implementation and change management.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300"
    }
  ];

  const stats = [
    { number: "200+", label: "SMEs Served" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "£2.5M", label: "Client Savings Generated" },
    { number: "5", label: "Years Experience" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl text-[hsl(207,90%,14%)] mb-6">
            About 3 Peat Limited
          </h1>
          <p className="text-xl text-[hsl(0,0%,20%)] max-w-3xl mx-auto">
            We're passionate about empowering Small and Medium Enterprises with AI solutions that drive real business results. 
            Our mission is to make AI accessible, practical, and profitable for every SME.
          </p>
        </div>

        {/* Company Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="font-bold text-3xl text-[hsl(207,90%,14%)] mb-6">Our Story</h2>
            <p className="text-[hsl(0,0%,20%)] mb-4">
              3 Peat Limited was founded with a simple belief: every business, regardless of size, should have access to the transformative power of AI. 
              We saw how larger corporations were leveraging AI to gain competitive advantages while SMEs were left behind due to complexity and cost barriers.
            </p>
            <p className="text-[hsl(0,0%,20%)] mb-4">
              Our founders, with decades of combined experience in AI, business strategy, and SME operations, decided to bridge this gap. 
              We've developed methodologies specifically designed for smaller organizations, making AI implementation practical and affordable.
            </p>
            <p className="text-[hsl(0,0%,20%)]">
              Today, we're proud to have helped hundreds of SMEs successfully integrate AI into their operations, 
              achieving measurable improvements in efficiency, customer satisfaction, and profitability.
            </p>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Diverse team of professionals collaborating in modern office setting" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>

        {/* Values */}
        <div className="bg-[hsl(213,27%,96%)] p-12 rounded-xl mb-20">
          <h2 className="font-bold text-3xl text-[hsl(207,90%,14%)] mb-8 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="text-[hsl(164,35%,46%)] mb-4 flex justify-center">
                    <IconComponent className="h-12 w-12" />
                  </div>
                  <h3 className="font-semibold text-xl text-[hsl(207,90%,14%)] mb-4">{value.title}</h3>
                  <p className="text-[hsl(0,0%,20%)]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="font-bold text-3xl text-[hsl(207,90%,14%)] mb-12 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img 
                  src={member.image} 
                  alt={`${member.name} - ${member.role}`} 
                  className="w-48 h-48 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold text-xl text-[hsl(207,90%,14%)] mb-2">{member.name}</h3>
                <p className="text-[hsl(164,35%,46%)] font-medium mb-3">{member.role}</p>
                <p className="text-[hsl(0,0%,20%)] text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 text-center mb-16">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-4xl font-bold text-[hsl(164,35%,46%)] mb-2">{stat.number}</div>
              <p className="text-[hsl(0,0%,20%)]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-4">Ready to Work with Us?</h2>
          <p className="text-[hsl(0,0%,20%)] mb-6">Let's discuss how we can help your business become AI-ready.</p>
          <Link href="/contact">
            <Button className="bg-[hsl(164,35%,46%)] text-white px-8 py-4 text-lg hover:bg-[hsl(164,35%,36%)]">
              Start the Conversation
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
