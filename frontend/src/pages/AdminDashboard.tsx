import { useState, useEffect, useCallback, memo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LogOut, UserPlus, Edit, Trash2, Users } from "lucide-react";
import { API_BASE_URL } from "@/config";

interface Profile {
  _id?: string;
  id?: string;
  name: string;
  dateOfBirth: string;
  birthTime: string;
  job: string;
  company: string;
  salary: string;
  familyIncome: string;
  gender: string;
  horoscopeImage?: string | File;
  image: string | File;
  otherDetails: string;
  age?: number;
  profession?: string;
  location?: string;
  education?: string;
  address?: string;
  fatherName?: string;
  motherName?: string;
  contactNumber?: string;
  whatsappNumber?: string;
  type?: string;
}

// Form data interface
interface FormData {
  name: string;
  dateOfBirth: string;
  birthTime: string;
  job: string;
  company: string;
  salary: string;
  familyIncome: string;
  education: string;
  address: string;
  fatherName: string;
  motherName: string;
  contactNumber: string;
  whatsappNumber: string;
  gender: string;
  horoscopeImage: File | null;
  otherDetails: string;
  image: File | null;
}

const createFormRef = () => ({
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
  horoscopeImage: null as File | null,
  otherDetails: '',
  image: null as File | null
});

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Form state using useState for proper re-rendering
  const [brideForm, setBrideForm] = useState(createFormRef());
  const [groomForm, setGroomForm] = useState(createFormRef());

  const [message, setMessage] = useState("");
  const [allProfiles, setAllProfiles] = useState<Profile[]>([]);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateFormField = useCallback((formType: 'bride' | 'groom', field: keyof FormData, value: string | File | null) => {
    const setForm = formType === 'bride' ? setBrideForm : setGroomForm;
    setForm(prev => ({ ...prev, [field]: value }));
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    if (!token || !isLoggedIn) {
      navigate("/admin/login");
    }
  }, [navigate]);

  // Fetch profiles when manage tab is active
  useEffect(() => {
    fetchAllProfiles();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin/login");
  };

  // Fetch all profiles for management
  const fetchAllProfiles = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_BASE_URL}/api/profiles/bride`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const brideProfiles = response.ok ? await response.json() : [];

      const groomResponse = await fetch(`${API_BASE_URL}/api/profiles/groom`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const groomProfiles = groomResponse.ok ? await groomResponse.json() : [];

      setAllProfiles([...brideProfiles, ...groomProfiles]);
    } catch (error) {
      console.error('Error fetching profiles:', error);
      setMessage("Failed to load profiles");
    } finally {
      setLoading(false);
    }
  };

  // Delete profile
  const handleDeleteProfile = async (profileId: string) => {
    if (!confirm('Are you sure you want to delete this profile?')) return;

    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_BASE_URL}/api/profiles/${profileId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setMessage("Profile deleted successfully!");
        fetchAllProfiles(); // Refresh the list
      } else {
        setMessage("Failed to delete profile");
      }
    } catch (error) {
      setMessage("Network error. Please try again.");
    }
  };

  // Open edit dialog
  const handleEditProfile = (profile: Profile) => {
    setEditingProfile(profile);
    setIsEditDialogOpen(true);
  };

  // Update profile
  const handleUpdateProfile = async () => {
    if (!editingProfile) return;

    const token = localStorage.getItem('adminToken');
    const formData = new FormData();

    // Add all profile fields
    Object.entries(editingProfile).forEach(([key, value]) => {
      if (key !== '_id' && key !== '__v' && key !== 'createdAt' && key !== 'updatedAt') {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, String(value));
        }
      }
    });

    try {
      const response = await fetch(`${API_BASE_URL}/api/profiles/${editingProfile._id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        setMessage("Profile updated successfully!");
        setIsEditDialogOpen(false);
        setEditingProfile(null);
        fetchAllProfiles(); // Refresh the list
      } else {
        setMessage("Failed to update profile");
      }
    } catch (error) {
      setMessage("Network error. Please try again.");
    }
  };

  const handleImageUpload = (file: File, formType: 'bride' | 'groom') => {
    updateFormField(formType, 'image', file);
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = async (type: 'bride' | 'groom') => {
    const form = type === 'bride' ? brideForm : groomForm;

    if (!form.name || !form.dateOfBirth || !form.gender) {
      setMessage("Please fill in all required fields");
      return;
    }

    const token = localStorage.getItem('adminToken');
    if (!token) {
      setMessage("Authentication required");
      return;
    }

    // Create FormData for multipart upload
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('dateOfBirth', form.dateOfBirth);
    formData.append('birthTime', form.birthTime || '');
    formData.append('job', form.job || '');
    formData.append('company', form.company || '');
    formData.append('salary', form.salary || '');
    formData.append('familyIncome', form.familyIncome || '');
    formData.append('gender', form.gender);
    formData.append('otherDetails', form.otherDetails || '');

    // Handle horoscope image upload
    if (form.horoscopeImage) {
      formData.append('horoscopeImage', form.horoscopeImage);
    }
    formData.append('type', type);
    formData.append('profession', form.job || 'Not specified');
    formData.append('location', 'Coimbatore');
    formData.append('education', form.education || 'Not specified');
    formData.append('address', form.address || '');
    formData.append('fatherName', form.fatherName || '');
    formData.append('motherName', form.motherName || '');
    formData.append('contactNumber', form.contactNumber || '');
    formData.append('whatsappNumber', form.whatsappNumber || '');

    // Handle image upload - if it's a File object, append it
    if (form.image) {
      formData.append('image', form.image);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/profiles`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData, // Send FormData instead of JSON
      });

      if (response.ok) {
        setMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} profile added successfully!`);
        // Reset form
        const setForm = type === 'bride' ? setBrideForm : setGroomForm;
        setForm(createFormRef());
      } else {
        const error = await response.json();
        setMessage(error.message || "Failed to add profile");
      }
    } catch (error) {
      setMessage("Network error. Please try again.");
    }
  };

  const FormFields = memo(({ form, type }: { form: FormData, type: 'bride' | 'groom' }) => {
    // Local state for inputs to prevent re-renders during typing
    const [localForm, setLocalForm] = useState(form);

    // Update local state when prop changes
    useEffect(() => {
      setLocalForm(form);
    }, [form]);

    const updateField = useCallback((field: keyof FormData, value: string | File | null) => {
      setLocalForm(prev => ({ ...prev, [field]: value }));
    }, []);

    const handleBlur = useCallback((field: keyof FormData) => {
      updateFormField(type, field, localForm[field]);
    }, [type, localForm, updateFormField]);

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`${type}-name`}>Name *</Label>
          <Input
            id={`${type}-name`}
            value={localForm.name || ''}
            onChange={(e) => updateField('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-dob`}>Date of Birth *</Label>
          <Input
            id={`${type}-dob`}
            type="date"
            value={localForm.dateOfBirth || ''}
            onChange={(e) => updateField('dateOfBirth', e.target.value)}
            onBlur={() => handleBlur('dateOfBirth')}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-birthtime`}>Birth Time</Label>
          <Input
            id={`${type}-birthtime`}
            type="time"
            value={localForm.birthTime || ''}
            onChange={(e) => updateField('birthTime', e.target.value)}
            onBlur={() => handleBlur('birthTime')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-job`}>Job</Label>
          <Input
            id={`${type}-job`}
            value={localForm.job || ''}
            onChange={(e) => updateField('job', e.target.value)}
            onBlur={() => handleBlur('job')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-company`}>Company</Label>
          <Input
            id={`${type}-company`}
            value={localForm.company || ''}
            onChange={(e) => updateField('company', e.target.value)}
            onBlur={() => handleBlur('company')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-salary`}>Salary</Label>
          <Input
            id={`${type}-salary`}
            value={localForm.salary || ''}
            onChange={(e) => updateField('salary', e.target.value)}
            onBlur={() => handleBlur('salary')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-family-income`}>Family Income</Label>
          <Input
            id={`${type}-family-income`}
            value={localForm.familyIncome || ''}
            onChange={(e) => updateField('familyIncome', e.target.value)}
            onBlur={() => handleBlur('familyIncome')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-education`}>Education</Label>
          <Input
            id={`${type}-education`}
            value={localForm.education || ''}
            onChange={(e) => updateField('education', e.target.value)}
            onBlur={() => handleBlur('education')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-address`}>Address</Label>
          <Input
            id={`${type}-address`}
            value={localForm.address || ''}
            onChange={(e) => updateField('address', e.target.value)}
            onBlur={() => handleBlur('address')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-father-name`}>Father Name</Label>
          <Input
            id={`${type}-father-name`}
            value={localForm.fatherName || ''}
            onChange={(e) => updateField('fatherName', e.target.value)}
            onBlur={() => handleBlur('fatherName')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-mother-name`}>Mother Name</Label>
          <Input
            id={`${type}-mother-name`}
            value={localForm.motherName || ''}
            onChange={(e) => updateField('motherName', e.target.value)}
            onBlur={() => handleBlur('motherName')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-contact-number`}>Contact Number (Phone)</Label>
          <Input
            id={`${type}-contact-number`}
            type="tel"
            value={localForm.contactNumber || ''}
            onChange={(e) => updateField('contactNumber', e.target.value)}
            onBlur={() => handleBlur('contactNumber')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-whatsapp-number`}>WhatsApp Number</Label>
          <Input
            id={`${type}-whatsapp-number`}
            type="tel"
            value={localForm.whatsappNumber || ''}
            onChange={(e) => updateField('whatsappNumber', e.target.value)}
            onBlur={() => handleBlur('whatsappNumber')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-gender`}>Gender *</Label>
          <select
            id={`${type}-gender`}
            value={localForm.gender || ''}
            onChange={(e) => {
              updateField('gender', e.target.value);
              updateFormField(type, 'gender', e.target.value); // Update parent state immediately
            }}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${type}-image`}>Image</Label>
          <Input
            id={`${type}-image`}
            type="file"
            accept="image/*"
            className="cursor-pointer"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleImageUpload(file, type);
              }
            }}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor={`${type}-horoscope-image`}>Horoscope Image</Label>
          <Input
            id={`${type}-horoscope-image`}
            type="file"
            accept="image/*"
            className="cursor-pointer"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                updateFormField(type, 'horoscopeImage', file);
              }
            }}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor={`${type}-other-details`}>Other Details</Label>
          <Textarea
            id={`${type}-other-details`}
            value={localForm.otherDetails || ''}
            onChange={(e) => updateField('otherDetails', e.target.value)}
            onBlur={() => handleBlur('otherDetails')}
            placeholder="Enter any additional details..."
          />
        </div>
      </div>
    );
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif font-bold">Admin Dashboard</h1>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {message && (
          <Alert className="mb-6">
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="bride" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="bride">Add Bride</TabsTrigger>
            <TabsTrigger value="groom">Add Groom</TabsTrigger>
            <TabsTrigger value="manage">Manage Profiles</TabsTrigger>
          </TabsList>

          <TabsContent value="bride">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  Add Bride Profile
                </CardTitle>
                <CardDescription>
                  Fill in the details to add a new bride profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormFields form={brideForm} type="bride" />
                <Button onClick={() => handleSubmit('bride')} className="w-full mt-6">
                  Add Bride Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="groom">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  Add Groom Profile
                </CardTitle>
                <CardDescription>
                  Fill in the details to add a new groom profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormFields form={groomForm} type="groom" />
                <Button onClick={() => handleSubmit('groom')} className="w-full mt-6">
                  Add Groom Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="manage">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Manage Profiles
                </CardTitle>
                <CardDescription>
                  View, edit, and delete existing profiles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm text-muted-foreground">
                    Total Profiles: {allProfiles.length}
                  </p>
                  <Button onClick={fetchAllProfiles} variant="outline" size="sm">
                    Refresh
                  </Button>
                </div>

                {loading ? (
                  <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Age</TableHead>
                          <TableHead>Gender</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {allProfiles.map((profile) => (
                          <TableRow key={profile._id}>
                            <TableCell className="font-medium">{profile.name}</TableCell>
                            <TableCell>{profile.age}</TableCell>
                            <TableCell className="capitalize">{profile.gender}</TableCell>
                            <TableCell className="capitalize">{profile.type}</TableCell>
                            <TableCell>{profile.location}</TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEditProfile(profile)}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleDeleteProfile(profile._id!)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Edit Profile Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
              <DialogDescription>
                Update the profile information below
              </DialogDescription>
            </DialogHeader>
            {editingProfile && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-name">Name *</Label>
                    <Input
                      id="edit-name"
                      value={editingProfile.name}
                      onChange={(e) => setEditingProfile({...editingProfile, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-dob">Date of Birth *</Label>
                    <Input
                      id="edit-dob"
                      type="date"
                      value={editingProfile.dateOfBirth}
                      onChange={(e) => setEditingProfile({...editingProfile, dateOfBirth: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-birthtime">Birth Time</Label>
                    <Input
                      id="edit-birthtime"
                      type="time"
                      value={editingProfile.birthTime || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, birthTime: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-job">Job</Label>
                    <Input
                      id="edit-job"
                      value={editingProfile.job || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, job: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-company">Company</Label>
                    <Input
                      id="edit-company"
                      value={editingProfile.company || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, company: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-salary">Salary</Label>
                    <Input
                      id="edit-salary"
                      value={editingProfile.salary || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, salary: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-family-income">Family Income</Label>
                    <Input
                      id="edit-family-income"
                      value={editingProfile.familyIncome || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, familyIncome: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-education">Education</Label>
                    <Input
                      id="edit-education"
                      value={editingProfile.education || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, education: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-address">Address</Label>
                    <Input
                      id="edit-address"
                      value={editingProfile.address || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, address: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-father-name">Father Name</Label>
                    <Input
                      id="edit-father-name"
                      value={editingProfile.fatherName || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, fatherName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-mother-name">Mother Name</Label>
                    <Input
                      id="edit-mother-name"
                      value={editingProfile.motherName || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, motherName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-contact-number">Contact Number (Phone)</Label>
                    <Input
                      id="edit-contact-number"
                      type="tel"
                      value={editingProfile.contactNumber || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, contactNumber: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-whatsapp-number">WhatsApp Number</Label>
                    <Input
                      id="edit-whatsapp-number"
                      type="tel"
                      value={editingProfile.whatsappNumber || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, whatsappNumber: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-gender">Gender *</Label>
                    <Select
                      value={editingProfile.gender}
                      onValueChange={(value) => setEditingProfile({...editingProfile, gender: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-image">Image</Label>
                    <Input
                      id="edit-image"
                      type="file"
                      accept="image/*"
                      className="cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setEditingProfile({...editingProfile, image: file});
                        }
                      }}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="edit-horoscope-image">Horoscope Image</Label>
                    <Input
                      id="edit-horoscope-image"
                      type="file"
                      accept="image/*"
                      className="cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setEditingProfile({...editingProfile, horoscopeImage: file});
                        }
                      }}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="edit-other-details">Other Details</Label>
                    <Textarea
                      id="edit-other-details"
                      value={editingProfile.otherDetails || ''}
                      onChange={(e) => setEditingProfile({...editingProfile, otherDetails: e.target.value})}
                      placeholder="Enter any additional details..."
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleUpdateProfile}>
                    Update Profile
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminDashboard;
