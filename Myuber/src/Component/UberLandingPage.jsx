import React, { useState, useEffect } from 'react';
import { ChevronDown, Plus, Minus, Menu, X, MapPin, Clock, Users, Briefcase, Car, Plane, Package, Home, Search, User, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function UberLandingPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [expandedFaq, setExpandedFaq] = useState(null);
    const [pickupLocation, setPickupLocation] = useState('');
    const [destination, setDestination] = useState('');
    const [selectedOption, setSelectedOption] = useState("ride");
    const [activeNavItem, setActiveNavItem] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const [modalType, setModalType] = useState('login');
    const [showModal, setShowModal] = useState(false);
    const [userType, setUserType] = useState('customer');
    const navigate = useNavigate();

    // Login states
    const [email, SetEmail] = useState("");
    const [password, setPassword] = useState("");

    // const handleLogin = async () => {
    //     try {
    //         const res = await axios.post(
    //             `http://localhost:4000/api/auth/login/${userType}`,
    //             { email, password }
    //         );
    //         localStorage.setItem("token", res.data.token);
    //         alert("Login Successful");
    //         navigate(userType === 'customer' ? '/CustomerDashboard' : '/UberCaptainDashboard');
    //         setShowModal(false);
    //     } catch (err) {
    //         alert(err.response?.data?.message || "Login failed");
    //     }
    // };

    // Register states
    const handleLogin = async () => {
        try {
            const endpoint = userType === 'customer'
                ? 'http://localhost:4000/user/login'
                : 'http://localhost:4000/captain/login';

            const res = await axios.post(endpoint, { email, password });

            localStorage.setItem("token", res.data.token);
            alert("Login Successful");
            navigate(userType === 'customer' ? '/CustomerDashboard' : '/UberCaptainDashboard');
            setShowModal(false);
        } catch (err) {
            alert(err.response?.data?.message || "Login failed");
        }
    };

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [registerEmail, setRegisterEmail] = useState('');
    const [registerPassword, setRegisterPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [vehicleType, setVehicleType] = useState('');
    const [plate, setPlate] = useState('');
    const [licenseNumber, setLicenseNumber] = useState('');
    const [color, setColor] = useState('');
    const [capacity, setCapacity] = useState('');

    const handleRegister = async () => {
        if (registerPassword !== confirmPassword) {
            return alert("Passwords do not match");
        }

        try {
            let payload;
            let endpoint;

            if (userType === 'customer') {
                endpoint = 'http://localhost:4000/user/register';
                payload = {
                    fullname: `${firstName} ${lastName}`,
                    email: registerEmail,
                    password: registerPassword,
                    phoneNumber
                };
            } else {
                endpoint = 'http://localhost:4000/captain/register';
                payload = {
                    fullname: {
                        firstname: firstName,
                        lastname: lastName
                    },
                    email: registerEmail,
                    password: registerPassword,
                    vehicle: {
                        color,
                        plate,
                        capacity: Number(capacity),
                        vehicleType: vehicleType
                    },
                    licenseNumber
                };
            }

            const res = await axios.post(endpoint, payload);
            alert("Registration successful. Please login.");
            setModalType('login');
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Registration failed");
        }
    };




    const toggleFaq = (index) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    const faqs = [
        "Can I book a taxi from Gatwick to central London?",
        "How much does a taxi from Gatwick cost?",
        "Can I request a taxi with child seats via the booking platform?",
        "How can I find a taxi receipt?",
        "Is there a flat rate taxi option for a journey?"
    ];
    const suggestions = [
        {
            title: "Intercity",
            description: "Get convenient, affordable outstation cabs anytime at your door.",
        },
        {
            title: "Reserve",
            description: "Reserve your ride in advance so you can relax on the day of your trip.",
            image: "/src/Component/Gallery/suggest2.png",
        },
        {
            title: "Ride",
            description: "Go anywhere with Uber. Request a ride, hop in, and go.",
            image: "/src/Component/Gallery/suggest3.png",
        },
    ];
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <header className="bg-black text-white px-4 py-3">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <div className="text-2xl font-bold">Uber</div>
                        <nav className="hidden md:flex space-x-6">
                            <a onClick={() => {
                                setActiveNavItem('account');
                                setModalType('signup');
                                setUserType('customer');
                                setShowModal(true);
                            }} href="#" className="hover:text-gray-300">Ride</a>
                            <a onClick={() => {
                                setActiveNavItem('account');
                                setModalType('signup');
                                setUserType('customer');
                                setShowModal(true);
                            }} href="#" className="hover:text-gray-300">Drive</a>
                            <a onClick={() => {
                                setActiveNavItem('account');
                                setModalType('signup');
                                setUserType('customer');
                                setShowModal(true);
                            }} href="#" className="hover:text-gray-300">Business</a>
                            <a onClick={() => {
                                setActiveNavItem('account');
                                setModalType('signup');
                                setUserType('customer');
                                setShowModal(true);
                            }} href="#" className="hover:text-gray-300">More</a>
                        </nav>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="hidden md:flex items-center bg-white text-black px-4 py-2 rounded-full">
                            <MapPin className="w-4 h-4 mr-2" />
                            <span className="text-sm">London</span>
                        </div>
                        <button className="hidden md:block text-sm hover:text-gray-300">Help</button>

                        <button
                            onClick={() => {
                                setActiveNavItem('account');
                                setModalType('login');
                                setUserType('customer');
                                setShowModal(true);
                            }}
                            className="hidden md:block text-sm hover:text-gray-300"
                        >
                            Log in
                        </button>

                        <button
                            onClick={() => {
                                setActiveNavItem('account');
                                setModalType('signup');
                                setUserType('customer');
                                setShowModal(true);
                            }}
                            className="hidden md:block text-sm hover:text-gray-300"
                        >
                            Sign up
                        </button>

                        <button
                            onClick={() => {
                                setActiveNavItem('account');
                                setModalType('signup');
                                setUserType('customer');
                                setShowModal(true);
                            }}
                            className="flex items-center space-x-1 md:hidden text-sm hover:text-gray-300"
                        >
                            <User className="w-5 h-5" />
                            <span>Sign Up</span>
                        </button>


                    </div>
                </div>

            </header>

            <section className="bg-gray-50 px-4 py-12 lg:py-16">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div>
                            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
                                Request a {selectedOption === "ride" ? "ride" : "package"} for now or later
                            </h1>

                            {/* Booking Form */}
                            <div className="bg-white rounded-lg shadow-lg p-6">
                                <div className="flex mb-4">
                                    <button
                                        onClick={() => setSelectedOption("ride")}
                                        className={`flex items-center px-4 py-2 rounded-full text-sm mr-4 ${selectedOption === "ride"
                                            ? "bg-black text-white"
                                            : "text-gray-600"
                                            }`}
                                    >
                                        <Car className="w-4 h-4 mr-2" />
                                        Ride
                                    </button>
                                    <button
                                        onClick={() => setSelectedOption("package")}
                                        className={`flex items-center px-4 py-2 rounded-full text-sm ${selectedOption === "package"
                                            ? "bg-black text-white"
                                            : "text-gray-600"
                                            }`}
                                    >
                                        <Package className="w-4 h-4 mr-2" />
                                        Package
                                    </button>
                                </div>

                                {/* Shared UI with Conditional Content */}
                                <div className="space-y-4">
                                    <div className="flex items-center">
                                        <div className="w-3 h-3 bg-gray-400 rounded-full mr-4"></div>
                                        <input
                                            type="text"
                                            placeholder={
                                                selectedOption === "ride"
                                                    ? "Pickup location"
                                                    : "Package pickup address"
                                            }
                                            value={pickupLocation}
                                            onChange={(e) => setPickupLocation(e.target.value)}
                                            className="flex-1 p-2 border-b border-gray-300 focus:border-black outline-none"
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <div className="w-3 h-3 bg-black rounded-sm mr-4"></div>
                                        <input
                                            type="text"
                                            placeholder={
                                                selectedOption === "ride"
                                                    ? "Destination"
                                                    : "Package delivery address"
                                            }
                                            value={destination}
                                            onChange={(e) => setDestination(e.target.value)}
                                            className="flex-1 p-2 border-b border-gray-300 focus:border-black outline-none"
                                        />
                                    </div>

                                    {selectedOption === "package" && (
                                        <div>
                                            <textarea
                                                placeholder="Package details (optional)"
                                                className="w-full p-2 border-b border-gray-300 focus:border-black outline-none resize-none"
                                                rows={2}
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="flex mt-6 space-x-4">
                                    <button onClick={() => {
                                        setActiveNavItem('account');
                                        setModalType('signup');
                                        setUserType('customer');
                                        setShowModal(true);
                                    }} className="flex-1 bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                                        See prices
                                    </button>
                                    <button className="px-4 py-3 text-gray-600 hover:text-black transition-colors">
                                        Schedule for later
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Image/Visual */}
                        <div className="relative w-full max-w-4xl mx-auto">
                            <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-lg overflow-hidden aspect-[4/3]">
                                <div className="absolute inset-0 bg-[url('/src/Component/Gallery/uber2.gif')] bg-cover bg-center bg-opacity-20"></div>
                                <div className="absolute bottom-6 left-6 text-white">
                                    <div className="w-12 h-12 bg-[url('/src/Component/Gallery/uber1.webp')] bg-cover bg-center rounded-lg mb-4"></div>
                                    <h3 className="text-lg font-semibold">Go anywhere</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="py-12 px-4 max-w-7xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-8">Suggestions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {suggestions.map((item, index) => (
                        <div
                            key={index}
                            className="bg-gray-100 rounded-xl p-6 flex flex-col justify-between"
                        >
                            <div>
                                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                <p className="text-gray-700 text-sm mb-6">{item.description}</p>
                            </div>
                            <div className="flex items-center justify-between">
                                <button className="bg-white px-4 py-2 rounded-full text-sm font-medium shadow">
                                    Details
                                </button>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-20 h-auto object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-gray-50 px-4 py-12">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Plan for later</h2>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                Get your ride right with Uber Reserve
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Reserve your ride in advance so you can relax on the day of your trip.
                            </p>
                            <button className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                                Reserve now
                            </button>
                        </div>
                        <div className="relative">
                            <div className="bg-[url('/src/Component/Gallery/uber1.webp')]
 bg-cover bg-center rounded-lg overflow-hidden aspect-[4/3] flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-white bg-opacity-80 rounded-full mx-auto mb-4 flex items-center justify-center border border-white shadow-lg">
                                        <Clock className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <p className="text-white font-medium">Schedule in advance</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="px-4 py-12">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">

                    {/* Left - Image */}
                    <div className="w-full">
                        <img
                            alt="Go Get 2025"
                            className="w-full h-auto rounded-lg"
                        />
                    </div>

                    {/* Right - Content */}
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Our annual product <br className="hidden md:block" />
                            showcase is here
                        </h2>
                        <p className="text-gray-700 text-base md:text-lg mb-6">
                            Catch up on everything unveiled at Go—Get 2025. Check out what’s
                            coming, plus new ways to move, eat, and save—made for every day.
                        </p>
                        <button className="bg-black text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-gray-800 transition">
                            Discover what’s new
                        </button>
                    </div>

                </div>
            </section>



            <div className="px-4 max-w-7xl mx-auto md:px-16 py-12 space-y-16">
                {/* Group Ride Section */}
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <img
                        src="/src/Component/Gallery/uber4.webp"
                        alt="Group Ride UI"
                        className="w-full max-w-md rounded shadow-md"
                    />
                    <div className="text-center lg:text-left max-w-xl">
                        <h2 className="text-3xl font-bold mb-4">Ride with friends seamlessly</h2>
                        <p className="text-gray-700 mb-4">
                            Riding with friends just got easier: set up a group ride in the
                            Uber app, invite your friends, and arrive at your destination.
                            Friends who ride together save together.
                        </p>
                        <a
                            href="#"
                            className="text-blue-600 hover:underline font-medium"
                        >
                            Learn more
                        </a>
                    </div>
                </div>

                {/* Travel Options Section */}
                <div>
                    <h2 className="text-3xl font-bold text-center mb-12">
                        Use the Uber app to help you travel your way
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Ride Options */}
                        <div className="text-center space-y-4">
                            <img
                                src="/src/Component/Gallery/uber5.webp"
                                alt="Ride Options"
                                className="w-full h-48 object-cover rounded"
                            />
                            <div>
                                <h3 className="font-semibold text-lg">Ride Options</h3>
                                <p className="text-gray-700 text-sm">
                                    There’s more than one way to move with Uber, no matter where
                                    you are or where you’re headed next.
                                </p>
                                <button className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-900">
                                    Search ride options
                                </button>
                            </div>
                        </div>

                        {/* Airports */}
                        <div className="text-center space-y-4">
                            <img
                                src="/src/Component/Gallery/uber6.webp"
                                alt="Airports"
                                className="w-full h-48 object-cover rounded"
                            />
                            <div>
                                <h3 className="font-semibold text-lg">700+ airports</h3>
                                <p className="text-gray-700 text-sm">
                                    You can request a ride to and from most major airports. Schedule
                                    a ride to the airport for one less thing to worry about.
                                </p>
                                <button className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-900">
                                    Search airports
                                </button>
                            </div>
                        </div>

                        {/* Cities */}
                        <div className="text-center space-y-4">
                            <img
                                src="/src/Component/Gallery/uber7.webp"
                                alt="Cities"
                                className="w-full h-48 object-cover rounded"
                            />
                            <div>
                                <h3 className="font-semibold text-lg">10,000+ cities</h3>
                                <p className="text-gray-700 text-sm">
                                    The app is available in thousands of cities worldwide, so you
                                    can request a ride even when you’re far from home.
                                </p>
                                <button className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-900">
                                    Search cities
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <section className="bg-black text-white px-4 py-12">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Looking for business solutions?</h2>
                            <p className="text-gray-300 mb-6">
                                Get connected about how companies strategise with us to create a seamless employee transport experience.
                            </p>
                            <ul className="space-y-2 mb-8">
                                <li className="flex items-center">
                                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                    <span className="text-gray-300">Cost savings</span>
                                </li>
                                <li className="flex items-center">
                                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                    <span className="text-gray-300">Employee safety</span>
                                </li>
                                <li className="flex items-center">
                                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                    <span className="text-gray-300">Easy expense</span>
                                </li>
                            </ul>
                            <button className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                                Get started
                            </button>
                        </div>
                        <div className="bg-[url('/src/Component/Gallery/uber8.webp')] bg-no-repeat  from-orange-400 to-red-500 rounded-lg aspect-[4/3] flex items-center justify-center">
                            <Briefcase className="w-16 h-16 text-white opacity-80" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently asked questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg">
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50"
                                >
                                    <span className="font-medium text-gray-900">{faq}</span>
                                    {expandedFaq === index ? (
                                        <Minus className="w-5 h-5 text-gray-600" />
                                    ) : (
                                        <Plus className="w-5 h-5 text-gray-600" />
                                    )}
                                </button>
                                {expandedFaq === index && (
                                    <div className="px-4 pb-4 text-gray-600">
                                        <p>This is a sample answer for the FAQ question. In a real implementation, you would have specific answers for each question.</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <div className="bg-gray-100 text-black">
                {/* Top Promo Section */}
                <div className="max-w-6xl mx-auto py-12 px-4 grid md:grid-cols-2 gap-8">
                    {/* Download App */}
                    <div className="bg-white p-6 shadow rounded-lg flex items-center gap-4">
                        <img src='https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_2304,w_2304/v1690807720/assets/a5/9986ad-0d9f-4396-8539-389bce97f579/original/Final-Download-Uber-App.png'
                            alt="QR Code"
                            className="w-24 h-24"
                        />
                        <div>
                            <p className="font-semibold">Download the Uber app</p>
                            <p className="text-sm text-gray-600">Scan to download</p>
                        </div>
                    </div>

                    {/* Sign up to ride */}
                    <div className="bg-white p-6 shadow rounded-lg flex items-center gap-4 justify-center">
                        <img src='https://www.uber-assets.com/image/upload/q_auto:eco,c_fill,h_2304,w_2304/v1690810558/assets/e2/4f1914-1e23-4896-ad77-22e88c37c2f9/original/Rider-App-Icon_iOS.svg'
                            alt="Uber"
                            className="w-16 h-16"
                        />
                        <p className="text-lg font-semibold">Sign up to ride</p>
                    </div>
                </div>

                {/* Legal / Offer Info */}
                <div className="max-w-5xl mx-auto px-4 text-xs text-gray-600 space-y-2 py-4">
                    <p>
                        Join the millions of riders who trust Uber for their everyday travel needs...
                    </p>
                    <p>Uber reserves the right to alter, suspend or withdraw...</p>
                    <p className="text-[10px]">
                        Certain requirements and features vary by country, region, and city.
                    </p>
                </div>

            </div>
            <section className="bg-gray-50 px-4 py-12">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8">Do more in the app</h2>
                    <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8">
                        <div className="w-32 h-32 bg-black rounded-lg flex items-center justify-center">
                            <div className="grid grid-cols-4 gap-1">
                                {Array.from({ length: 16 }).map((_, i) => (
                                    <div key={i} className={`w-2 h-2 rounded-sm ${i % 2 === 0 ? 'bg-white' : 'bg-gray-600'}`}></div>
                                ))}
                            </div>
                        </div>
                        <div className="text-left">
                            <h3 className="font-semibold text-gray-900 mb-2">Download the Uber app</h3>
                            <p className="text-gray-600 mb-4">Scan to download</p>
                            <div className="flex items-center space-x-4">
                                <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center">
                                    <span className="font-bold text-lg mr-2">Uber</span>
                                    <span className="text-sm">Sign up to ride</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* Modal Triggered Content */}
            {showModal && (
                <>
                    <div className="fixed inset-0 backdrop-blur-sm bg-transparent z-40" onClick={() => setShowModal(false)} />

                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-lg w-full max-w-md p-6 relative max-h-[90vh] overflow-y-auto shadow-lg">
                            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                                <X className="w-6 h-6" />
                            </button>

                            <div className="mb-6">
                                <h2 className="text-2xl font-bold mb-4">{modalType === 'login' ? 'Login' : 'Sign Up'}</h2>

                                <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
                                    <button
                                        onClick={() => setUserType('customer')}
                                        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${userType === 'customer' ? 'bg-white text-black shadow-sm' : 'text-gray-600 hover:text-black'}`}
                                    >
                                        <User className="w-4 h-4 inline mr-1" />
                                        Customer
                                    </button>
                                    <button
                                        onClick={() => setUserType('captain')}
                                        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${userType === 'captain' ? 'bg-white text-black shadow-sm' : 'text-gray-600 hover:text-black'}`}
                                    >
                                        <Car className="w-4 h-4 inline mr-1" />
                                        Captain
                                    </button>
                                </div>
                            </div>

                            {modalType === 'login' && (
                                <form className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => SetEmail(e.target.value)}
                                            placeholder="Enter your email"
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleLogin}
                                        className={`w-full py-3 rounded-lg font-medium text-white ${userType === 'customer' ? 'bg-black hover:bg-gray-800' : 'bg-green-600 hover:bg-green-700'}`}
                                    >
                                        Login as {userType === 'customer' ? 'Customer' : 'Captain'}
                                    </button>

                                    <div className="text-center">
                                        <button type="button" className="text-sm text-blue-600 hover:underline">
                                            Forgot Password?
                                        </button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'register' && (
                                <form className="space-y-4">
                                    <div className="flex space-x-2">
                                        <input
                                            type="text"
                                            placeholder="First name"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            className="w-1/2 p-3 border border-gray-300 rounded-lg"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Last name"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            className="w-1/2 p-3 border border-gray-300 rounded-lg"
                                        />
                                    </div>

                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            value={registerEmail}
                                            onChange={(e) => setRegisterEmail(e.target.value)}
                                            className="w-full p-3 border border-gray-300 rounded-lg"
                                        />
                                    </div>

                                    <div>
                                        <input
                                            type="tel"
                                            placeholder="Enter your phone number"
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            className="w-full p-3 border border-gray-300 rounded-lg"
                                        />
                                    </div>

                                    {userType === 'captain' && (
                                        <>
                                            <div>
                                                <select
                                                    value={vehicleType}
                                                    onChange={(e) => setVehicleType(e.target.value)}
                                                    className="w-full p-3 border border-gray-300 rounded-lg"
                                                >
                                                    <option value="">Select vehicle type</option>
                                                    <option value="car">Car</option>
                                                    <option value="motorcycle">Motorcycle</option>
                                                    <option value="auto">Auto Rickshaw</option>
                                                    <option value="bicycle">Bicycle</option>
                                                </select>
                                            </div>
                                            <div>
                                                <input
                                                    type="text"
                                                    placeholder="Enter vehicle registration number"
                                                    value={plate}
                                                    onChange={(e) => setPlate(e.target.value)}
                                                    className="w-full p-3 border border-gray-300 rounded-lg"
                                                />
                                            </div>
                                            <div>
                                                <input
                                                    type="text"
                                                    placeholder="Enter driving license number"
                                                    value={licenseNumber}
                                                    onChange={(e) => setLicenseNumber(e.target.value)}
                                                    className="w-full p-3 border border-gray-300 rounded-lg"
                                                />
                                            </div>
                                            <div>
                                                <input
                                                    type="text"
                                                    placeholder="Vehicle color"
                                                    value={color}
                                                    onChange={(e) => setColor(e.target.value)}
                                                    className="w-full p-3 border border-gray-300 rounded-lg"
                                                />
                                            </div>
                                            <div>
                                                <input
                                                    type="number"
                                                    placeholder="Vehicle capacity"
                                                    value={capacity}
                                                    onChange={(e) => setCapacity(e.target.value)}
                                                    className="w-full p-3 border border-gray-300 rounded-lg"
                                                />
                                            </div>
                                        </>
                                    )}

                                    <div>
                                        <input
                                            type="password"
                                            placeholder="Create a password"
                                            value={registerPassword}
                                            onChange={(e) => setRegisterPassword(e.target.value)}
                                            className="w-full p-3 border border-gray-300 rounded-lg"
                                        />
                                    </div>

                                    <div>
                                        <input
                                            type="password"
                                            placeholder="Confirm your password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="w-full p-3 border border-gray-300 rounded-lg"
                                        />
                                    </div>

                                    <div className="flex items-start space-x-2">
                                        <input type="checkbox" id="terms" className="mt-1" />
                                        <label htmlFor="terms" className="text-sm text-gray-600">
                                            I agree to the <span className="text-blue-600 hover:underline cursor-pointer">Terms & Conditions</span> and <span className="text-blue-600 hover:underline cursor-pointer">Privacy Policy</span>
                                        </label>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleRegister}
                                        className={`w-full py-3 rounded-lg font-medium text-white ${userType === 'customer' ? 'bg-black hover:bg-gray-800' : 'bg-green-600 hover:bg-green-700'}`}
                                    >
                                        Sign up as {userType === 'customer' ? 'Customer' : 'Captain'}
                                    </button>
                                </form>
                            )}

                            <div className="mt-6 text-center">
                                <p className="text-sm text-gray-600">
                                    {modalType === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
                                    <button
                                        onClick={() => setModalType(modalType === 'login' ? 'register' : 'login')}
                                        className="text-blue-600 font-medium hover:underline"
                                    >
                                        {modalType === 'login' ? 'Sign up' : 'Login'}
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>
                </>
            )}

            <footer className="hidden md:block bg-black text-white px-4 py-12">

                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h3 className="font-semibold mb-4">Uber</h3>
                            <ul className="space-y-2 text-sm text-gray-300">
                                <li><a href="#" className="hover:text-white">About us</a></li>
                                <li><a href="#" className="hover:text-white">Our offerings</a></li>
                                <li><a href="#" className="hover:text-white">Newsroom</a></li>
                                <li><a href="#" className="hover:text-white">Investors</a></li>
                                <li><a href="#" className="hover:text-white">Blog</a></li>
                                <li><a href="#" className="hover:text-white">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">Products</h3>
                            <ul className="space-y-2 text-sm text-gray-300">
                                <li><a href="#" className="hover:text-white">Ride</a></li>
                                <li><a href="#" className="hover:text-white">Drive</a></li>
                                <li><a href="#" className="hover:text-white">Deliver</a></li>
                                <li><a href="#" className="hover:text-white">Eat</a></li>
                                <li><a href="#" className="hover:text-white">Uber for Business</a></li>
                                <li><a href="#" className="hover:text-white">Uber Freight</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">Global citizenship</h3>
                            <ul className="space-y-2 text-sm text-gray-300">
                                <li><a href="#" className="hover:text-white">Safety</a></li>
                                <li><a href="#" className="hover:text-white">Diversity</a></li>
                                <li><a href="#" className="hover:text-white">Transparency</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">Travel</h3>
                            <ul className="space-y-2 text-sm text-gray-300">
                                <li><a href="#" className="hover:text-white">Reserve</a></li>
                                <li><a href="#" className="hover:text-white">Cities</a></li>
                                <li><a href="#" className="hover:text-white">Airports</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="flex space-x-4 mb-4 md:mb-0">
                                <span className="text-sm text-gray-300">© 2024 Uber Technologies Inc.</span>
                            </div>
                            <div className="flex space-x-6 text-sm text-gray-300">
                                <a href="#" className="hover:text-white">Privacy</a>
                                <a href="#" className="hover:text-white">Accessibility</a>
                                <a href="#" className="hover:text-white">Terms</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            <div className={`fixed bottom-0 left-0 right-0 border-t border-gray-200 block md:hidden transition-colors duration-300 
                ${scrolled ? 'bg-black' : 'bg-white'}`}>

                <div className="grid grid-cols-5 py-2">
                    {/* Home/Book Ride */}
                    <button
                        onClick={() => {
                            setActiveNavItem('home');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`flex flex-col items-center py-2 px-1 ${activeNavItem === 'home' ? 'text-gray-500' : 'text-gray-500'
                            }`}
                    >
                        <Home className="w-5 h-5" />
                        <span className="text-xs mt-1">Home</span>
                    </button>

                    {/* Services */}
                    <button
                        onClick={() => {
                            setActiveNavItem('services');
                            document.querySelector('#suggestions')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`flex flex-col items-center py-2 px-1 ${activeNavItem === 'services' ? 'text-white' : 'text-gray-500'
                            }`}
                    >
                        <Search className="w-5 h-5" />
                        <span className="text-xs mt-1">Services</span>
                    </button>

                    {/* Book Ride (Main CTA) */}
                    <button
                        onClick={() => {
                            setActiveNavItem('book');
                            // Focus on booking form
                            document.querySelector('input[placeholder*="Pickup"]')?.focus();
                        }}
                        className={`flex flex-col items-center py-2 px-1 relative ${activeNavItem === 'book' ? 'text-white' : 'text-gray-500'
                            }`}
                    >
                        <div className="relative">
                            <Car className="w-6 h-6" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-xs mt-1 font-medium">Book</span>
                    </button>

                    {/* Activity/Trips */}
                    <button
                        onClick={() => {
                            setActiveNavItem('activity');
                            // You can show a trips/activity modal here
                            alert('Your trips and activity will be shown here');
                        }}
                        className={`flex flex-col items-center py-2 px-1 ${activeNavItem === 'activity' ? 'text-white' : 'text-gray-500'
                            }`}
                    >
                        <Clock className="w-5 h-5" />
                        <span className="text-xs mt-1">Activity</span>
                    </button>

                    {/* Account */}
                    <button
                        onClick={() => {
                            setActiveNavItem('account');
                            setModalType('login');
                            setUserType('customer');
                            setShowModal(true);
                        }}
                        className={`flex flex-col items-center py-2 px-1 ${activeNavItem === 'account' ? 'text-white' : 'text-gray-500'
                            }`}
                    >
                        <User className="w-5 h-5" />
                        <span className="text-xs mt-1">Account</span>
                    </button>
                </div>
            </div>
        </div>

    );
}