import { useEffect, useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";

// 1. Extended Profile Type
type ProfileData = {
    name: string;
    bio: string;
    location: string;
    phone: string;
    avatar: string | null;
};

export default function Profile() {
    const { user, logout } = useAuth();
    const fileInputRef = useRef<HTMLInputElement>(null);

    // UI States
    const [activeTab, setActiveTab] = useState<"personal" | "account">("personal");
    const [isSaving, setIsSaving] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");

    // 2. Initialize State (Lazy Load)
    const [profile, setProfile] = useState<ProfileData>(() => {
        if (!user) return { name: "", bio: "", location: "", phone: "", avatar: null };

        const stored = localStorage.getItem("profile");
        if (stored) {
            return JSON.parse(stored);
        }
        return {
            name: user.email.split("@")[0],
            bio: "Shopper enthusiast.",
            location: "",
            phone: "",
            avatar: null,
        };
    });

    // 3. Persist to LocalStorage
    useEffect(() => {
        if (profile && user) {
            localStorage.setItem("profile", JSON.stringify(profile));
        }
    }, [profile, user]);

    // 4. Handle Image Upload (Convert to Base64)
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile((prev) => ({ ...prev, avatar: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API delay
        setTimeout(() => {
            setIsSaving(false);
            setSuccessMsg("Profile updated successfully!");
            // Clear message after 3 seconds
            setTimeout(() => setSuccessMsg(""), 3000);
        }, 800);
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
                    <p className="text-gray-500">Manage your account settings and preferences.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* LEFT COLUMN: Sidebar Card */}
                    <div className="md:col-span-1">
                        <div className="bg-white shadow rounded-lg p-6 text-center">

                            {/* Avatar Section */}
                            <div className="relative inline-block mb-4 group">
                                <img
                                    src={profile.avatar || `https://ui-avatars.com/api/?name=${profile.name}&background=0D8ABC&color=fff`}
                                    alt="Profile"
                                    className="h-32 w-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto"
                                />
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition shadow-sm"
                                    title="Change Photo"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                />
                            </div>

                            <h2 className="text-xl font-bold text-gray-800">{profile.name}</h2>
                            <p className="text-sm text-gray-500 mb-6">{user.email}</p>

                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={() => setActiveTab('personal')}
                                    className={`px-4 py-2 rounded text-sm font-medium transition ${activeTab === 'personal' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
                                >
                                    Personal Info
                                </button>
                                <button
                                    onClick={() => setActiveTab('account')}
                                    className={`px-4 py-2 rounded text-sm font-medium transition ${activeTab === 'account' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
                                >
                                    Account Settings
                                </button>
                                <button
                                    onClick={logout}
                                    className="px-4 py-2 rounded text-sm font-medium text-red-600 hover:bg-red-50 transition text-left text-center mt-4 border border-red-100"
                                >
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Content Area */}
                    <div className="md:col-span-2">
                        <div className="bg-white shadow rounded-lg p-6">

                            {/* Tabs Content */}
                            {activeTab === 'personal' ? (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Personal Information</h3>
                                        <div className="grid grid-cols-1 gap-6">

                                            {/* Name Field */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Display Name</label>
                                                <input
                                                    type="text"
                                                    value={profile.name}
                                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                                />
                                            </div>

                                            {/* Bio Field */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Bio</label>
                                                <textarea
                                                    rows={3}
                                                    value={profile.bio}
                                                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                                    placeholder="Tell us a little about yourself..."
                                                />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                {/* Location Field */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Location</label>
                                                    <input
                                                        type="text"
                                                        value={profile.location}
                                                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                                        placeholder="New York, USA"
                                                    />
                                                </div>
                                                {/* Phone Field */}
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                                                    <input
                                                        type="text"
                                                        value={profile.phone}
                                                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                                        placeholder="+1 (555) 000-0000"
                                                    />
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Account Settings</h3>

                                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                                        <div className="flex">
                                            <div className="ml-3">
                                                <p className="text-sm text-yellow-700">
                                                    Password changes are disabled in this demo environment.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                                        <input
                                            type="text"
                                            disabled
                                            value={user.email}
                                            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-100 text-gray-500 sm:text-sm p-2 border cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="mt-8 pt-5 border-t border-gray-200 flex items-center justify-between">

                                {/* Success Message */}
                                <div className="text-sm text-green-600 font-medium">
                                    {successMsg}
                                </div>

                                <div className="flex gap-3">
                                    {/* Cancel simply reloads or could reset state */}
                                    <button
                                        type="button"
                                        className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                        onClick={() => window.location.reload()}
                                    >
                                        Reset
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        disabled={isSaving}
                                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                    >
                                        {isSaving ? "Saving..." : "Save Changes"}
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}