//TODO: Divide into smaller components
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  School,
  GraduationCap,
  Calendar,
  Edit2,
  Save,
  X,
  UserCircle,
  Camera,
  ChevronRight,
  PlusCircle,
  BookOpen,
} from "lucide-react";
import { profileService } from "@/service";
import { Profile } from "@/types/type";
import Loader from "@/components/syncai/Loader";

type ProfileWithPreview = Profile & {
  _previewImage: string | null; // Adjust the type as necessary
};

const UserProfile = () => {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingIntegrations, setIsLoadingIntegrations] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editableProfile, setEditableProfile] = useState<
    Partial<ProfileWithPreview>
  >({});
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [isImageHovered, setIsImageHovered] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [integrations, setIntegrations] = useState<Record<string, any>>({});
  const [pastCourses, setPastCourses] = useState<any[]>([]);

  const [signedImageUrls, setSignedImageUrls] = useState<
    Record<string, string>
  >({});

  // Academic year options
  const academicYearOptions = [
    "Freshman",
    "Sophomore",
    "Junior",
    "Senior",
    "Graduate",
    "Other",
  ];

  useEffect(() => {
    async function fetchProfile() {
      try {
        setIsLoading(true);
        const fetchedProfile = await profileService.getCurrentUserProfile();
        setProfile(fetchedProfile);
        setEditableProfile(fetchedProfile ? fetchedProfile : {});
      } catch (error) {
        console.error("Failed to fetch profile", error);
        setError("Failed to load profile information. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchProfile();
  }, []);

  // Add this useEffect to fetch the signed URL when profile loads
  useEffect(() => {
    if (
      profile?.profile_image_url &&
      !signedImageUrls[profile.profile_image_url]
    ) {
      getImageUrl(profile.profile_image_url);
    }
  }, [profile?.profile_image_url]);

  useEffect(() => {
    const fetchIntegrationsAndCourses = async () => {
      try {
        setIsLoadingIntegrations(true);
        const [integrationsData, pastCoursesData] = await Promise.all([
          profileService.getUserIntegrations(),
          profileService.getPastCourses(),
        ]);

        setIntegrations(integrationsData);
        setPastCourses(pastCoursesData);
      } catch (error) {
        console.error("Failed to fetch integrations/courses:", error);
      } finally {
        setIsLoadingIntegrations(false);
      }
    };

    fetchIntegrationsAndCourses();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setEditableProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageClick = () => {
    if (isEditing && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  async function getImageUrl(path: string) {
    // Check if we already have a cached signed URL for this path
    if (signedImageUrls[path]) {
      return signedImageUrls[path];
    }

    try {
      const response = await fetch(
        `/api/profile-image?path=${encodeURIComponent(path)}`
      );
      const data = await response.json();

      if (data.url) {
        // Cache the signed URL
        setSignedImageUrls((prev) => ({
          ...prev,
          [path]: data.url,
        }));
        return data.url;
      }

      throw new Error("No URL returned");
    } catch (error) {
      console.error("Error fetching signed URL:", error);
      // Return the original path as fallback
      return path;
    }
  }

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      // Validate file type
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
      ];
      if (!allowedTypes.includes(file.type)) {
        setError(
          "Invalid file type. Please use JPG, PNG, GIF, or WEBP formats."
        );
        return;
      }

      // Validate file size (limit to 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        setError("Image is too large. Maximum size is 5MB.");
        return;
      }

      // Show preview immediately for better UX
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditableProfile((prev) => ({
            ...prev,
            _previewImage: event.target?.result as string,
          }));
        }
      };
      reader.readAsDataURL(file);

      try {
        // Show loading state
        setIsUploading(true);

        // Upload the image to our backend API
        const response = await profileService.uploadProfileImage(file);
        console.log("Image upload response:", response);
        const result = response as { image_url: string };

        // Update editable profile with the new image URL
        setEditableProfile((prev) => ({
          ...prev,
          profile_image_url: result.image_url,
        }));

        // Clear any errors
        setError("");
      } catch (error) {
        console.error("Failed to upload image:", error);
        setError(
          error instanceof Error
            ? error.message
            : "Failed to upload image. Please try again."
        );
      } finally {
        setIsUploading(false);
      }
    }
  };

  const toggleEditMode = () => {
    if (isEditing) {
      // Cancel editing - reset to original values
      setEditableProfile(profile || {});
    }
    setIsEditing(!isEditing);
    setError("");
  };

  const saveProfile = async () => {
    try {
      setIsSaving(true);
      setError("");

      // Basic validation
      if (!editableProfile.name?.trim()) {
        setError("Name is required");
        setIsSaving(false);
        return;
      }

      // Remove any preview data before sending to API
      const { _previewImage, ...profileData } = editableProfile;

      // Save profile - this now includes the profile_image_url if it was updated
      await profileService.updateProfile(profileData);

      // Update local state with new values
      setProfile(
        (prev) =>
        ({
          ...prev,
          ...profileData,
        } as Profile)
      );

      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile", error);
      setError("Failed to save profile changes. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  // Helper function to get display information for each service
  const getServiceDisplayInfo = (serviceType: string) => {
    const displayMap: Record<
      string,
      { name: string; initial: string; color: string }
    > = {
      blackboard: { name: "Blackboard", initial: "B", color: "blue" },
      piazza: { name: "Piazza", initial: "P", color: "orange" },
      canvas: { name: "Canvas", initial: "C", color: "red" },
      gradescope: { name: "Gradescope", initial: "G", color: "purple" },
      // Add other services as needed
    };

    return (
      displayMap[serviceType.toLowerCase()] || {
        name: serviceType,
        initial: serviceType.charAt(0).toUpperCase(),
        color: "gray",
      }
    );
  };

  // Format date for display
  const formatConnectionDate = (dateString: string | null) => {
    if (!dateString) return "Unknown";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="h-full w-full flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-4 pb-20">
      {/* Avatar + Identity */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative mb-4">
          <div
            className={`relative w-24 h-24 rounded-full overflow-hidden shadow-md ${isEditing ? "cursor-pointer ring-2 ring-emerald-200" : ""}`}
            onClick={isEditing && !isUploading ? handleImageClick : undefined}
            onMouseEnter={() => setIsImageHovered(true)}
            onMouseLeave={() => setIsImageHovered(false)}
          >
            <div className="w-full h-full bg-[#F0EFED] flex items-center justify-center">
              {isUploading ? (
                <svg className="animate-spin h-7 w-7 text-emerald-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : editableProfile._previewImage || profile?.profile_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={editableProfile._previewImage || (profile?.profile_image_url ? signedImageUrls[profile.profile_image_url] || "/placeholder-profile.png" : "")}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserCircle size={48} className="text-slate-300" />
              )}
            </div>
            {isEditing && !isUploading && (
              <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200 ${isImageHovered ? "opacity-100" : "opacity-0"}`}>
                <Camera size={20} className="text-white" />
              </div>
            )}
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} disabled={isUploading} />
          </div>
        </div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">{profile?.name || "Student"}</h1>
        <p className="text-slate-400 text-sm mt-0.5">{profile?.email}</p>
        <button
          onClick={toggleEditMode}
          className={`mt-4 flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${isEditing
            ? "text-rose-500 bg-rose-50 hover:bg-rose-100"
            : "text-emerald-600 bg-emerald-50 hover:bg-emerald-100"
          }`}
        >
          {isEditing ? (<><X size={14} /> Cancel</>) : (<><Edit2 size={14} /> Edit Profile</>)}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-500 text-xs font-semibold flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
          {error}
        </div>
      )}

      {/* Section: Academic Info */}
      <div className="mb-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1">Academic Info</h3>
        <div className="bg-[#F9F8F6] rounded-2xl overflow-hidden">
          {/* Name */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[13px] text-slate-500 font-medium flex items-center gap-2"><User size={15} /> Name</span>
            {isEditing ? (
              <input name="name" value={editableProfile.name || ""} onChange={handleInputChange} className="text-right text-[13px] text-slate-800 font-semibold bg-transparent border-b border-slate-300 focus:border-emerald-400 outline-none px-1 py-0.5 w-48" placeholder="Your name" />
            ) : (
              <span className="text-[13px] text-slate-800 font-semibold">{profile?.name || "Not set"}</span>
            )}
          </div>
          <div className="border-t border-white/60 mx-4" />

          {/* Email */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[13px] text-slate-500 font-medium flex items-center gap-2"><Mail size={15} /> Email</span>
            <span className="text-[13px] text-slate-400">{profile?.email || "Not set"}</span>
          </div>
          <div className="border-t border-white/60 mx-4" />

          {/* University */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[13px] text-slate-500 font-medium flex items-center gap-2"><School size={15} /> University</span>
            {isEditing ? (
              <input name="university_name" value={editableProfile.university_name || ""} onChange={handleInputChange} className="text-right text-[13px] text-slate-800 font-semibold bg-transparent border-b border-slate-300 focus:border-emerald-400 outline-none px-1 py-0.5 w-48" placeholder="Your university" />
            ) : (
              <span className="text-[13px] text-slate-800 font-semibold">{profile?.university_name || "Not set"}</span>
            )}
          </div>
          <div className="border-t border-white/60 mx-4" />

          {/* Major */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[13px] text-slate-500 font-medium flex items-center gap-2"><GraduationCap size={15} /> Major</span>
            {isEditing ? (
              <input name="major" value={editableProfile.major || ""} onChange={handleInputChange} className="text-right text-[13px] text-slate-800 font-semibold bg-transparent border-b border-slate-300 focus:border-emerald-400 outline-none px-1 py-0.5 w-48" placeholder="Your major" />
            ) : (
              <span className="text-[13px] text-slate-800 font-semibold">{profile?.major || "Not set"}</span>
            )}
          </div>
          <div className="border-t border-white/60 mx-4" />

          {/* Academic Year */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[13px] text-slate-500 font-medium flex items-center gap-2"><Calendar size={15} /> Year</span>
            {isEditing ? (
              <select name="academic_year" value={editableProfile.academic_year || ""} onChange={handleInputChange} className="text-right text-[13px] text-slate-800 font-semibold bg-transparent border-b border-slate-300 focus:border-emerald-400 outline-none px-1 py-0.5">
                <option value="">Select</option>
                {academicYearOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            ) : (
              <span className="text-[13px] text-slate-800 font-semibold">{profile?.academic_year || "Not set"}</span>
            )}
          </div>
          <div className="border-t border-white/60 mx-4" />

          {/* Student ID */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[13px] text-slate-500 font-medium flex items-center gap-2">
              <span className="w-[15px] h-[15px] bg-slate-200 rounded text-[8px] font-bold flex items-center justify-center text-slate-500">ID</span>
              Student ID
            </span>
            {isEditing ? (
              <input name="student_id" value={editableProfile.student_id || ""} onChange={handleInputChange} className="text-right text-[13px] text-slate-800 font-semibold bg-transparent border-b border-slate-300 focus:border-emerald-400 outline-none px-1 py-0.5 w-48" placeholder="Your ID" />
            ) : (
              <span className="text-[13px] text-slate-800 font-semibold">{profile?.student_id || "Not set"}</span>
            )}
          </div>
          <div className="border-t border-white/60 mx-4" />

          {/* Timezone */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <span className="text-[13px] text-slate-500 font-medium flex items-center gap-2">
              <svg className="w-[15px] h-[15px]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Timezone
            </span>
            {isEditing ? (
              <select name="timezone" value={editableProfile.timezone || "UTC"} onChange={handleInputChange} className="text-right text-[13px] text-slate-800 font-semibold bg-transparent border-b border-slate-300 focus:border-emerald-400 outline-none px-1 py-0.5">
                <option value="UTC">UTC</option>
                <option value="America/New_York">Eastern (ET)</option>
                <option value="America/Chicago">Central (CT)</option>
                <option value="America/Denver">Mountain (MT)</option>
                <option value="America/Los_Angeles">Pacific (PT)</option>
              </select>
            ) : (
              <span className="text-[13px] text-slate-800 font-semibold">{profile?.timezone || "UTC"}</span>
            )}
          </div>
        </div>
      </div>

      {/* Bio — separate since it's multi-line */}
      {(isEditing || profile?.bio) && (
        <div className="mb-6">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1">Bio</h3>
          <div className="bg-[#F9F8F6] rounded-2xl px-4 py-3.5">
            {isEditing ? (
              <textarea name="bio" value={editableProfile.bio || ""} onChange={handleInputChange} className="w-full text-[13px] text-slate-800 bg-transparent outline-none resize-none min-h-[80px]" placeholder="Write something about yourself..." />
            ) : (
              <p className="text-[13px] text-slate-700 leading-relaxed whitespace-pre-line">{profile?.bio}</p>
            )}
          </div>
        </div>
      )}

      {/* Save Button */}
      {isEditing && (
        <div className="mb-8">
          <button
            type="button"
            onClick={saveProfile}
            disabled={isSaving}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-2xl hover:bg-emerald-600 transition-all duration-300 disabled:opacity-60 text-sm font-semibold"
          >
            {isSaving ? (
              <><svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg> Saving...</>
            ) : (
              <><Save size={16} /> Save Changes</>
            )}
          </button>
        </div>
      )}

      {/* Section: Connected Accounts */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Connected Accounts</h3>
          <button onClick={() => router.push("/integrations")} className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-0.5">
            Manage <ChevronRight size={12} />
          </button>
        </div>
        <div className="bg-[#F9F8F6] rounded-2xl overflow-hidden">
          {isLoadingIntegrations ? (
            <div className="flex items-center justify-center py-6"><Loader size="sm" message="Loading..." /></div>
          ) : integrations && Object.entries(integrations).filter(([_, i]) => i.status === "connected").length > 0 ? (
            Object.entries(integrations)
              .filter(([_, integration]) => integration.status === "connected")
              .sort((a, b) => (b[1].lastSync ? new Date(b[1].lastSync).getTime() : 0) - (a[1].lastSync ? new Date(a[1].lastSync).getTime() : 0))
              .slice(0, 3)
              .map(([serviceType, integration], idx, arr) => {
                const { name } = getServiceDisplayInfo(serviceType);
                return (
                  <div key={serviceType}>
                    <div className="flex items-center justify-between px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-xs font-bold text-slate-600 shadow-sm">{name.charAt(0)}</div>
                        <div>
                          <p className="text-[13px] font-semibold text-slate-800">{name}</p>
                          <p className="text-[10px] text-slate-400">{integration.email ? `${integration.email} · ` : ""}{formatConnectionDate(integration.lastSync)}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Active</span>
                    </div>
                    {idx < arr.length - 1 && <div className="border-t border-white/60 mx-4" />}
                  </div>
                );
              })
          ) : (
            <div className="flex flex-col items-center py-8 px-4">
              <PlusCircle className="h-8 w-8 text-slate-300 mb-2" />
              <p className="text-[13px] text-slate-500 font-medium mb-1">No accounts connected</p>
              <p className="text-[11px] text-slate-400 mb-3">Connect your accounts to get started</p>
              <button onClick={() => router.push("/integrations")} className="text-xs font-semibold text-white bg-slate-900 px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors">
                Connect Accounts
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Section: Past Courses */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Past Courses</h3>
        </div>
        <div className="bg-[#F9F8F6] rounded-2xl overflow-hidden">
          {isLoadingIntegrations ? (
            <div className="flex items-center justify-center py-6"><Loader size="sm" message="Loading..." /></div>
          ) : pastCourses && pastCourses.length > 0 ? (
            <div className="max-h-[280px] overflow-y-auto scrollbar-hide">
              {pastCourses.map((course, idx, arr) => (
                <div key={course.id}>
                  <div className="flex items-center justify-between px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-xs font-bold text-slate-600 shadow-sm border border-slate-100">
                        <BookOpen size={14} className="text-slate-400" />
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-slate-800">{course.course_code || course.title}</p>
                        <p className="text-[10px] text-slate-400">{course.title}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 bg-slate-200/50 px-2 py-0.5 rounded-md">Archived</span>
                  </div>
                  {idx < arr.length - 1 && <div className="border-t border-white/60 mx-4" />}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center py-8 px-4">
              <BookOpen className="h-8 w-8 text-slate-300 mb-2" />
              <p className="text-[13px] text-slate-500 font-medium mb-1">No past courses</p>
              <p className="text-[11px] text-slate-400 mb-0">Your completed courses will appear here</p>
            </div>
          )}
        </div>
      </div>

      {/* Section: Notifications */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Notifications</h3>
          <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Beta</span>
        </div>
        <div className="bg-[#F9F8F6] rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3.5">
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Assignment Reminders</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Upcoming deadline alerts</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-10 h-[22px] bg-slate-200 rounded-full peer peer-checked:bg-emerald-500 peer-checked:after:translate-x-[18px] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[18px] after:w-[18px] after:transition-all after:shadow-sm" />
            </label>
          </div>
          <div className="border-t border-white/60 mx-4" />

          <div className="flex items-center justify-between px-4 py-3.5">
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Study Recommendations</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Personalized study tips</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-10 h-[22px] bg-slate-200 rounded-full peer peer-checked:bg-emerald-500 peer-checked:after:translate-x-[18px] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[18px] after:w-[18px] after:transition-all after:shadow-sm" />
            </label>
          </div>
          <div className="border-t border-white/60 mx-4" />

          <div className="flex items-center justify-between px-4 py-3.5">
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Wellness Reminders</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Break & health reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-10 h-[22px] bg-slate-200 rounded-full peer peer-checked:bg-emerald-500 peer-checked:after:translate-x-[18px] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-[18px] after:w-[18px] after:transition-all after:shadow-sm" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
