import Navbar from "@/components/Navbar";
import { Heart, Users, Award, Shield, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import aboutBg from "@/assets/about-bg.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div
          className="absolute inset-0 parallax"
          style={{
            backgroundImage: `url(${aboutBg})`,
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: "var(--gradient-overlay)",
            }}
          />
        </div>

        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            Our
            <span className="gradient-gold-text"> Story</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Preserving traditions while creating perfect matches
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                About Kovai Mudaliyar Community
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The Kovai Mudaliyar community is a distinguished and respected
                community in Tamil Nadu, known for their rich cultural heritage,
                strong family values, and contributions to society. With roots
                deeply embedded in tradition, our community has always valued
                education, integrity, and social responsibility.
              </p>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground animate-slide-up">
              <p>
                For over 15 years, Kovai Mudaliyar Matrimony has been the
                trusted platform connecting hearts and families within our
                community. We understand that marriage is not just a union of
                two individuals, but a sacred bond that brings together families,
                traditions, and dreams.
              </p>
              <p>
                Our mission is to preserve and celebrate our cultural heritage
                while leveraging modern technology to make the matchmaking
                process more efficient, transparent, and successful. Every
                profile on our platform is carefully verified to ensure
                authenticity and maintain the trust that families place in us.
              </p>
              <p>
                We believe in the perfect balance of tradition and progress. Our
                dedicated team works tirelessly to understand family
                requirements, preferences, and values to suggest the most
                compatible matches. With over 2500 successful marriages and
                counting, we take pride in being part of countless love stories
                and family celebrations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground">
              Principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Tradition",
                description:
                  "Respecting and preserving our rich cultural heritage in every match we make",
              },
              {
                icon: Users,
                title: "Community",
                description:
                  "Strengthening bonds and relationships within our community",
              },
              {
                icon: Shield,
                title: "Trust",
                description:
                  "Building lasting trust through verified profiles and genuine service",
              },
              {
                icon: Award,
                title: "Excellence",
                description:
                  "Committed to providing the best matchmaking experience",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-lg border border-border hover:border-accent hover:shadow-elegant transition-smooth animate-zoom-in group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-6">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-serif font-bold gradient-gold-text mb-2">
            Kovai Mudaliyar Matrimony<span className="text-sm">.com</span>
          </h3>
          <p className="text-background/60">
            &copy; {new Date().getFullYear()} Kovai Mudaliyar Matrimony. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;
