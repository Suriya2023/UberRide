import React, { useState, useEffect } from 'react';
import {
    Car, Calendar, History, CreditCard,
    User, Settings, Bell, MapPin,
    Clock, Star, Edit, Plus,
    Camera, Save, X, Upload,
    Shield, Mail, Phone, MapPinIcon,
    Navigation, TrendingUp, Users, CheckCircle,
    XCircle, Play,
    Pause, AlertTriangle,
    Fuel,
    FileText, Award,
    Target
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UberCaptainDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [showImageOptions, setShowImageOptions] = useState(false);
    const [isOnline, setIsOnline] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());



    // logut and profile
    const navigate = useNavigate()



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


    // Trip requests state
    const [tripRequests, setTripRequests] = useState([
        {
            id: 1,
            pickup: 'Connaught Place',
            destination: 'IGI Airport Terminal 3',
            distance: '28 km',
            estimatedTime: '45 min',
            fare: 650,
            passengerName: 'Priya Sharma',
            passengerRating: 4.8,
            status: 'pending'
        },
        {
            id: 2,
            pickup: 'Khan Market',
            destination: 'Cyber City, Gurgaon',
            distance: '22 km',
            estimatedTime: '35 min',
            fare: 420,
            passengerName: 'Amit Kumar',
            passengerRating: 4.6,
            status: 'pending'
        }
    ]);

    // Trip history state
    const [tripHistory, setTripHistory] = useState([
        {
            id: 1,
            pickup: 'Sector 18, Noida',
            destination: 'India Gate',
            date: '2024-01-15',
            time: '14:30',
            passenger: 'Rajesh Kumar',
            rating: 5,
            status: 'Completed',
            fare: 280,
            distance: '18 km'
        },
        {
            id: 2,
            pickup: 'Karol Bagh',
            destination: 'Aerocity',
            date: '2024-01-15',
            time: '11:15',
            passenger: 'Sunita Devi',
            rating: 4,
            status: 'Completed',
            fare: 380,
            distance: '22 km'
        },
        {
            id: 3,
            pickup: 'Lajpat Nagar',
            destination: 'DLF Mall, Saket',
            date: '2024-01-14',
            time: '19:45',
            passenger: 'Vikram Singh',
            rating: 5,
            status: 'Completed',
            fare: 195,
            distance: '12 km'
        }
    ]);

    const [captainProfile, setCaptainProfile] = useState({
        name: 'Rohit Sharma',
        email: 'rohit.sharma@email.com',
        phone: '+91 98765 43210',
        emergencyContact: 'Neha Sharma - +91 98765 43211',
        address: 'B-456, Sector 22, Noida, Uttar Pradesh 201301',
        profileImage: null,
        licenseNumber: 'DL-1420110012345',
        vehicleNumber: 'DL-8C-AB-1234',
        vehicleModel: 'Maruti Suzuki Swift Dzire',
        vehicleColor: 'White',
        bankAccount: 'HDFC Bank - ****5678',
        panNumber: 'ABCDE1234F'
    });

    const [tempCaptainProfile, setTempCaptainProfile] = useState({ ...captainProfile });

    // Update time every minute
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);
        return () => clearInterval(timer);
    }, []);
    const RupeeIcon = ({ className }) => (
        <svg className={className} fill="currentColor" viewBox="0 0 320 512">
            <path d="M308 96c6.6 0 12-5.4 12-12V52c0-6.6-5.4-12-12-12H33.3C21.3 40 11 50.3 11 62.3v39.5c0 11.1 8.5 20.7 19.6 22.2 26.8 3.6 67.3 9.7 104.6 31.6C177.5 183 192 215.6 192 256h-80c-13.3 0-24 10.7-24 24v40c0 13.3 10.7 24 24 24h80v8c0 17.7-14.3 32-32 32H112c-13.3 0-24 10.7-24 24v40c0 13.3 10.7 24 24 24h96c79.5 0 144-64.5 144-144V160c0-35.3-28.7-64-64-64z" />
        </svg>
    );
    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Car },
        { id: 'trip-requests', label: 'Trip Requests', icon: Navigation },
        { id: 'history', label: 'Trip History', icon: History },
        { id: 'earnings', label: 'Earnings', icon: RupeeIcon },
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];



    // Handle trip request actions
    const handleAcceptTrip = (tripId) => {
        setTripRequests(prev => prev.filter(trip => trip.id !== tripId));
        alert('Trip accepted! Navigate to pickup location.');
    };

    const handleRejectTrip = (tripId) => {
        setTripRequests(prev => prev.filter(trip => trip.id !== tripId));
    };

    const handleProfileEdit = () => {
        setIsEditingProfile(true);
        setTempCaptainProfile({ ...captainProfile });
    };

    const handleSaveProfile = () => {
        setCaptainProfile({ ...tempCaptainProfile });
        setIsEditingProfile(false);
    };

    const handleCancelEdit = () => {
        setTempCaptainProfile({ ...captainProfile });
        setIsEditingProfile(false);
    };

    const handleInputChange = (field, value) => {
        setTempCaptainProfile(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setTempCaptainProfile(prev => ({
                    ...prev,
                    profileImage: e.target.result
                }));
            };
            reader.readAsDataURL(file);
        }
        setShowImageOptions(false);
    };

    const removeProfileImage = () => {
        setTempCaptainProfile(prev => ({
            ...prev,
            profileImage: null
        }));
        setShowImageOptions(false);
    };

    const getInitials = (name) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const toggleOnlineStatus = () => {
        setIsOnline(!isOnline);
    };

    const renderDashboard = () => (
        <div className="space-y-6">
            {/* Online Status Card */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">Driver Status</h3>
                        <p className="text-gray-600">Manage your availability</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">
                            {currentTime.toLocaleTimeString('en-IN', {
                                hour: '2-digit',
                                minute: '2-digit',
                                hour12: true
                            })}
                        </span>
                        <button
                            onClick={toggleOnlineStatus}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${isOnline
                                ? 'bg-red-600 text-white hover:bg-red-700'
                                : 'bg-green-600 text-white hover:bg-green-700'
                                }`}
                        >
                            {isOnline ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                            {isOnline ? 'Go Offline' : 'Go Online'}
                        </button>
                    </div>
                </div>

                <div className={`p-4 rounded-lg ${isOnline ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                        <span className={`font-medium ${isOnline ? 'text-green-800' : 'text-gray-600'}`}>
                            {isOnline ? 'You are online and available for trips' : 'You are offline'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Today's Trips</h3>
                        <Car className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">12</div>
                    <div className="text-sm text-green-600">+3 from yesterday</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Today's Earnings</h3>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">₹2,450</div>
                    <div className="text-sm text-green-600">+15% from yesterday</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Rating</h3>
                        <Star className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">4.9</div>
                    <div className="text-sm text-gray-600">Based on 245 trips</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Online Hours</h3>
                        <Clock className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">8.5h</div>
                    <div className="text-sm text-gray-600">Today</div>
                </div>
            </div>

            {/* Vehicle Status */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Status</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                        <div>
                            <p className="font-medium text-green-800">Documents Valid</p>
                            <p className="text-sm text-green-600">All papers up to date</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <AlertTriangle className="w-6 h-6 text-yellow-600" />
                        <div>
                            <p className="font-medium text-yellow-800">Service Due</p>
                            <p className="text-sm text-yellow-600">Next service in 500 km</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <Fuel className="w-6 h-6 text-blue-600" />
                        <div>
                            <p className="font-medium text-blue-800">Fuel Level</p>
                            <p className="text-sm text-blue-600">75% remaining</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <Navigation className="w-6 h-6 text-blue-600" />
                        <span className="text-sm font-medium text-gray-700">Navigate</span>
                    </button>

                    <button className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <Phone className="w-6 h-6 text-green-600" />
                        <span className="text-sm font-medium text-gray-700">Support</span>
                    </button>


                    <button className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                        <Fuel className="w-6 h-6 text-purple-600" />
                        <span className="text-sm font-medium text-gray-700">Find Fuel</span>
                    </button>
                </div>
            </div>
        </div>
    );

    const renderTripRequests = () => (
        <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">Trip Requests</h3>
                        <p className="text-gray-600">Accept or decline incoming ride requests</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm ${isOnline ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                        {isOnline ? 'Online' : 'Offline'}
                    </div>
                </div>

                {!isOnline ? (
                    <div className="text-center py-12">
                        <Car className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-gray-900 mb-2">You're currently offline</h4>
                        <p className="text-gray-600 mb-4">Go online to start receiving trip requests</p>
                        <button
                            onClick={toggleOnlineStatus}
                            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                            Go Online
                        </button>
                    </div>
                ) : tripRequests.length === 0 ? (
                    <div className="text-center py-12">
                        <Navigation className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-gray-900 mb-2">No trip requests</h4>
                        <p className="text-gray-600">You'll see new trip requests here when they come in</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {tripRequests.map((trip) => (
                            <div key={trip.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                            <span className="font-medium text-gray-900">{trip.pickup}</span>
                                        </div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                            <span className="font-medium text-gray-900">{trip.destination}</span>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                {trip.distance}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                {trip.estimatedTime}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-gray-900">₹{trip.fare}</div>
                                        <div className="text-sm text-gray-600">Estimated fare</div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                            <User className="w-5 h-5 text-gray-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{trip.passengerName}</p>
                                            <div className="flex items-center gap-1">
                                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                                <span className="text-sm text-gray-600">{trip.passengerRating}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => handleRejectTrip(trip.id)}
                                            className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                                        >
                                            Decline
                                        </button>
                                        <button
                                            onClick={() => handleAcceptTrip(trip.id)}
                                            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                        >
                                            Accept
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    const renderHistory = () => (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip History</h3>
            <p className="text-gray-600 mb-6">Your completed trips and earnings</p>

            <div className="space-y-4">
                {tripHistory.map((trip) => (
                    <div key={trip.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{trip.pickup} → {trip.destination}</h4>
                            <p className="text-sm text-gray-600">{trip.date} at {trip.time} • Passenger: {trip.passenger}</p>
                            <p className="text-sm text-gray-600">Distance: {trip.distance}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            {trip.rating > 0 ? (
                                <div className="flex text-yellow-400">
                                    {[1, 2, 3, 4, 5].map(i =>
                                        <Star key={i} className={`w-4 h-4 ${i <= trip.rating ? 'fill-current' : ''}`} />
                                    )}
                                </div>
                            ) : (
                                <div className="text-sm text-gray-500">Not rated</div>
                            )}
                            <span className={`px-2 py-1 rounded text-sm ${trip.status === 'Completed'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                {trip.status}
                            </span>
                            <span className="font-semibold text-gray-900">₹{trip.fare}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderEarnings = () => (
        <div className="space-y-6">
            {/* Earnings Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">Today's Earnings</h3>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">₹2,450</div>
                    <div className="text-sm text-green-600">12 trips completed</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">This Week</h3>
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">₹16,840</div>
                    <div className="text-sm text-blue-600">85 trips completed</div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-600 text-sm">This Month</h3>
                        <Target className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">₹68,250</div>
                    <div className="text-sm text-purple-600">Target: ₹75,000</div>
                </div>
            </div>

            {/* Earnings Breakdown */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Earnings Breakdown</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-3">
                            <div>
                                <p className="font-medium text-green-800">Trip Earnings</p>
                                <p className="text-sm text-green-600">Base fare + distance</p>
                            </div>
                        </div>
                        <span className="text-lg font-semibold text-green-800">₹58,400</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-3">
                            <Plus className="w-5 h-5 text-blue-600" />
                            <div>
                                <p className="font-medium text-blue-800">Tips</p>
                                <p className="text-sm text-blue-600">From satisfied passengers</p>
                            </div>
                        </div>
                        <span className="text-lg font-semibold text-blue-800">₹2,850</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-purple-600" />
                            <div>
                                <p className="font-medium text-purple-800">Bonuses</p>
                                <p className="text-sm text-purple-600">Peak hour & incentives</p>
                            </div>
                        </div>
                        <span className="text-lg font-semibold text-purple-800">₹7,000</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                        <div className="flex items-center gap-3">
                            <X className="w-5 h-5 text-red-600" />
                            <div>
                                <p className="font-medium text-red-800">Uber Fee</p>
                                <p className="text-sm text-red-600">Platform commission</p>
                            </div>
                        </div>
                        <span className="text-lg font-semibold text-red-800">-₹13,700</span>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-900">Net Earnings</span>
                        <span className="text-xl font-bold text-gray-900">₹54,550</span>
                    </div>
                </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Information</h3>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                        <CreditCard className="w-6 h-6 text-blue-600" />
                        <div>
                            <p className="font-medium text-gray-900">HDFC Bank Account</p>
                            <p className="text-sm text-gray-600">****5678 • Weekly payout</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold text-gray-900">Next Payout</p>
                        <p className="text-sm text-gray-600">Monday, Jan 22</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderProfile = () => (
        <div className="space-y-6">
            {/* Profile Header */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">Captain Profile</h3>
                        <p className="text-gray-600">Manage your driver information</p>
                    </div>
                    <div className="flex gap-2">
                        {isEditingProfile ? (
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
                        ) : (
                            <button
                                onClick={handleProfileEdit}
                                className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                            >
                                <Edit className="w-4 h-4" />
                                Edit Profile
                            </button>
                        )}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                        >
                            <X className="w-4 h-4" />
                            Logout
                        </button>
                    </div>


                   
                </div>

                {/* Profile Image Section */}
                <div className="flex items-start gap-6 mb-6">
                    <div className="relative">
                        {(isEditingProfile ? tempCaptainProfile.profileImage : captainProfile.profileImage) ? (
                            <img
                                src={isEditingProfile ? tempCaptainProfile.profileImage : captainProfile.profileImage}
                                alt="Profile"
                                className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                            />
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-200">
                                <span className="text-2xl font-bold text-gray-600">
                                    {getInitials(isEditingProfile ? tempCaptainProfile.name : captainProfile.name)}
                                </span>
                            </div>
                        )}

                        {isEditingProfile && (
                            <div className="absolute -bottom-2 -right-2">
                                <div className="relative">
                                    <button
                                        onClick={() => setShowImageOptions(!showImageOptions)}
                                        className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                                    >
                                        <Camera className="w-4 h-4" />
                                    </button>

                                    {showImageOptions && (
                                        <div className="absolute bottom-full right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-32">
                                            <label className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded cursor-pointer">
                                                <Upload className="w-4 h-4 inline mr-2" />
                                                Upload
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                    className="hidden"
                                                />
                                            </label>
                                            {tempCaptainProfile.profileImage && (
                                                <button
                                                    onClick={removeProfileImage}
                                                    className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded"
                                                >
                                                    <X className="w-4 h-4 inline mr-2" />
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex-1">
                        <h4 className="text-xl font-semibold text-gray-900 mb-2">
                            {isEditingProfile ? tempCaptainProfile.name : captainProfile.name}
                        </h4>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                                <span className="font-medium">4.9</span>
                                <span className="text-gray-600 text-sm">(245 trips)</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Shield className="w-5 h-5 text-green-600" />
                                <span className="text-green-600 text-sm font-medium">Verified</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Profile Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                        <h5 className="font-medium text-gray-900 border-b border-gray-200 pb-2">Personal Information</h5>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            {isEditingProfile ? (
                                <input
                                    type="text"
                                    value={tempCaptainProfile.name}
                                    onChange={(e) => handleInputChange('name', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900">{captainProfile.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            {isEditingProfile ? (
                                <input
                                    type="email"
                                    value={tempCaptainProfile.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900 flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-gray-400" />
                                    {captainProfile.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            {isEditingProfile ? (
                                <input
                                    type="tel"
                                    value={tempCaptainProfile.phone}
                                    onChange={(e) => handleInputChange('phone', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900 flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-gray-400" />
                                    {captainProfile.phone}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
                            {isEditingProfile ? (
                                <input
                                    type="text"
                                    value={tempCaptainProfile.emergencyContact}
                                    onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900">{captainProfile.emergencyContact}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                            {isEditingProfile ? (
                                <textarea
                                    value={tempCaptainProfile.address}
                                    onChange={(e) => handleInputChange('address', e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900 flex items-start gap-2">
                                    <MapPinIcon className="w-4 h-4 text-gray-400 mt-1" />
                                    {captainProfile.address}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Vehicle & Document Information */}
                    <div className="space-y-4">
                        <h5 className="font-medium text-gray-900 border-b border-gray-200 pb-2">Vehicle & Documents</h5>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">License Number</label>
                            {isEditingProfile ? (
                                <input
                                    type="text"
                                    value={tempCaptainProfile.licenseNumber}
                                    onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900">{captainProfile.licenseNumber}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Number</label>
                            {isEditingProfile ? (
                                <input
                                    type="text"
                                    value={tempCaptainProfile.vehicleNumber}
                                    onChange={(e) => handleInputChange('vehicleNumber', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900">{captainProfile.vehicleNumber}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Model</label>
                            {isEditingProfile ? (
                                <input
                                    type="text"
                                    value={tempCaptainProfile.vehicleModel}
                                    onChange={(e) => handleInputChange('vehicleModel', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900">{captainProfile.vehicleModel}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Color</label>
                            {isEditingProfile ? (
                                <input
                                    type="text"
                                    value={tempCaptainProfile.vehicleColor}
                                    onChange={(e) => handleInputChange('vehicleColor', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                />
                            ) : (
                                <p className="text-gray-900">{captainProfile.vehicleColor}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Bank Account</label>
                            <p className="text-gray-900 flex items-center gap-2">
                                <CreditCard className="w-4 h-4 text-gray-400" />
                                {captainProfile.bankAccount}
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
                            <p className="text-gray-900 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-gray-400" />
                                {captainProfile.panNumber}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderSettings = () => (
        <div className="space-y-6">
            {/* Notification Settings */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Trip Requests</p>
                            <p className="text-sm text-gray-600">Get notified about new trip requests</p>
                        </div>
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-black transition-colors">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Earnings Updates</p>
                            <p className="text-sm text-gray-600">Daily and weekly earnings summaries</p>
                        </div>
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-black transition-colors">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Promotions</p>
                            <p className="text-sm text-gray-600">Special offers and incentive programs</p>
                        </div>
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                        </button>
                    </div>
                </div>
            </div>

            {/* App Settings */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">App Settings</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Auto Accept Trips</p>
                            <p className="text-sm text-gray-600">Automatically accept trips based on your preferences</p>
                        </div>
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Navigation Voice</p>
                            <p className="text-sm text-gray-600">Turn on voice guidance for navigation</p>
                        </div>
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-black transition-colors">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900">Dark Mode</p>
                            <p className="text-sm text-gray-600">Switch to dark theme</p>
                        </div>
                        <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                            <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Privacy & Security */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy & Security</h3>

                <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="font-medium text-gray-900">Change Password</span>
                        <span className="text-gray-400">→</span>
                    </button>

                    <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="font-medium text-gray-900">Two-Factor Authentication</span>
                        <span className="text-gray-400">→</span>
                    </button>

                    <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="font-medium text-gray-900">Privacy Settings</span>
                        <span className="text-gray-400">→</span>
                    </button>
                </div>
            </div>

            {/* Help & Support */}
            <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Help & Support</h3>

                <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="font-medium text-gray-900">Help Center</span>
                        <span className="text-gray-400">→</span>
                    </button>

                    <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="font-medium text-gray-900">Contact Support</span>
                        <span className="text-gray-400">→</span>
                    </button>

                    <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                        <span className="font-medium text-gray-900">Report an Issue</span>
                        <span className="text-gray-400">→</span>
                    </button>
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return renderDashboard();
            case 'trip-requests':
                return renderTripRequests();
            case 'history':
                return renderHistory();
            case 'Earnings':
                return renderEarnings();
            case 'profile':
                return renderProfile();
            case 'settings':
                return renderSettings();
            default:
                return renderDashboard();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center">
                            <Car className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">Uber Captain</h1>
                            <p className="text-sm text-gray-600">Driver Dashboard</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4">
                    <div className="space-y-2">
                        {sidebarItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${activeTab === item.id
                                        ? 'bg-black text-white'
                                        : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    {item.label}
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        {captainProfile.profileImage ? (
                            <img
                                src={captainProfile.profileImage}
                                alt="Profile"
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-gray-600">
                                    {getInitials(captainProfile.name)}
                                </span>
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                                {captainProfile.name}
                            </p>
                            <p className="text-xs text-gray-600 truncate">
                                {captainProfile.vehicleNumber}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                <div className="p-8">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}