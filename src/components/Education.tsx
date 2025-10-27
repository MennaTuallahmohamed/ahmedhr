import { GraduationCap, Award } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const educationData = [
  {
    degree: "Professional Diploma in Human Resources",
    institution: "Arab Academy for Science, Technology, And Maritime Transport",
    year: "2016",
    icon: Award,
    highlight: true
  },
  {
    degree: "Bachelor of Commerce: Accounting",
    institution: "Alexandria University",
    year: "2009",
    icon: GraduationCap,
    highlight: false
  }
];

const Education = () => {
  return (
    <section className="py-20 bg-background" id="education">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Education & Qualifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {educationData.map((edu, index) => (
              <Card 
                key={index} 
                className={`shadow-medium hover:shadow-strong transition-all duration-300 border-none hover:-translate-y-2 animate-slide-up ${
                  edu.highlight 
                    ? 'bg-gradient-to-br from-primary/10 via-card to-secondary/10 ring-2 ring-primary/20' 
                    : 'bg-gradient-to-br from-card to-accent/10'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-medium flex-shrink-0 ${
                      edu.highlight 
                        ? 'bg-gradient-to-br from-primary to-secondary' 
                        : 'bg-gradient-to-br from-primary-light to-secondary'
                    }`}>
                      <edu.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-3">
                        {edu.year}
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-foreground leading-tight">
                        {edu.degree}
                      </h3>
                      <p className="text-muted-foreground">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
