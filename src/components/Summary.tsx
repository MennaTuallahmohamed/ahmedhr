import { Briefcase, Target, TrendingUp } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Summary = () => {
  return (
    <section className="py-20 bg-muted/50" id="about">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              About Ahmed Ramadan
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-2 border-none bg-gradient-to-br from-card to-accent/20 animate-slide-up">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium">
                  <Briefcase className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">15+ Years</h3>
                <p className="text-muted-foreground">Of HR Excellence</p>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-2 border-none bg-gradient-to-br from-card to-accent/20 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium">
                  <Target className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">3000+ Employees</h3>
                <p className="text-muted-foreground">Successfully Managed</p>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-2 border-none bg-gradient-to-br from-card to-accent/20 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-medium">
                  <TrendingUp className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Expert Compliance</h3>
                <p className="text-muted-foreground">Labor Law Specialist</p>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-medium border-none bg-gradient-to-br from-card to-accent/10 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <CardContent className="p-8">
              <p className="text-lg text-foreground/90 leading-relaxed">
                With over <span className="font-semibold text-primary">15 years of hands-on experience</span> leading HR Operations and Personnel functions for more than <span className="font-semibold text-primary">3,000 employees across Egypt</span>, I'm thrilled to announce that I am now providing professional HR consulting services to help organizations achieve efficiency, compliance, and sustainable growth. My extensive experience with Social Insurance Offices and government authorities across Egypt, backed by a powerful nationwide network, allows me to navigate official processes efficiently and ensure every HR operation aligns perfectly with Egyptian labor laws and best practices.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Summary;
