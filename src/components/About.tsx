import { Award, Users, Globe, Target, CheckCircle } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

const About = () => {
  const achievements = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "15+ Years Experience",
      description: "Leading HR Operations and Personnel functions across Egypt"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "3000+ Employees Managed",
      description: "Successfully managed large-scale HR operations"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Nationwide Network",
      description: "Extensive connections with government authorities across Egypt"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "100% Compliance",
      description: "Perfect track record with Egyptian Labor Law and Social Insurance"
    }
  ];

  const expertise = [
    "HR Operations Setup & Process Optimization",
    "Personnel Management & Legal Compliance", 
    "Social Insurance & Labor Office Coordination",
    "HR Policies, Procedures & Documentation Reviews",
    "Performance Management Systems",
    "Employee Lifecycle Management",
    "Government Relations & Compliance",
    "Strategic HR Planning & Implementation"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-background" id="about">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/5">
              About Ahmed Ramadan
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Professional HR Consultant
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              With over 15 years of hands-on experience leading HR Operations and Personnel functions 
              for more than 3,000 employees across Egypt, I'm now providing professional HR consulting 
              services to help organizations achieve efficiency, compliance, and sustainable growth.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Left Column - Story */}
            <div className="space-y-8">
              <Card className="border-none bg-gradient-to-br from-card to-accent/10 shadow-medium">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">My Journey</h3>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Over the years, I have excelled in implementing global HR standards and procedures 
                      in the local market by tailoring custom fit models which were well aligned with 
                      highly diverse customer demands.
                    </p>
                    <p>
                      My extensive experience with Social Insurance Offices and government authorities 
                      across Egypt, backed by a powerful nationwide network, allows me to navigate 
                      official processes efficiently and ensure every HR operation aligns perfectly 
                      with Egyptian labor laws and best practices.
                    </p>
                    <p>
                      I aim to serve diverse clients by offering a proprietary business approach which 
                      would ensure the establishment and continuation of fully fledged HR departments, 
                      eventually functioning as key business partners contributing to business growth.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Expertise Areas */}
              <Card className="border-none bg-gradient-to-br from-card to-accent/10 shadow-medium">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Areas of Expertise</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {expertise.map((area, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground/90">{area}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Achievements */}
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <Card key={index} className="group border-none bg-gradient-to-br from-card to-accent/10 shadow-medium hover:shadow-strong transition-all duration-500 hover:-translate-y-2">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-primary-foreground shadow-medium group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                        {achievement.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {achievement.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Mission Statement */}
          <Card className="border-none bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10 shadow-strong">
            <CardContent className="p-12 text-center">
              <div className="max-w-4xl mx-auto">
                <h3 className="text-3xl font-bold text-foreground mb-6">My Mission</h3>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  To help businesses build efficient, compliant, and people-focused HR systems that 
                  empower both employees and organizations to grow with confidence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    ✓ Efficiency First
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    ✓ Compliance Excellence
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm">
                    ✓ People-Focused
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
