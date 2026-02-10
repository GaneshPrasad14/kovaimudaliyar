import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ArrowLeft, MapPin, Briefcase, GraduationCap, Calendar, Clock, IndianRupee, Heart, Phone, Mail } from "lucide-react";
import { API_BASE_URL } from "@/config";

interface Profile {
  _id: string;
  name: string;
  dateOfBirth: string;
  birthTime?: string;
  job?: string;
  company?: string;
  salary?: string;
  familyIncome?: string;
  gender: string;
  horoscopeImage?: string;
  image?: string;
  otherDetails?: string;
  age: number;
  profession?: string;
  location?: string;
  education?: string;
  address?: string;
  fatherName?: string;
  motherName?: string;
  contactNumber?: string;
  whatsappNumber?: string;
  type: string;
  createdAt?: string;
}

const ProfileDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/profiles/profile/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProfile(data);
        } else {
          setError("Profile not found");
        }
      } catch (error) {
        setError("Failed to load profile");
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProfile();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 mt-20">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 mt-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-destructive mb-4">Error</h1>
            <p className="text-muted-foreground mb-6">{error || "Profile not found"}</p>
            <Button onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8 mt-20">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Image & Basic Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="w-48 h-64 mx-auto mb-6 rounded-lg overflow-hidden bg-muted cursor-pointer" onClick={() => {
                    if (profile.image) {
                      const src = profile.image.startsWith('/uploads/') ? `${API_BASE_URL}${profile.image}` : profile.image;
                      setSelectedImage(src);
                      setImageModalOpen(true);
                    }
                  }}>
                    {profile.image ? (
                      <img
                        src={profile.image.startsWith('/uploads/') ? `${API_BASE_URL}${profile.image}` : profile.image}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Heart className="w-16 h-16 text-muted-foreground/20" />
                      </div>
                    )}
                  </div>

                  {profile.horoscopeImage && (
                    <div className="w-48 mx-auto mb-4 rounded-lg overflow-hidden bg-muted cursor-pointer" onClick={() => {
                      const src = profile.horoscopeImage.startsWith('/uploads/') ? `${API_BASE_URL}${profile.horoscopeImage}` : profile.horoscopeImage;
                      setSelectedImage(src);
                      setImageModalOpen(true);
                    }}>
                      <img
                        src={profile.horoscopeImage.startsWith('/uploads/') ? `${API_BASE_URL}${profile.horoscopeImage}` : profile.horoscopeImage}
                        alt="Horoscope"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}

                  <h1 className="text-2xl font-serif font-bold mb-2">{profile.name}</h1>
                  <Badge variant="secondary" className="mb-4">
                    {profile.age} years old • {profile.gender}
                  </Badge>

                  <div className="space-y-3 text-sm">
                    {profile.profession && (
                      <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <Briefcase className="w-4 h-4 text-primary" />
                        <span>{profile.profession}</span>
                      </div>
                    )}
                    {profile.address && (
                      <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{profile.address}</span>
                      </div>
                    )}
                    {profile.education && (
                      <div className="flex items-center justify-center gap-2 text-muted-foreground">
                        <GraduationCap className="w-4 h-4 text-primary" />
                        <span>{profile.education}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Date of Birth</p>
                      <p className="text-sm text-muted-foreground">{formatDate(profile.dateOfBirth)}</p>
                    </div>
                  </div>

                  {profile.birthTime && (
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium">Birth Time</p>
                        <p className="text-sm text-muted-foreground">{profile.birthTime}</p>
                      </div>
                    </div>
                  )}

                  {profile.education && (
                    <div className="flex items-center gap-3">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium">Education</p>
                        <p className="text-sm text-muted-foreground">{profile.education}</p>
                      </div>
                    </div>
                  )}

                  {profile.address && (
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium">Address</p>
                        <p className="text-sm text-muted-foreground">{profile.address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Professional Information */}
            {(profile.job || profile.company || profile.salary) && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Professional Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {profile.job && (
                      <div>
                        <p className="text-sm font-medium">Job</p>
                        <p className="text-sm text-muted-foreground">{profile.job}</p>
                      </div>
                    )}

                    {profile.company && (
                      <div>
                        <p className="text-sm font-medium">Company</p>
                        <p className="text-sm text-muted-foreground">{profile.company}</p>
                      </div>
                    )}

                    {profile.salary && (
                      <div className="flex items-center gap-3">
                        <IndianRupee className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Salary</p>
                          <p className="text-sm text-muted-foreground">{profile.salary}</p>
                        </div>
                      </div>
                    )}

                    {profile.familyIncome && (
                      <div className="flex items-center gap-3">
                        <IndianRupee className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Family Income</p>
                          <p className="text-sm text-muted-foreground">{profile.familyIncome}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Family & Contact Information */}
            {(profile.fatherName || profile.motherName || profile.contactNumber || profile.whatsappNumber) && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Family & Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {profile.fatherName && (
                      <div>
                        <p className="text-sm font-medium">Father Name</p>
                        <p className="text-sm text-muted-foreground">{profile.fatherName}</p>
                      </div>
                    )}

                    {profile.motherName && (
                      <div>
                        <p className="text-sm font-medium">Mother Name</p>
                        <p className="text-sm text-muted-foreground">{profile.motherName}</p>
                      </div>
                    )}

                    {profile.contactNumber && (
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Contact Number</p>
                          <p className="text-sm text-muted-foreground">{profile.contactNumber}</p>
                        </div>
                      </div>
                    )}

                    {profile.whatsappNumber && (
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-primary" />
                        <div>
                          <p className="text-sm font-medium">WhatsApp Number</p>
                          <p className="text-sm text-muted-foreground">{profile.whatsappNumber}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Additional Information */}
            {profile.otherDetails && (
              <Card>
                <CardHeader>
                  <CardTitle>Additional Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Other Details</p>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{profile.otherDetails}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contact Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    className="flex-1"
                    onClick={() => profile.contactNumber && window.open(`tel:${profile.contactNumber}`, '_self')}
                    disabled={!profile.contactNumber}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Contact Now
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => profile.whatsappNumber && window.open(`https://wa.me/${profile.whatsappNumber.replace(/\D/g, '')}`, '_blank')}
                    disabled={!profile.whatsappNumber}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <Dialog open={imageModalOpen} onOpenChange={setImageModalOpen}>
        <DialogContent className="max-w-4xl p-0">
          <DialogTitle className="sr-only">Image Preview</DialogTitle>
          <DialogDescription className="sr-only">Full size view of the selected image</DialogDescription>
          <img
            src={selectedImage}
            alt="Full view"
            className="w-full h-auto max-h-[80vh] object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProfileDetail;