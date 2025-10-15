import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import {
    Car,
    Calendar,
    History,
    CreditCard,
    User,
    Settings,
    Bell,
    MapPin,
    Clock,
    Star,
    Edit,
    Plus,
    Camera,
    Save,
    X,
    Upload,
    Shield,
    Mail,
    Phone,
    MapPinIcon
} from 'lucide-react';
import axios from 'axios'

export default function UberDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [showImageOptions, setShowImageOptions] = useState(false);

    // Booking form state
    const [bookingForm, setBookingForm] = useState({
        pickup: '',
        destination: '',
        date: '',
        time: '',
        carType: ''
    });
    const navigate = useNavigate();



    // logout and profile
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState(null); // 'customer' or 'captain'
    // useEffect(() => {
    //     const token = localStorage.getItem("token");
    //     if (token) {
    //         setIsLoggedIn(true);
    //         setUserRole(token.includes("captain") ? "captain" : "customer"); // adjust as needed
    //     }
    // }, []);

    const handleLogout = () => {
        console.log("Logging out..."); // Debug log
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        setUserRole(null);
        navigate("/"); // Ensure navigate is from react-router-dom
    };

    // Ride history state
    const [rideHistory, setRideHistory] = useState([
        {
            id: 1,
            pickup: 'Connaught Place',
            destination: 'Indira Gandhi International Airport',
            date: '2024-01-15',
            time: '14:30',
            driver: 'Rajesh Kumar',
            rating: 5,
            status: 'Completed',
            fare: 450
        },
        {
            id: 2,
            pickup: 'Home - Sector 18',
            destination: 'Cyber City, Gurgaon',
            date: '2024-01-14',
            time: '09:15',
            driver: 'Priya Sharma',
            rating: 4,
            status: 'Completed',
            fare: 185
        },
        {
            id: 3,
            pickup: 'Select City Walk Mall',
            destination: 'Khan Market',
            date: '2024-01-13',
            time: '19:45',
            driver: 'Amit Singh',
            rating: 5,
            status: 'Completed',
            fare: 125
        }
    ]);

    const [profileData, setProfileData] = useState({
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        emergencyContact: 'Priya Kumar - +91 98765 43211',
        address: 'A-123, Sector 18, Noida, Uttar Pradesh 201301',
        profileImage: null
    });

    const [tempProfileData, setTempProfileData] = useState({ ...profileData });

    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Car },
        { id: 'book-ride', label: 'Book Ride', icon: MapPin },
        { id: 'history', label: 'History', icon: History },
        { id: 'payments', label: 'Payments', icon: CreditCard },
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    // Handle booking form changes
    const handleBookingInputChange = (field, value) => {
        setBookingForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Handle ride booking
    const handleBookRide = () => {
        if (!bookingForm.pickup || !bookingForm.destination) {
            alert('Please enter both pickup location and destination');
            return;
        }

        // Generate random fare between 100-500
        const randomFare = Math.floor(Math.random() * 400) + 100;

        // Create new ride entry
        const newRide = {
            id: rideHistory.length + 1,
            pickup: bookingForm.pickup,
            destination: bookingForm.destination,
            date: bookingForm.date || new Date().toISOString().split('T')[0],
            time: bookingForm.time || new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
            driver: 'Driver will be assigned',
            rating: 0,
            status: 'Booked',
            fare: randomFare
        };

        // Add to history
        setRideHistory(prev => [newRide, ...prev]);

        // Clear form
        setBookingForm({
            pickup: '',
            destination: '',
            date: '',
            time: '',
            carType: ''
        });

        // Show success message and switch to history tab
        alert(`Ride booked successfully! Fare: ₹${randomFare}`);
        setActiveTab('history');
    };

    const handleProfileEdit = () => {
        setIsEditingProfile(true);
        setTempProfileData({ ...profileData });
    };

    const handleSaveProfile = () => {
        setProfileData({ ...tempProfileData });
        setIsEditingProfile(false);
    };

    const handleCancelEdit = () => {
        setTempProfileData({ ...profileData });
        setIsEditingProfile(false);
    };

    const handleInputChange = (field, value) => {
        setTempProfileData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setTempProfileData(prev => ({
                    ...prev,
                    profileImage: e.target.result
                }));
            };
            reader.readAsDataURL(file);
        }
        setShowImageOptions(false);
    };

    const removeProfileImage = () => {
        setTempProfileData(prev => ({
            ...prev,
            profileImage: null
        }));
        setShowImageOptions(false);
    };

    const getInitials = (name) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const renderDashboard = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Total Rides</h3>
                        <Car className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{rideHistory.length}</div>
                    <div className="text-sm text-green-600">+12% from last month</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Total Spent</h3>
                        <CreditCard className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">₹{rideHistory.reduce((sum, ride) => sum + ride.fare, 0).toLocaleString()}</div>
                    <div className="text-sm text-green-600">+8% from last month</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Avg Rating</h3>
                        <Star className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">4.8</div>
                    <div className="text-sm text-gray-600">Based on {rideHistory.filter(r => r.rating > 0).length} rides</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Saved Time</h3>
                        <Clock className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">42h</div>
                    <div className="text-sm text-gray-600">This month</div>
                </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Booking</h3>
                <p className="text-gray-600 mb-6">Book your next ride in seconds</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
                        <input
                            type="text"
                            placeholder="Enter pickup location"
                            value={bookingForm.pickup}
                            onChange={(e) => handleBookingInputChange('pickup', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                        <input
                            type="text"
                            placeholder="Where to?"
                            value={bookingForm.destination}
                            onChange={(e) => handleBookingInputChange('destination', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                        />
                    </div>
                </div>

                <button
                    onClick={handleBookRide}
                    className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                    <Car className="w-5 h-5" />
                    Book Now
                </button>
            </div>
        </div>
    );

    const renderBookRide = () => (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Book a New Ride</h3>
            <p className="text-gray-600 mb-6">Fill in the details for your ride</p>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Enter pickup location"
                            value={bookingForm.pickup}
                            onChange={(e) => handleBookingInputChange('pickup', e.target.value)}
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Where to?"
                            value={bookingForm.destination}
                            onChange={(e) => handleBookingInputChange('destination', e.target.value)}
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                        <div className="relative">
                            <Calendar className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                            <input
                                type="date"
                                value={bookingForm.date}
                                onChange={(e) => handleBookingInputChange('date', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                        <div className="relative">
                            <Clock className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                            <input
                                type="time"
                                value={bookingForm.time}
                                onChange={(e) => handleBookingInputChange('time', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Car Type</label>
                    <select
                        value={bookingForm.carType}
                        onChange={(e) => handleBookingInputChange('carType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                    >
                        <option value="">Select an option</option>
                        <option value="UberX">UberX</option>
                        <option value="UberXL">UberXL</option>
                        <option value="Uber Black">Uber Black</option>
                    </select>
                </div>

                <button
                    onClick={handleBookRide}
                    className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                    <Car className="w-5 h-5" />
                    Book Now
                </button>
            </div>
        </div>
    );

    const renderHistory = () => (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ride History</h3>
            <p className="text-gray-600 mb-6">Your recent rides and bookings</p>

            <div className="space-y-4">
                {rideHistory.map((ride) => (
                    <div key={ride.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{ride.pickup} → {ride.destination}</h4>
                            <p className="text-sm text-gray-600">{ride.date} at {ride.time} • Driver: {ride.driver}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            {ride.rating > 0 ? (
                                <div className="flex text-yellow-400">
                                    {[1, 2, 3, 4, 5].map(i =>
                                        <Star key={i} className={`w-4 h-4 ${i <= ride.rating ? 'fill-current' : ''}`} />
                                    )}
                                </div>
                            ) : (
                                <div className="text-sm text-gray-500">Not rated</div>
                            )}
                            <span className={`px-2 py-1 rounded text-sm ${ride.status === 'Completed'
                                ? 'bg-green-100 text-green-800'
                                : ride.status === 'Booked'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                {ride.status}
                            </span>
                            <span className="font-semibold text-gray-900">₹{ride.fare}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderPayments = () => (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
            <p className="text-gray-600 mb-6">Manage your payment options</p>

            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center">
                            <CreditCard className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">rajesh@paytm</p>
                            <p className="text-sm text-gray-600">UPI</p>
                        </div>
                    </div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Primary</span>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center">
                            <CreditCard className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">**** **** **** 1234</p>
                            <p className="text-sm text-gray-600">Credit Card • Expires 12/25</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center">
                            <CreditCard className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <p className="font-medium text-gray-900">Paytm Wallet</p>
                            <p className="text-sm text-gray-600">Wallet • Balance: ₹1,250</p>
                        </div>
                    </div>
                </div>

                <button className="w-full mt-6 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 transition-colors flex items-center justify-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Payment Method
                </button>
            </div>
        </div>
    );

    const renderProfile = () => (
        <div className="space-y-6">
            {/* Profile Header */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">Profile Settings</h3>
                        <p className="text-gray-600">Manage your personal information</p>
                    </div>

                    <div className="flex items-center gap-2">
                        {!isEditingProfile ? (
                            <button
                                onClick={handleProfileEdit}
                                className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                            >
                                <Edit className="w-4 h-4" />
                                Edit Profile
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={handleSaveProfile}
                                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                                >
                                    <Save className="w-4 h-4" />
                                    Save
                                </button>
                                <button
                                    onClick={handleCancelEdit}
                                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                    Cancel
                                </button>
                            </>
                        )}

                        <button onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                        >
                            <Edit className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </div>

                {/* Profile Image Section */}
                <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                            {(isEditingProfile ? tempProfileData.profileImage : profileData.profileImage) ? (
                                <img
                                    src={isEditingProfile ? tempProfileData.profileImage : profileData.profileImage}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-2xl font-semibold text-gray-600">
                                    {getInitials(isEditingProfile ? tempProfileData.name : profileData.name)}
                                </span>
                            )}
                        </div>

                        {isEditingProfile && (
                            <button
                                onClick={() => setShowImageOptions(!showImageOptions)}
                                className="absolute -bottom-1 -right-1 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                            >
                                <Camera className="w-4 h-4" />
                            </button>
                        )}

                        {showImageOptions && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                                <div className="p-2">
                                    <label className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded cursor-pointer">
                                        <Upload className="w-4 h-4" />
                                        Upload Photo
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="sr-only"
                                        />
                                    </label>
                                    {tempProfileData.profileImage && (
                                        <button
                                            onClick={removeProfileImage}
                                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded"
                                        >
                                            <X className="w-4 h-4" />
                                            Remove Photo
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <h4 className="text-xl font-semibold text-gray-900">
                            {isEditingProfile ? tempProfileData.name : profileData.name}
                        </h4>
                        <p className="text-gray-600">Uber Rider since 2022</p>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="flex text-yellow-400">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>
                            <span className="text-sm text-gray-600">4.8 rating</span>
                        </div>
                    </div>
                </div>

                {/* Profile Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        {
                            label: 'Full Name',
                            icon: <User className="w-4 h-4 inline mr-2" />,
                            valueKey: 'name',
                            type: 'text',
                        },
                        {
                            label: 'Email Address',
                            icon: <Mail className="w-4 h-4 inline mr-2" />,
                            valueKey: 'email',
                            type: 'email',
                        },
                        {
                            label: 'Phone Number',
                            icon: <Phone className="w-4 h-4 inline mr-2" />,
                            valueKey: 'phone',
                            type: 'tel',
                        },
                        {
                            label: 'Emergency Contact',
                            icon: <Shield className="w-4 h-4 inline mr-2" />,
                            valueKey: 'emergencyContact',
                            type: 'text',
                        },
                    ].map(({ label, icon, valueKey, type }) => (
                        <div key={valueKey}>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {icon}
                                {label}
                            </label>
                            <input
                                type={type}
                                value={isEditingProfile ? tempProfileData[valueKey] : profileData[valueKey]}
                                onChange={(e) => handleInputChange(valueKey, e.target.value)}
                                className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black ${!isEditingProfile ? 'bg-gray-50' : ''
                                    }`}
                                readOnly={!isEditingProfile}
                            />
                        </div>
                    ))}

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <MapPinIcon className="w-4 h-4 inline mr-2" />
                            Home Address
                        </label>
                        <textarea
                            value={isEditingProfile ? tempProfileData.address : profileData.address}
                            onChange={(e) => handleInputChange('address', e.target.value)}
                            rows="3"
                            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black ${!isEditingProfile ? 'bg-gray-50' : ''
                                }`}
                            readOnly={!isEditingProfile}
                        />
                    </div>
                </div>
            </div>

            {/* Account Security */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Security</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3">
                            <Shield className="w-5 h-5 text-green-600" />
                            <div>
                                <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                                <p className="text-sm text-gray-600">Add an extra layer of security</p>
                            </div>
                        </div>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Enabled</span>
                    </div>

                    <button className="w-full p-4 border border-gray-200 rounded-lg text-left hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Change Password</p>
                                <p className="text-sm text-gray-600">Update your account password</p>
                            </div>
                            <Edit className="w-5 h-5 text-gray-400" />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );


    const renderSettings = () => (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Settings</h3>
            <p className="text-gray-600 mb-6">Manage your app preferences</p>

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="font-medium text-gray-900">Push Notifications</h4>
                        <p className="text-sm text-gray-600">Receive ride updates and promotions</p>
                    </div>
                    <div className="relative">
                        <input type="checkbox" defaultChecked className="sr-only" />
                        <div className="w-11 h-6 bg-black rounded-full shadow-inner">
                            <div className="w-4 h-4 bg-white rounded-full shadow transform translate-x-6 translate-y-1"></div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="font-medium text-gray-900">Auto-book Frequent Routes</h4>
                        <p className="text-sm text-gray-600">Automatically suggest bookings for regular trips</p>
                    </div>
                    <div className="relative">
                        <input type="checkbox" className="sr-only" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full shadow-inner">
                            <div className="w-4 h-4 bg-white rounded-full shadow transform translate-x-1 translate-y-1"></div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="font-medium text-gray-900">Dark Mode</h4>
                        <p className="text-sm text-gray-600">Switch to dark theme</p>
                    </div>
                    <div className="relative">
                        <input type="checkbox" className="sr-only" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full shadow-inner">
                            <div className="w-4 h-4 bg-white rounded-full shadow transform translate-x-1 translate-y-1"></div>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Language</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-black">
                        <option value="hindi">Hindi</option>
                        <option value="english">English</option>
                        <option value="bengali">Bengali</option>
                        <option value="tamil">Tamil</option>
                    </select>
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return renderDashboard();
            case 'book-ride': return renderBookRide();
            case 'history': return renderHistory();
            case 'payments': return renderPayments();
            case 'profile': return renderProfile();
            case 'settings': return renderSettings();
            default: return renderDashboard();
        }
    };

    const getPageTitle = () => {
        switch (activeTab) {
            case 'dashboard': return 'Dashboard';
            case 'book-ride': return 'Book Ride';
            case 'history': return 'History';
            case 'payments': return 'Payments';
            case 'profile': return 'Profile';
            case 'settings': return 'Settings';
            default: return 'Uber Dashboard';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-gray-200">
                <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-200">
                    <Car className="w-8 h-8 text-black" />
                    <span className="text-xl font-bold text-black">uber</span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    {sidebarItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${activeTab === item.id
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                    : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.label}
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Mobile sidebar toggle would go here */}

            {/* Main content */}
            <div className="flex-1 lg:pl-64">
                <header className="bg-white border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-semibold text-gray-900">{getPageTitle()}</h1>
                        <Bell className="w-6 h-6 text-gray-400" />
                    </div>
                </header>

                <main className="p-6">
                    {renderContent()}
                </main>
            </div>

            {/* Mobile bottom navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
                <div className="flex justify-around">
                    {sidebarItems.slice(0, 4).map((item) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`flex flex-col items-center gap-1 py-2 px-3 ${activeTab === item.id ? 'text-blue-700' : 'text-gray-500'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span className="text-xs">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}