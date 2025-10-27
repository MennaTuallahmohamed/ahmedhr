import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Summary from "@/components/Summary";
import About from "@/components/About";
import Services from "@/components/Services";
import Mission from "@/components/Mission";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import BookAppointment from "@/components/BookAppointment";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Summary />
      <About />
      <Services />
      <Mission />
      <Experience />
      <Skills />
      <Education />
      <BookAppointment />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary-dark to-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-90">
            © 2025 Ahmed Ramadan. All rights reserved. | Professional HR Consulting Services Across Egypt
          </p>
          <p className="text-xs opacity-70 mt-2">
            Contact: Ahmed.ramadan@mail.com | +20 122 533 9909
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
