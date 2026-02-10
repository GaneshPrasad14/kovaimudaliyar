import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    birthTime: '',
    job: '',
    company: '',
    salary: '',
    familyIncome: '',
    education: '',
    address: '',
    fatherName: '',
    motherName: '',
    contactNumber: '',
    whatsappNumber: '',
    gender: '',
    horoscope: '',
    otherDetails: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create WhatsApp message
      const message = `*New Contact Form Submission*%0A%0A` +
        `*Name:* ${formData.name}%0A` +
        `*Date of Birth:* ${formData.dateOfBirth}%0A` +
        `*Birth Time:* ${formData.birthTime || 'Not specified'}%0A` +
        `*Job:* ${formData.job || 'Not specified'}%0A` +
        `*Company:* ${formData.company || 'Not specified'}%0A` +
        `*Salary:* ${formData.salary || 'Not specified'}%0A` +
        `*Family Income:* ${formData.familyIncome || 'Not specified'}%0A` +
        `*Education:* ${formData.education || 'Not specified'}%0A` +
        `*Address:* ${formData.address || 'Not specified'}%0A` +
        `*Father Name:* ${formData.fatherName || 'Not specified'}%0A` +
        `*Mother Name:* ${formData.motherName || 'Not specified'}%0A` +
        `*Contact Number:* ${formData.contactNumber || 'Not specified'}%0A` +
        `*WhatsApp Number:* ${formData.whatsappNumber || 'Not specified'}%0A` +
        `*Gender:* ${formData.gender || 'Not specified'}%0A` +
        `*Horoscope:* ${formData.horoscope || 'Not specified'}%0A` +
        `*Other Details:* ${formData.otherDetails || 'Not specified'}`;

      // WhatsApp URL
      const whatsappUrl = `https://wa.me/919952374472?text=${message}`;

      // Open WhatsApp
      window.open(whatsappUrl, '_blank');

      toast.success("Form submitted! Opening WhatsApp to send your message.");

      // Reset form
      setFormData({
        name: '',
        dateOfBirth: '',
        birthTime: '',
        job: '',
        company: '',
        salary: '',
        familyIncome: '',
        education: '',
        address: '',
        fatherName: '',
        motherName: '',
        contactNumber: '',
        whatsappNumber: '',
        gender: '',
        horoscope: '',
        otherDetails: ''
      });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
              Get In
              <span className="gradient-gold-text"> Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're here to help you find your perfect match. Reach out to us
              anytime.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="border-border/50 shadow-elegant animate-slide-up">
              <CardContent className="p-8">
                <h2 className="text-2xl font-serif font-semibold mb-6 flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Full Name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="birthTime">Birth Time</Label>
                      <Input
                        id="birthTime"
                        type="time"
                        value={formData.birthTime}
                        onChange={(e) => handleInputChange('birthTime', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="job">Job</Label>
                      <Input
                        id="job"
                        value={formData.job}
                        onChange={(e) => handleInputChange('job', e.target.value)}
                        placeholder="Software Engineer"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        placeholder="ABC Corp"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salary">Salary</Label>
                      <Input
                        id="salary"
                        value={formData.salary}
                        onChange={(e) => handleInputChange('salary', e.target.value)}
                        placeholder="₹50,000/month"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="familyIncome">Family Income</Label>
                      <Input
                        id="familyIncome"
                        value={formData.familyIncome}
                        onChange={(e) => handleInputChange('familyIncome', e.target.value)}
                        placeholder="₹2,00,000/year"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="education">Education</Label>
                      <Input
                        id="education"
                        value={formData.education}
                        onChange={(e) => handleInputChange('education', e.target.value)}
                        placeholder="B.Tech, Anna University"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        placeholder="123 Main St, Coimbatore"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fatherName">Father Name</Label>
                      <Input
                        id="fatherName"
                        value={formData.fatherName}
                        onChange={(e) => handleInputChange('fatherName', e.target.value)}
                        placeholder="John Doe Sr."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="motherName">Mother Name</Label>
                      <Input
                        id="motherName"
                        value={formData.motherName}
                        onChange={(e) => handleInputChange('motherName', e.target.value)}
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactNumber">Contact Number (Phone)</Label>
                      <Input
                        id="contactNumber"
                        type="tel"
                        value={formData.contactNumber}
                        onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                      <Input
                        id="whatsappNumber"
                        type="tel"
                        value={formData.whatsappNumber}
                        onChange={(e) => handleInputChange('whatsappNumber', e.target.value)}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender *</Label>
                      <select
                        id="gender"
                        value={formData.gender}
                        onChange={(e) => handleInputChange('gender', e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        required
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="horoscope">Horoscope</Label>
                    <Textarea
                      id="horoscope"
                      value={formData.horoscope}
                      onChange={(e) => handleInputChange('horoscope', e.target.value)}
                      placeholder="Enter horoscope details..."
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="otherDetails">Other Details</Label>
                    <Textarea
                      id="otherDetails"
                      value={formData.otherDetails}
                      onChange={(e) => handleInputChange('otherDetails', e.target.value)}
                      placeholder="Any additional information you'd like to share..."
                      rows={4}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-elegant transition-smooth"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Sending...
                      </div>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-6 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <Card className="border-border/50 shadow-soft hover:shadow-elegant transition-smooth">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <p className="text-muted-foreground">+91 99523 74472</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-soft hover:shadow-elegant transition-smooth">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-muted-foreground">
                      info@kovaimudaliyarmatrimony.com
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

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

export default Contact;
