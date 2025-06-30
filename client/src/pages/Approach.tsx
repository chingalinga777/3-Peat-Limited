import { Link } from "wouter";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Approach = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl text-[hsl(207,90%,14%)] mb-6">
            Our Proven Approach
          </h1>
          <p className="text-xl text-[hsl(0,0%,20%)] max-w-3xl mx-auto">
            We've developed a systematic methodology that takes the complexity out of AI adoption, 
            ensuring your SME can confidently embrace AI technology.
          </p>
        </div>

        {/* Methodology Steps */}
        <div className="space-y-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-[hsl(164,35%,46%)] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-6">1</div>
              <h3 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-4">Discovery & Assessment</h3>
              <p className="text-[hsl(0,0%,20%)] mb-6">
                We begin by understanding your business inside and out. Our comprehensive assessment evaluates your current processes, 
                data infrastructure, team capabilities, and strategic objectives to identify the best AI opportunities.
              </p>
              <ul className="text-[hsl(0,0%,20%)] space-y-2">
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Business process mapping</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Data readiness evaluation</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Team skill assessment</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Technology infrastructure review</li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Business analyst reviewing data and processes on multiple screens" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Diverse team collaborating on strategic planning with charts and documents" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <div className="bg-[hsl(164,35%,46%)] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-6">2</div>
              <h3 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-4">Strategic Planning</h3>
              <p className="text-[hsl(0,0%,20%)] mb-6">
                Based on our assessment, we create a tailored AI roadmap that aligns with your business goals and budget. 
                This phase ensures every AI initiative directly supports your growth objectives.
              </p>
              <ul className="text-[hsl(0,0%,20%)] space-y-2">
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Custom AI strategy development</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />ROI projections and timelines</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Risk assessment and mitigation</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Resource allocation planning</li>
              </ul>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-[hsl(164,35%,46%)] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-6">3</div>
              <h3 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-4">Phased Implementation</h3>
              <p className="text-[hsl(0,0%,20%)] mb-6">
                We implement AI solutions in manageable phases, allowing your team to adapt and learn progressively. 
                This approach minimizes disruption while maximizing adoption success.
              </p>
              <ul className="text-[hsl(0,0%,20%)] space-y-2">
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Pilot project execution</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Gradual system integration</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Continuous performance monitoring</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Iterative improvements</li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Technology team implementing solutions on computers" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional training session with people learning at computers" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <div className="bg-[hsl(164,35%,46%)] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-6">4</div>
              <h3 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-4">Training & Optimization</h3>
              <p className="text-[hsl(0,0%,20%)] mb-6">
                Your team's success is crucial for long-term AI adoption. We provide comprehensive training and ongoing support 
                to ensure your staff can confidently use and benefit from AI tools.
              </p>
              <ul className="text-[hsl(0,0%,20%)] space-y-2">
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Customized training programs</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Hands-on workshops</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Performance optimization</li>
                <li className="flex items-center"><CheckCircle className="text-[hsl(164,35%,46%)] h-5 w-5 mr-3" />Ongoing technical support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link href="/contact">
            <Button className="bg-[hsl(164,35%,46%)] text-white px-8 py-4 text-lg hover:bg-[hsl(164,35%,36%)]">
              Discuss Your AI Strategy
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Approach;
