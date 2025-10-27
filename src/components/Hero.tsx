import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import ahmed from "@/assets/ahmed.jpg";
const Hero = () => {
  const scrollToAppointment = () => {
    document.getElementById('book-appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Professional background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary/90 to-secondary/85" />
      </div>

      {/* Animated geometric shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-light/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image with Animation */}
            <div className="relative flex justify-center md:justify-end order-1 md:order-1">
              <div className="relative group">
                {/* Glowing rings animation */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-light to-secondary opacity-20 blur-2xl animate-pulse group-hover:opacity-30 transition-opacity duration-500" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-secondary to-primary-light opacity-20 blur-2xl animate-pulse group-hover:opacity-30 transition-opacity duration-500" style={{ animationDelay: '1s' }} />
                
                {/* Rotating border effect */}
                <div className="absolute inset-0 rounded-full opacity-50" style={{ 
                  padding: '4px',
                  background: 'linear-gradient(to right, var(--primary-light), var(--secondary), var(--primary-light))',
                  animation: 'spin 8s linear infinite'
                }}>
                  <div className="w-full h-full rounded-full bg-primary-dark/80" />
                </div>
                
                {/* Image container */}
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary-foreground/20 shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-2" style={{
                  animation: 'fadeIn 1s ease-out'
                }}>
                  <img 
                    src={ahmed}
                    alt="Ahmed Ramadan - HR Professional" 
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Floating particles */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-light rounded-full opacity-60" style={{
                  animation: 'float 3s ease-in-out infinite'
                }} />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full opacity-60" style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '0.5s'
                }} />
                <div className="absolute top-1/4 -left-8 w-4 h-4 bg-primary-foreground/40 rounded-full" style={{
                  animation: 'float 3s ease-in-out infinite',
                  animationDelay: '1s'
                }} />
              </div>
            </div>

            {/* Text Content */}
            <div className="text-center md:text-left order-2 md:order-2" style={{
              animation: 'fadeIn 1s ease-out'
            }}>
              <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight" style={{
                animation: 'slideUp 0.8s ease-out forwards',
                opacity: 0
              }}>
                Professional HR Consulting
              </h1>
              <p className="text-2xl md:text-3xl text-primary-foreground/90 mb-4 font-light" style={{
                animation: 'slideUp 0.8s ease-out forwards',
                animationDelay: '0.2s',
                opacity: 0
              }}>
                Now Offering HR Consulting Services Across Egypt
              </p>
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8" style={{
                animation: 'slideUp 0.8s ease-out forwards',
                animationDelay: '0.4s',
                opacity: 0
              }}>
                15+ Years Experience • 3000+ Employees Managed • Expert Compliance
              </p>

              {/* Contact Info */}
              <div className="flex flex-col gap-4 mb-10" style={{
                animation: 'slideUp 0.8s ease-out forwards',
                animationDelay: '0.6s',
                opacity: 0
              }}>
                <div className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors group">
                  <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center group-hover:bg-primary-foreground/20 transition-all">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span>Sidi Gaber, Alexandria, Egypt</span>
                </div>
                <div className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors group">
                  <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center group-hover:bg-primary-foreground/20 transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span>+20 122 533 9909</span>
                </div>
                <div className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors group">
                  <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center group-hover:bg-primary-foreground/20 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>Ahmed.ramadan@mail.com</span>
                </div>
              </div>

              {/* CTA Button */}
              <div style={{
                animation: 'slideUp 0.8s ease-out forwards',
                animationDelay: '0.8s',
                opacity: 0
              }}>
                <Button 
                  size="lg" 
                  onClick={scrollToAppointment}
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6 shadow-strong transition-all duration-300 hover:scale-105 hover:shadow-2xl relative overflow-hidden group"
                >
                  <span className="relative z-10">Book Consultation</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary-foreground/50 rounded-full animate-pulse" />
        </div>
      </div>

      <style >{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;