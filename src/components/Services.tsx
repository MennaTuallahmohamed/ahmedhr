import { CheckCircle, Users, FileText, Shield, TrendingUp, Clock, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const Services = () => {
  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "HR Operations Setup & Process Optimization",
      description: "Complete HR infrastructure setup and process streamlining for maximum efficiency and compliance.",
      features: ["HR department structuring", "Workflow optimization", "Performance management systems", "Employee lifecycle management"]
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Personnel Management & Legal Compliance",
      description: "Expert guidance on Egyptian labor laws and comprehensive personnel management solutions.",
      features: ["Labor law compliance", "Employment contracts", "Disciplinary procedures", "Legal documentation"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Social Insurance & Labor Office Coordination",
      description: "Seamless coordination with government authorities and social insurance offices across Egypt.",
      features: ["Social insurance registration", "Labor office coordination", "Government compliance", "Documentation management"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "HR Policies, Procedures & Documentation Reviews",
      description: "Comprehensive review and development of HR policies to ensure best practices and legal compliance.",
      features: ["Policy development", "Procedure documentation", "Compliance audits", "Best practice implementation"]
    }
  ];

  const stats = [
    { icon: <Clock className="w-6 h-6" />, value: "15+", label: "Years Experience" },
    { icon: <Users className="w-6 h-6" />, value: "3000+", label: "Employees Managed" },
    { icon: <Award className="w-6 h-6" />, value: "100%", label: "Compliance Rate" },
    { icon: <TrendingUp className="w-6 h-6" />, value: "50+", label: "Companies Served" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background" id="services">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/5">
              What I Offer
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Professional HR Consulting Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Each service is tailored to ensure your organization runs smoothly, remains compliant, 
              and builds a strong foundation for long-term HR excellence.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-none bg-gradient-to-br from-card to-accent/10 shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-3 text-primary-foreground">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group border-none bg-gradient-to-br from-card to-accent/5 shadow-medium hover:shadow-strong transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-primary-foreground shadow-medium group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {service.title}
                      </CardTitle>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground/90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="max-w-4xl mx-auto border-none bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10 shadow-strong">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Ready to Transform Your HR Operations?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Let's discuss how my expertise can help your organization achieve efficiency, 
                  compliance, and sustainable growth. Book a consultation today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    ✓ Free Initial Consultation
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    ✓ Customized Solutions
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    ✓ Ongoing Support
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
