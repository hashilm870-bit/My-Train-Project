import homeImg from "./img/home.png";
import newDelhi from "./img/newdelhi.jpg.jpg";
import chennai from "./img/chennai.jpg.jpg";
import mumbai from "./img/mumbai.jpg.jpg";
import darjeeling from "./img/darjeeling.jpg.jpg";
import ooty from "./img/ooty.jpg.jpg";
import tvm from "./img/tvm.jpg.jpg";

import { Link } from "react-router-dom";
import { FaTrain, FaUserShield, FaClock, FaTicketAlt } from "react-icons/fa";
import { MdPayment } from "react-icons/md";

const Home = () => {

    const places = [
        { name: "New Delhi", image: newDelhi },
        { name: "Chennai", image: chennai },
        { name: "Mumbai", image: mumbai },
        { name: "Darjeeling", image: darjeeling },
        { name: "Ooty", image: ooty },
        { name: "TVM", image: tvm },
    ];

    const features = [
        { icon: <FaTicketAlt size={28} />, text: "Easy Booking" },
        { icon: <MdPayment size={28} />, text: "Secure Payments" },
        { icon: <FaClock size={28} />, text: "24/7 Support" },
        { icon: <FaTrain size={28} />, text: "Real-time Status" },
        { icon: <FaUserShield size={28} />, text: "Instant Confirmation" },
    ];

    return (
        <div className="font-sans">

            {/* ✅ Navbar */}
            <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
                    <FaTrain /> RailBooker
                </h1>

                <div className="hidden md:flex gap-6">
                    <Link to="/Homepage">Home</Link>
                    <Link to="/Aboutpage">About</Link>
                    <Link to="/TicketBooking">Ticket Booking</Link>
                    <Link to="/Contactpage">Contact</Link>
                </div>

                <div className="flex gap-3">
                    <Link to="/Login" className="px-4 py-1 border border-blue-500 text-blue-500 rounded">
                        Login
                    </Link>
                    <Link to="/Register" className="px-4 py-1 bg-yellow-500 text-white rounded">
                        Register
                    </Link>
                </div>
            </nav>

            {/* ✅ Hero Section */}
            <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-16 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-4">
                            Book Your Train Journey with Ease
                        </h2>
                        <p className="mb-6">
                            Fast, reliable, and convenient train booking system.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/Ticketbooking" className="bg-yellow-500 px-6 py-2 rounded">
                                Book Now
                            </Link>
                            <button className="border border-white px-6 py-2 rounded">
                                View Schedule
                            </button>
                        </div>
                    </div>

                    <img
                        src={homeImg}
                        alt="Train"
                        className="rounded-xl shadow-lg"
                    />
                </div>
            </section>

            {/* ✅ Top Travel Adventures */}
            <section className="py-16 px-6 bg-gray-100">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Top Travel Adventures
                </h2>

                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {places.map((place, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
                        >
                            <img
                                src={place.image}
                                alt={place.name}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4">
                                <h3 className="font-semibold text-lg">{place.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ✅ Why Choose Us */}
            <section className="py-16 px-6">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Why Choose Us
                </h2>

                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="bg-gray-100 p-6 rounded-lg shadow text-center flex flex-col items-center hover:shadow-lg transition"
                        >
                            <div className="text-blue-600 mb-3">{item.icon}</div>
                            <h3 className="font-semibold text-lg">{item.text}</h3>
                            <p className="text-sm text-gray-600 mt-2">
                                Simple and reliable service for your journey.
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ✅ Reviews */}
            <section className="py-16 px-6 bg-gray-100">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Customer Reviews
                </h2>

                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
                    {["Aman", "Priya", "Rajesh"].map((name, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-lg shadow text-center"
                        >
                            <p className="text-yellow-500 text-lg">★★★★★</p>
                            <p className="mt-4 text-gray-600">
                                Great booking experience. Very smooth and easy.
                            </p>
                            <h4 className="mt-4 font-semibold">{name}</h4>
                        </div>
                    ))}
                </div>
            </section>

            {/* ✅ Footer */}
            <footer className="bg-black text-white py-8 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
                    <div>
                        <h3 className="font-bold mb-3">RailBooker</h3>
                        <p className="text-sm">
                            Your trusted partner for hassle-free train booking.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3">Quick Links</h4>
                        <p className="text-sm">Book Tickets</p>
                        <p className="text-sm">Train Status</p>
                        <p className="text-sm">Fare Enquiry</p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3">Support</h4>
                        <p className="text-sm">Help Center</p>
                        <p className="text-sm">Privacy Policy</p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3">Contact</h4>
                        <p className="text-sm">support@railbooker.com</p>
                        <p className="text-sm">New Delhi, India</p>
                    </div>
                </div>

                <p className="text-center text-sm mt-6">
                    © 2026 RailBooker. All rights reserved.
                </p>
            </footer>

        </div>
    );
};

export default Home;