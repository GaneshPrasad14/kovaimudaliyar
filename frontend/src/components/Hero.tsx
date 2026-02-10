import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Users } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 parallax"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "var(--gradient-overlay)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-16 pb-8">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
          {/* Floating Heart Icon */}
          <div className="inline-block animate-float">
            <Heart className="w-16 h-16 text-accent fill-accent" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Kovai Mudaliyar
            <br />
            <span className="gradient-gold-text">
              Matrimony
            </span>
          </h1>

          {/* FREE REGISTRATION Banner */}
          <div className="py-4">
            <h2 className="text-5xl md:text-7xl font-black text-accent animate-pulse">
              FREE REGISTRATION
            </h2>
          </div>

          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Where Tradition Meets Perfect Matchmaking
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/men">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elegant transition-smooth w-full sm:w-auto group"
              >
                <Users className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Find Groom
              </Button>
            </Link>
            <Link to="/women">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 shadow-elegant transition-smooth w-full sm:w-auto group"
              >
                <Heart className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Find Bride
              </Button>
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;
