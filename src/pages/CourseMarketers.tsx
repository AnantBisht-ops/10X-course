import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const CourseMarketers = () => {
  const learningOutcomes = [
    "Automate content creation with AI writing tools",
    "Generate marketing campaigns using AI frameworks",
    "Analyze customer data and sentiment with AI analytics",
    "Create ad variations and A/B test automatically",
    "Build custom marketing workflows with n8n",
    "Design visuals with AI image generation tools",
    "Optimize SEO and content strategy with AI insights",
    "Automate social media scheduling and engagement",
  ];

  const tools = [
    "ChatGPT & Claude for copywriting",
    "Midjourney for visual content",
    "n8n for workflow automation",
    "ElevenLabs for voice content",
    "Gemini for data analysis",
    "Make.com for integration",
    "Perplexity for research",
    "Zapier for app connections",
  ];

  const curriculum = [
    {
      week: "Week 1",
      title: "AI Fundamentals for Marketers",
      topics: ["Understanding AI tools landscape", "Prompt engineering basics", "Content automation strategies"],
    },
    {
      week: "Week 2",
      title: "Content Creation Mastery",
      topics: ["AI copywriting workflows", "Visual content generation", "Brand voice consistency"],
    },
    {
      week: "Week 3",
      title: "Campaign Automation",
      topics: ["Multi-channel campaign workflows", "A/B testing automation", "Performance analytics"],
    },
    {
      week: "Week 4",
      title: "Advanced Marketing Workflows",
      topics: ["Custom automation with n8n", "Client delivery systems", "ROI measurement"],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">AI for Marketers</h1>
          <p className="text-2xl text-muted-foreground mb-8">
            Master AI workflows to automate content, ads, analytics, and client delivery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Join the Next Cohort
            </Link>
            <a
              href="#curriculum"
              className="px-8 py-4 border-2 border-primary font-medium hover:bg-primary hover:text-primary-foreground transition-all"
            >
              View Curriculum
            </a>
          </div>
        </div>
      </section>

      {/* Who This Course Is For */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Who This Course Is For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-border p-6">
              <h3 className="text-xl font-bold mb-3">Marketing Professionals</h3>
              <p className="text-muted-foreground">Content marketers, social media managers, and campaign specialists looking to scale their impact.</p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-xl font-bold mb-3">Agency Owners</h3>
              <p className="text-muted-foreground">Marketing agencies wanting to deliver more value and serve more clients efficiently.</p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-xl font-bold mb-3">Business Owners</h3>
              <p className="text-muted-foreground">Entrepreneurs handling their own marketing and seeking automation solutions.</p>
            </div>
            <div className="border border-border p-6">
              <h3 className="text-xl font-bold mb-3">Growth Teams</h3>
              <p className="text-muted-foreground">Growth hackers and performance marketers optimizing for rapid scaling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Will Learn */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12">What You Will Learn</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {learningOutcomes.map((outcome, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1" />
                <p className="text-lg">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Used */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12">Tools & Technologies</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="border border-border p-4 text-center font-medium hover-lift"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12">Course Curriculum</h2>
          <div className="space-y-6">
            {curriculum.map((week, index) => (
              <div key={index} className="border border-border bg-background p-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-bold px-3 py-1 bg-primary text-primary-foreground">
                    {week.week}
                  </span>
                  <h3 className="text-2xl font-bold">{week.title}</h3>
                </div>
                <ul className="space-y-2">
                  {week.topics.map((topic, i) => (
                    <li key={i} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cohort Details */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="border-2 border-primary p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">Next Cohort Starting Soon</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">
              <div>
                <h3 className="font-bold mb-2">Duration</h3>
                <p className="text-muted-foreground">4 weeks • Weekend sessions</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Format</h3>
                <p className="text-muted-foreground">Live online • Interactive workshops</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Certification</h3>
                <p className="text-muted-foreground">Industry-recognized completion certificate</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-block px-12 py-4 bg-primary text-primary-foreground text-lg font-medium hover:opacity-90 transition-opacity"
            >
              Apply for This Cohort
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CourseMarketers;
