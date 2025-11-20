import { Link } from "react-router-dom";
import { CheckCircle2, TrendingUp, BarChart3, FileSpreadsheet } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const CourseFinance = () => {
  const learningOutcomes = [
    "Automate financial reporting and dashboards",
    "Build forecasting models with AI assistance",
    "Streamline AP/AR reconciliation processes",
    "Clean and analyze large financial datasets",
    "Create automated P&L and balance sheet workflows",
    "Generate executive financial summaries with AI",
    "Implement variance analysis automation",
    "Build custom financial workflows with n8n",
  ];

  const tools = [
    "ChatGPT & Gemini for analysis",
    "Python for data processing",
    "Google Sheets automation",
    "n8n for workflow automation",
    "Excel AI integrations",
    "Power BI for dashboards",
    "Zapier for connections",
    "Claude for report generation",
  ];

  const curriculum = [
    {
      week: "Week 1",
      title: "AI Fundamentals for Finance",
      topics: ["Finance automation landscape", "Data cleaning with AI", "Prompt engineering for financial tasks"],
    },
    {
      week: "Week 2",
      title: "Reporting Automation",
      topics: ["Automated report generation", "Dashboard creation", "KPI tracking workflows"],
    },
    {
      week: "Week 3",
      title: "Forecasting & Analysis",
      topics: ["Predictive financial models", "Variance analysis automation", "Budget vs actual workflows"],
    },
    {
      week: "Week 4",
      title: "Advanced Finance Workflows",
      topics: ["Custom reconciliation systems", "Multi-entity consolidation", "Executive reporting automation"],
    },
  ];

  const successStories = [
    {
      icon: TrendingUp,
      metric: "20+ hours saved",
      description: "Weekly time saved on manual reporting",
    },
    {
      icon: BarChart3,
      metric: "90% accuracy",
      description: "In automated reconciliation processes",
    },
    {
      icon: FileSpreadsheet,
      metric: "3x faster",
      description: "Month-end close processes",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">AI for Finance Professionals</h1>
          <p className="text-2xl text-muted-foreground mb-8">
            Automate reporting, forecasting, reconciliations, data cleaning, and dashboards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Apply Now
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

      {/* Success Metrics */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Real Results from Finance Professionals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="text-center border border-border p-8 hover-lift">
                <story.icon className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-2">{story.metric}</h3>
                <p className="text-muted-foreground">{story.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Will Learn */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12">What You Will Learn</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {learningOutcomes.map((outcome, index) => (
              <div key={index} className="flex items-start gap-3 bg-background border border-border p-4">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1" />
                <p className="text-lg">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finance Automation Workflows */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12">Finance Automation Workflows</h2>
          <div className="space-y-6">
            <div className="border border-border p-8">
              <h3 className="text-2xl font-bold mb-4">Accounts Payable & Receivable</h3>
              <p className="text-muted-foreground">Automate invoice processing, payment tracking, and reconciliation with AI-powered workflows.</p>
            </div>
            <div className="border border-border p-8">
              <h3 className="text-2xl font-bold mb-4">Financial Forecasting</h3>
              <p className="text-muted-foreground">Build predictive models for revenue, expenses, and cash flow using historical data and AI insights.</p>
            </div>
            <div className="border border-border p-8">
              <h3 className="text-2xl font-bold mb-4">P&L Automation</h3>
              <p className="text-muted-foreground">Generate automated profit & loss statements with variance analysis and executive summaries.</p>
            </div>
            <div className="border border-border p-8">
              <h3 className="text-2xl font-bold mb-4">Dashboard Creation</h3>
              <p className="text-muted-foreground">Design real-time financial dashboards that update automatically with the latest data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Used */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12">Tools & Technologies</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="border border-border bg-background p-4 text-center font-medium hover-lift"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12">Course Curriculum</h2>
          <div className="space-y-6">
            {curriculum.map((week, index) => (
              <div key={index} className="border border-border bg-secondary p-8">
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

      {/* CTA Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-4xl">
          <div className="border-2 border-primary p-12 text-center bg-background">
            <h2 className="text-4xl font-bold mb-6">Transform Your Finance Career with AI</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join finance professionals who have automated their workflows and scaled their impact.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">
              <div>
                <h3 className="font-bold mb-2">Duration</h3>
                <p className="text-muted-foreground">4 weeks • Weekend live sessions</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Format</h3>
                <p className="text-muted-foreground">Live online • Hands-on projects</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Certification</h3>
                <p className="text-muted-foreground">Professional completion certificate</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-block px-12 py-4 bg-primary text-primary-foreground text-lg font-medium hover:opacity-90 transition-opacity"
            >
              Apply for Finance AI Course
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CourseFinance;
