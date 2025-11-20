import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    queryType: "course",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", queryType: "course", message: "" });
  };

  const faqs = [
    {
      question: "What is the course duration?",
      answer: "Most courses run for 4 weeks with weekend live sessions (Saturdays and Sundays). Each session is 2-3 hours long, designed to fit into your working professional schedule.",
    },
    {
      question: "Do I need prior AI experience?",
      answer: "No prior AI experience is required. Our courses are designed for working professionals with domain expertise (marketing, finance, etc.) who want to learn AI workflows relevant to their field.",
    },
    {
      question: "What tools will I learn?",
      answer: "You'll learn industry-standard AI tools like ChatGPT, Claude, Gemini, Midjourney, n8n, Python basics, and various automation platforms. The specific tools vary by course.",
    },
    {
      question: "Is this live or recorded?",
      answer: "Our cohorts feature live interactive weekend sessions with instructors. Sessions are recorded and made available to enrolled students for review.",
    },
    {
      question: "Will I receive a certificate?",
      answer: "Yes, upon successful completion of the course and project work, you'll receive an industry-recognized completion certificate from 10x.in.",
    },
    {
      question: "What if I miss a session?",
      answer: "All live sessions are recorded and shared with participants. You can watch the recording and still complete assignments. However, we encourage live attendance for maximum interaction.",
    },
    {
      question: "Can I get a refund?",
      answer: "We offer a 7-day money-back guarantee from the first session. If you're not satisfied, we'll provide a full refund within the first week.",
    },
    {
      question: "Do you offer corporate training?",
      answer: "Yes, we provide customized corporate training programs for teams. Contact us for enterprise packages and bulk enrollment options.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
            <p className="text-xl text-muted-foreground">
              Have questions? We're here to help you on your AI learning journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="border border-border p-8 bg-card">
              <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label htmlFor="queryType" className="block text-sm font-medium mb-2">
                    Query Type
                  </label>
                  <select
                    id="queryType"
                    value={formData.queryType}
                    onChange={(e) => setFormData({ ...formData, queryType: e.target.value })}
                    className="w-full px-4 py-3 border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="course">Course Inquiry</option>
                    <option value="corporate">Corporate Training</option>
                    <option value="technical">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="border border-border p-8 bg-card">
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">Email</h3>
                      <p className="text-muted-foreground">hello@10x.in</p>
                      <p className="text-muted-foreground">support@10x.in</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">Phone</h3>
                      <p className="text-muted-foreground">+91 98765 43210</p>
                      <p className="text-sm text-muted-foreground">Mon-Fri, 10 AM - 6 PM IST</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">Location</h3>
                      <p className="text-muted-foreground">
                        Mumbai, India
                        <br />
                        Serving professionals globally
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-border p-8 bg-secondary">
                <h3 className="text-2xl font-bold mb-4">Office Hours</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p><span className="font-medium text-foreground">Monday - Friday:</span> 10:00 AM - 6:00 PM IST</p>
                  <p><span className="font-medium text-foreground">Saturday:</span> 10:00 AM - 2:00 PM IST</p>
                  <p><span className="font-medium text-foreground">Sunday:</span> Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border border-border bg-card px-6"
                  >
                    <AccordionTrigger className="text-left font-bold hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
