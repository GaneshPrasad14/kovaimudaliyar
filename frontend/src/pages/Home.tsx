import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Shield,
  Users,
  Heart,
  Award,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the perfect blend of tradition and modern matchmaking
              excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Verified Profiles",
                description:
                  "Every profile is carefully verified for authenticity and accuracy",
              },
              {
                icon: Users,
                title: "Community Trust",
                description:
                  "Serving the Kovai Mudaliyar community with dedication for 15+ years",
              },
              {
                icon: Heart,
                title: "Success Stories",
                description:
                  "Over 2500+ happy marriages and counting",
              },
              {
                icon: Award,
                title: "Premium Service",
                description:
                  "Personalized matchmaking with traditional values",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg border border-border hover:border-accent hover:shadow-elegant transition-smooth animate-slide-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-bold">
              Ready to Find Your
              <span className="gradient-gold-text">
                {" "}
                Perfect Match
              </span>
              ?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of happy families who found their life partners
              through our trusted platform
            </p>
            <div className="flex justify-center pt-4">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-elegant transition-smooth"
                >
                  Register for Free
                </Button>
              </Link>
            </div>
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

export default Home;
