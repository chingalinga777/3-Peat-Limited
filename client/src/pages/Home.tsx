import { Link } from "wouter";
import { Handshake, ServerCog, TrendingUp, CheckCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const Home = () => {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const phrases = ["AI Automation", "Workflow Automation", "AI Auditing"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="font-bold text-5xl md:text-7xl text-white leading-tight mb-6">
              We are{" "}
              <span className="inline-block relative h-20 overflow-hidden align-top">
                <span 
                  className="text-cyan-400 absolute top-0 left-0 rotating-text"
                  style={{
                    transform: `translateY(${currentPhrase * -100}%)`,
                  }}
                >
                  <span className="block h-20 flex items-center">{phrases[0]}</span>
                  <span className="block h-20 flex items-center">{phrases[1]}</span>
                  <span className="block h-20 flex items-center">{phrases[2]}</span>
                </span>
              </span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Empowering Small and Medium Enterprises with practical, results-driven AI solutions. 
              We demystify AI technology and make it accessible for your business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="bg-[#2CA58D] text-white px-8 py-4 text-lg hover:bg-[#249677]">
                  Get Started Today
                </Button>
              </Link>
              <Link href="/approach">
                <Button variant="outline" className="border-2 border-white text-white px-8 py-4 text-lg hover:bg-white hover:text-[#0A2342]">
                  Learn Our Approach
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-[#F4F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl text-[#0A2342] mb-4">
              Why Choose 3 Peat Limited?
            </h2>
            <p className="text-lg text-[#333333] max-w-3xl mx-auto">
              We understand that AI can feel overwhelming. That's why we've built our consultancy around making AI accessible, practical, and profitable for SMEs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-[#2CA58D] mb-4">
                <Handshake className="h-12 w-12" />
              </div>
              <h3 className="font-semibold text-xl text-[#0A2342] mb-4">Trusted Partnership</h3>
              <p className="text-[#333333]">
                We work alongside your team, not as external consultants. Your success is our mission, and we're committed to long-term partnerships.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-[#2CA58D] mb-4">
                <ServerCog className="h-12 w-12" />
              </div>
              <h3 className="font-semibold text-xl text-[#0A2342] mb-4">Practical Solutions</h3>
              <p className="text-[#333333]">
                No buzzwords or theoretical concepts. We deliver concrete, implementable AI solutions that drive real business results.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-[#2CA58D] mb-4">
                <TrendingUp className="h-12 w-12" />
              </div>
              <h3 className="font-semibold text-xl text-[#0A2342] mb-4">Measurable ROI</h3>
              <p className="text-[#333333]">
                Every AI implementation we recommend comes with clear metrics and expected returns on your investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-bold text-3xl md:text-4xl text-[#0A2342] mb-6">
                Comprehensive AI Readiness Services
              </h2>
              <p className="text-lg text-[#333333] mb-8">
                From initial assessment to full implementation, we guide your journey to becoming AI-ready with services tailored specifically for SMEs.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#0A2342]">AI Readiness Assessment</h4>
                    <p className="text-[#333333]">Comprehensive evaluation of your current capabilities and AI potential.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#0A2342]">Strategic Implementation</h4>
                    <p className="text-[#333333]">Step-by-step roadmap for integrating AI into your business processes.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#0A2342]">Team Training & Support</h4>
                    <p className="text-[#333333]">Ongoing education and support to ensure your team maximizes AI benefits.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/services">
                <Button className="bg-[#2CA58D] text-white px-8 py-4 hover:bg-[#249677]">
                  Explore All Services
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Business professionals working together on strategic planning" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#F4F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl text-[#0A2342] mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-[#333333]">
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
