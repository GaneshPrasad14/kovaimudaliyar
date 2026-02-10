import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, GraduationCap, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "@/config";

interface ProfileCardProps {
  id?: string;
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

const ProfileCard = ({
  id,
  _id,
  name,
  age,
  profession,
  location,
  address,
  education,
  image,
  company,
  salary,
  familyIncome,
  horoscope,
  otherDetails,
}: ProfileCardProps) => {
  const profileId = id || _id;
  return (
    <Card className="group overflow-hidden border-border/50 hover:border-accent transition-smooth hover:shadow-elegant">
      <div className="aspect-[3/4] relative overflow-hidden bg-muted">
        {image ? (
          <img
            src={image.startsWith('/uploads/') ? `${API_BASE_URL}${image}` : image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Heart className="w-20 h-20 text-muted-foreground/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-smooth" />
        <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground shadow-soft">
          New
        </Badge>
      </div>

      <CardContent className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">{age} years old</p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="w-4 h-4 text-primary" />
            <span>{profession}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{address || location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <GraduationCap className="w-4 h-4 text-primary" />
            <span>{education}</span>
          </div>
        </div>

        {profileId ? (
          <Link to={`/profile/${profileId}`} className="w-full">
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth"
              size="sm"
            >
              View Profile
            </Button>
          </Link>
        ) : (
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth"
            size="sm"
            disabled
          >
            View Profile
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
