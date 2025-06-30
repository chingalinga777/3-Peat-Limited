import { Link } from "wouter";
import { Handshake, ServerCog, TrendingUp, CheckCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 hero-overlay">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080" 
            alt="Professional business team in strategic meeting" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-bold text-4xl md:text-6xl text-white leading-tight mb-6">
              Make Your SME <span className="text-[hsl(164,35%,46%)]">AI-Ready</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Empowering Small and Medium Enterprises with practical, results-driven AI solutions. 
              We demystify AI technology and make it accessible for your business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="bg-[hsl(164,35%,46%)] text-white px-8 py-4 text-lg hover:bg-[hsl(164,35%,36%)]">
                  Get Started Today
                </Button>
              </Link>
              <Link href="/approach">
                <Button variant="outline" className="border-2 border-white text-white px-8 py-4 text-lg hover:bg-white hover:text-[hsl(207,90%,14%)]">
                  Learn Our Approach
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-[hsl(213,27%,96%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl text-[hsl(207,90%,14%)] mb-4">
              Why Choose 3 Peat Limited?
            </h2>
            <p className="text-lg text-[hsl(0,0%,20%)] max-w-3xl mx-auto">
              We understand that AI can feel overwhelming. That's why we've built our consultancy around making AI accessible, practical, and profitable for SMEs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-[hsl(164,35%,46%)] mb-4">
                <Handshake className="h-12 w-12" />
              </div>
              <h3 className="font-semibold text-xl text-[hsl(207,90%,14%)] mb-4">Trusted Partnership</h3>
              <p className="text-[hsl(0,0%,20%)]">
                We work alongside your team, not as external consultants. Your success is our mission, and we're committed to long-term partnerships.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-[hsl(164,35%,46%)] mb-4">
                <ServerCog className="h-12 w-12" />
              </div>
              <h3 className="font-semibold text-xl text-[hsl(207,90%,14%)] mb-4">Practical Solutions</h3>
              <p className="text-[hsl(0,0%,20%)]">
                No buzzwords or theoretical concepts. We deliver concrete, implementable AI solutions that drive real business results.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-[hsl(164,35%,46%)] mb-4">
                <TrendingUp className="h-12 w-12" />
              </div>
              <h3 className="font-semibold text-xl text-[hsl(207,90%,14%)] mb-4">Measurable ROI</h3>
              <p className="text-[hsl(0,0%,20%)]">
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
              <h2 className="font-bold text-3xl md:text-4xl text-[hsl(207,90%,14%)] mb-6">
                Comprehensive AI Readiness Services
              </h2>
              <p className="text-lg text-[hsl(0,0%,20%)] mb-8">
                From initial assessment to full implementation, we guide your journey to becoming AI-ready with services tailored specifically for SMEs.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[hsl(164,35%,46%)] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[hsl(207,90%,14%)]">AI Readiness Assessment</h4>
                    <p className="text-[hsl(0,0%,20%)]">Comprehensive evaluation of your current capabilities and AI potential.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[hsl(164,35%,46%)] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[hsl(207,90%,14%)]">Strategic Implementation</h4>
                    <p className="text-[hsl(0,0%,20%)]">Step-by-step roadmap for integrating AI into your business processes.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[hsl(164,35%,46%)] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[hsl(207,90%,14%)]">Team Training & Support</h4>
                    <p className="text-[hsl(0,0%,20%)]">Ongoing education and support to ensure your team maximizes AI benefits.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/services">
                <Button className="bg-[hsl(164,35%,46%)] text-white px-8 py-4 hover:bg-[hsl(164,35%,36%)]">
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
      <section className="py-20 bg-[hsl(213,27%,96%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl text-[hsl(207,90%,14%)] mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-[hsl(0,0%,20%)]">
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
              <p className="text-[hsl(0,0%,20%)] italic mb-4">
                "3 Peat Limited transformed our understanding of AI. What seemed impossible is now driving 30% efficiency gains in our operations."
              </p>
              <div>
                <p className="font-semibold text-[hsl(207,90%,14%)]">Sarah Mitchell</p>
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
              <p className="text-[hsl(0,0%,20%)] italic mb-4">
                "The team's practical approach made AI adoption seamless. Our customer service quality improved dramatically."
              </p>
              <div>
                <p className="font-semibold text-[hsl(207,90%,14%)]">James Rodriguez</p>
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
              <p className="text-[hsl(0,0%,20%)] italic mb-4">
                "Finally, an AI consultancy that understands SME challenges. Their roadmap was realistic and achievable."
              </p>
              <div>
                <p className="font-semibold text-[hsl(207,90%,14%)]">Emma Thompson</p>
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
            <Button className="bg-[hsl(164,35%,46%)] text-white px-8 py-4 text-lg hover:bg-[hsl(164,35%,36%)]">
              Start Your AI Journey Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
