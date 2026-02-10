import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import brideHero from "@/assets/bride-hero.jpg";
import { API_BASE_URL } from "@/config";

interface Profile {
  _id?: string;
  name: string;
  age: number;
  profession: string;
  location: string;
  address?: string;
  education: string;
  image?: string;
  company?: string;
  salary?: string;
  familyIncome?: string;
  horoscope?: string;
  otherDetails?: string;
}

const Women = () => {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [filteredProfiles, setFilteredProfiles] = useState<Profile[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [professionFilter, setProfessionFilter] = useState("");

  useEffect(() => {
    const fetchBrides = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/profiles/bride`);
        if (response.ok) {
          const data = await response.json();
          setProfiles(data);
        } else {
          // Fallback to sample data if API fails
          setProfiles([
            {
              name: "Priya Lakshmi",
              age: 24,
              profession: "Software Developer",
              location: "Coimbatore",
              education: "B.Tech, Anna University",
            },
            {
              name: "Divya Bharathi",
              age: 26,
              profession: "Teacher",
              location: "Chennai",
              education: "M.Ed, University of Madras",
            },
            {
              name: "Meera Balaji",
              age: 25,
              profession: "Doctor",
              location: "Coimbatore",
              education: "MBBS, JIPMER",
            },
            {
              name: "Sangeetha Ravi",
              age: 23,
              profession: "HR Manager",
              location: "Erode",
              education: "MBA HR, Amrita University",
            },
            {
              name: "Nithya Krishnan",
              age: 27,
              profession: "Architect",
              location: "Tirupur",
              education: "B.Arch, NIT Trichy",
            },
            {
              name: "Anjali Sundaram",
              age: 24,
              profession: "Dentist",
              location: "Coimbatore",
              education: "BDS, SRM Dental",
            },
          ]);
        }
      } catch (error) {
        console.error('Error fetching brides:', error);
        // Fallback to sample data
        setProfiles([
          {
            name: "Priya Lakshmi",
            age: 24,
            profession: "Software Developer",
            location: "Coimbatore",
            education: "B.Tech, Anna University",
          },
          {
            name: "Divya Bharathi",
            age: 26,
            profession: "Teacher",
            location: "Chennai",
            education: "M.Ed, University of Madras",
          },
          {
            name: "Meera Balaji",
            age: 25,
            profession: "Doctor",
            location: "Coimbatore",
            education: "MBBS, JIPMER",
          },
          {
            name: "Sangeetha Ravi",
            age: 23,
            profession: "HR Manager",
            location: "Erode",
            education: "MBA HR, Amrita University",
          },
          {
            name: "Nithya Krishnan",
            age: 27,
            profession: "Architect",
            location: "Tirupur",
            education: "B.Arch, NIT Trichy",
          },
          {
            name: "Anjali Sundaram",
            age: 24,
            profession: "Dentist",
            location: "Coimbatore",
            education: "BDS, SRM Dental",
          },
        ]);
      }
    };

    fetchBrides();
  }, []);

  // Filter profiles based on search and filters
  useEffect(() => {
    let filtered = profiles;

    if (searchTerm) {
      filtered = filtered.filter(profile =>
        profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.profession.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (ageRange) {
      const [min, max] = ageRange.split('-').map(Number);
      filtered = filtered.filter(profile => profile.age >= min && profile.age <= max);
    }

    if (locationFilter) {
      filtered = filtered.filter(profile => profile.location.toLowerCase() === locationFilter.toLowerCase());
    }

    if (professionFilter) {
      filtered = filtered.filter(profile => profile.profession.toLowerCase().includes(professionFilter.toLowerCase()));
    }

    setFilteredProfiles(filtered);
  }, [profiles, searchTerm, ageRange, locationFilter, professionFilter]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div
          className="absolute inset-0 parallax"
          style={{
            backgroundImage: `url(${brideHero})`,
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
            Find Your Perfect
            <span className="gradient-gold-text"> Bride</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Discover elegant and verified brides from our trusted community
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-muted/30 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name or profession..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={ageRange} onValueChange={setAgeRange}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Age Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="22-27">22-27 years</SelectItem>
                <SelectItem value="27-32">27-32 years</SelectItem>
                <SelectItem value="32-37">32-37 years</SelectItem>
              </SelectContent>
            </Select>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="coimbatore">Coimbatore</SelectItem>
                <SelectItem value="chennai">Chennai</SelectItem>
                <SelectItem value="erode">Erode</SelectItem>
                <SelectItem value="tirupur">Tirupur</SelectItem>
              </SelectContent>
            </Select>
            <Select value={professionFilter} onValueChange={setProfessionFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Profession" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="teacher">Teacher</SelectItem>
                <SelectItem value="doctor">Doctor</SelectItem>
                <SelectItem value="engineer">Engineer</SelectItem>
                <SelectItem value="hr">HR Manager</SelectItem>
              </SelectContent>
            </Select>
            <Button
              className="w-full md:w-auto gradient-gold hover:opacity-90 text-foreground"
              onClick={() => {
                setSearchTerm("");
                setAgeRange("");
                setLocationFilter("");
                setProfessionFilter("");
              }}
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </section>

      {/* Profiles Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-serif font-semibold">
              {filteredProfiles.length} Profiles Found
            </h2>
            <Select defaultValue="newest">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="age-low">Age: Low to High</SelectItem>
                <SelectItem value="age-high">Age: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProfiles.map((profile, index) => (
              <div
                key={profile._id || index}
                className="animate-zoom-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProfileCard {...profile} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-2">
            <Button variant="outline" disabled>
              Previous
            </Button>
            <Button variant="outline" className="gradient-gold text-foreground">
              1
            </Button>
            <Button variant="outline">2</Button>
            <Button variant="outline">3</Button>
            <Button variant="outline">Next</Button>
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

export default Women;
