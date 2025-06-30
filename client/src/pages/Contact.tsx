import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
  consent: z.boolean().refine(val => val === true, "You must agree to be contacted")
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const Contact = () => {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      phone: "",
      service: "",
      message: "",
      consent: false
    }
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl text-[hsl(207,90%,14%)] mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-[hsl(0,0%,20%)] max-w-3xl mx-auto">
            Ready to start your AI journey? We'd love to hear about your business and discuss how we can help you become AI-ready. 
            Get in touch for a free consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-[hsl(213,27%,96%)] p-8 rounded-xl">
            <h2 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-6">Send Us a Message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-medium text-[hsl(0,0%,20%)]">First Name *</FormLabel>
                        <FormControl>
                          <Input {...field} className="border-gray-300 focus:ring-[hsl(164,35%,46%)] focus:border-[hsl(164,35%,46%)]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-medium text-[hsl(0,0%,20%)]">Last Name *</FormLabel>
                        <FormControl>
                          <Input {...field} className="border-gray-300 focus:ring-[hsl(164,35%,46%)] focus:border-[hsl(164,35%,46%)]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium text-[hsl(0,0%,20%)]">Email Address *</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} className="border-gray-300 focus:ring-[hsl(164,35%,46%)] focus:border-[hsl(164,35%,46%)]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium text-[hsl(0,0%,20%)]">Company Name</FormLabel>
                      <FormControl>
                        <Input {...field} className="border-gray-300 focus:ring-[hsl(164,35%,46%)] focus:border-[hsl(164,35%,46%)]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium text-[hsl(0,0%,20%)]">Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" {...field} className="border-gray-300 focus:ring-[hsl(164,35%,46%)] focus:border-[hsl(164,35%,46%)]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium text-[hsl(0,0%,20%)]">How can we help you? *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="border-gray-300 focus:ring-[hsl(164,35%,46%)] focus:border-[hsl(164,35%,46%)]">
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="assessment">AI Readiness Assessment</SelectItem>
                          <SelectItem value="strategy">AI Strategy Development</SelectItem>
                          <SelectItem value="implementation">AI Implementation</SelectItem>
                          <SelectItem value="training">Team Training</SelectItem>
                          <SelectItem value="consultation">General Consultation</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium text-[hsl(0,0%,20%)]">Tell us about your business and AI goals</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          rows={4} 
                          placeholder="Please describe your business, current challenges, and what you hope to achieve with AI..."
                          className="border-gray-300 focus:ring-[hsl(164,35%,46%)] focus:border-[hsl(164,35%,46%)]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-gray-300 text-[hsl(164,35%,46%)] focus:ring-[hsl(164,35%,46%)]"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm text-[hsl(0,0%,20%)]">
                          I agree to be contacted by 3 Peat Limited regarding my inquiry. View our{" "}
                          <Link href="/privacy">
                            <span className="text-[hsl(164,35%,46%)] hover:underline cursor-pointer">Privacy Policy</span>
                          </Link>
                          .
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-[hsl(164,35%,46%)] text-white py-4 text-lg hover:bg-[hsl(164,35%,36%)]"
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending Message..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-[hsl(164,35%,46%)] h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[hsl(207,90%,14%)]">Office Address</h3>
                    <p className="text-[hsl(0,0%,20%)]">
                      123 Business Park Drive<br />
                      London, UK SW1A 1AA
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="text-[hsl(164,35%,46%)] h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[hsl(207,90%,14%)]">Phone</h3>
                    <p className="text-[hsl(0,0%,20%)]">+44 20 1234 5678</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="text-[hsl(164,35%,46%)] h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[hsl(207,90%,14%)]">Email</h3>
                    <p className="text-[hsl(0,0%,20%)]">hello@3peatlimited.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="text-[hsl(164,35%,46%)] h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-[hsl(207,90%,14%)]">Business Hours</h3>
                    <p className="text-[hsl(0,0%,20%)]">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Options */}
            <div className="bg-[hsl(213,27%,96%)] p-6 rounded-xl">
              <h3 className="font-semibold text-xl text-[hsl(207,90%,14%)] mb-4">Prefer to Talk First?</h3>
              <p className="text-[hsl(0,0%,20%)] mb-4">
                Schedule a free 30-minute consultation to discuss your AI needs without any commitment.
              </p>
              <Button className="w-full bg-[hsl(207,90%,14%)] text-white hover:bg-[hsl(207,90%,24%)]">
                Schedule Free Consultation
              </Button>
            </div>

            {/* Response Time */}
            <div className="bg-[hsl(210,20%,98%)] p-6 rounded-xl border-l-4 border-[hsl(164,35%,46%)]">
              <h3 className="font-semibold text-[hsl(207,90%,14%)] mb-2">Quick Response Guarantee</h3>
              <p className="text-[hsl(0,0%,20%)] text-sm">
                We typically respond to all inquiries within 24 hours during business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
