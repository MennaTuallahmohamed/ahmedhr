import { Building2, Calendar, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const experiences = [
  {
    title: "Personnel Manager",
    company: "Nile Projects & Trading",
    location: "Alexandria",
    period: "June 2017 - Present",
    responsibilities: [
      "Ensure full compliance with Labor Law No. 14 of 2025 and Social Insurance Law No. 148 of 2019",
      "Manage employment contracts, renewals, and terminations according to legal requirements",
      "Handle labor inspections and maintain all statutory records required by authorities",
      "Liaise with Ministry of Manpower, Social Insurance Offices, and Governmental Labor Offices",
      "Supervise timekeeping, attendance, and leave management systems",
      "Register new employees and manage social insurance processes",
      "Implement disciplinary actions in line with company policy and Egyptian labor law"
    ]
  },
  {
    title: "Senior Human Resources Generalist",
    company: "Alexandria Trading and Engineering Bureau",
    location: "Alexandria",
    period: "January 2015 - May 2017",
    responsibilities: [
      "Managed payroll, overtime, incentives, social and medical insurance",
      "Led talent management including recruiting and performance management",
      "Conducted training needs analysis and implemented training plans",
      "Set KPIs for each position and created customized performance appraisal forms",
      "Linked performance evaluation with monthly incentives"
    ]
  },
  {
    title: "Senior Human Resources Specialist",
    company: "Borg Al Arab For Industry",
    location: "Alexandria",
    period: "September 2013 - December 2015",
    responsibilities: [
      "Spearheaded organizational development initiatives",
      "Managed full recruitment cycle from job posting to orientation",
      "Developed and implemented performance management systems",
      "Created training programs aligned with business objectives",
      "Established KPI framework across departments"
    ]
  },
  {
    title: "HR Coordinator",
    company: "DEMA For Packing and Packing Materials",
    location: "Alexandria",
    period: "December 2010 - September 2013",
    responsibilities: [
      "Coordinated HR operations and personnel administration",
      "Managed employee relations and conflict resolution",
      "Maintained employee records and HR documentation",
      "Supported recruitment and onboarding processes"
    ]
  }
];

const Experience = () => {
  return (
    <section className="py-20 bg-background" id="experience">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-primary-light rounded-full" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } animate-slide-up`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-full border-4 border-background shadow-medium z-10" />

                  {/* Content card */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="shadow-medium hover:shadow-strong transition-all duration-300 border-none bg-gradient-to-br from-card to-accent/10 hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0 shadow-medium">
                            <Building2 className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-xl mb-2 text-foreground">{exp.title}</CardTitle>
                            <p className="text-primary font-semibold">{exp.company}</p>
                            <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                              <Calendar className="w-4 h-4" />
                              <span>{exp.period}</span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {exp.responsibilities.slice(0, 4).map((resp, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-foreground/80">
                              <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                              <span className="text-sm">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
