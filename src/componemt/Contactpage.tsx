import { Link } from "react-router-dom";
import img from "./img/Home.png";
import { FaTrain } from "react-icons/fa";

const Contact = () => {
    return (
        <div className="min-h-screen bg-gray-100 font-sans">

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

            {/* ✅ Header */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold">Contact Us</h2>
            </div>

            {/* ✅ Contact Section */}
            <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">

                {/* ✅ Form */}
                <div>
                    <h3 className="text-3xl font-bold mb-8">Contact Form</h3>

                    <form className="space-y-6">

                        <div className="grid md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                placeholder="Name"
                                className="p-3 border rounded-lg w-full"
                            />
                            <input
                                type="email"
                                placeholder="E-mail"
                                className="p-3 border rounded-lg w-full"
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                placeholder="Phone No"
                                className="p-3 border rounded-lg w-full"
                            />
                            <input
                                type="text"
                                placeholder="Select your Tour"
                                className="p-3 border rounded-lg w-full"
                            />
                        </div>

                        <textarea
                            placeholder="Your Address"
                            className="p-3 border rounded-lg w-full"
                        ></textarea>

                        <button
                            type="submit"
                            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold"
                        >
                            Submit
                        </button>
                    </form>
                </div>

                {/* ✅ Image */}
                <div>
                    <img
                        src={img}
                        alt="Train"
                        className="rounded-xl shadow-lg"
                    />
                </div>

            </div>

            {/* ✅ Footer */}
            <footer className="bg-black text-white py-8 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

                    <div>
                        <h3 className="font-bold mb-3">RailBooker</h3>
                        <p className="text-sm">
                            Your trusted partner for hassle-free train booking.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3">Quick Links</h4>
                        <p className="text-sm">Home</p>
                        <p className="text-sm">About</p>
                        <p className="text-sm">Ticket Booking</p>
                        <p className="text-sm">Contact</p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3">Contact Info</h4>
                        <p className="text-sm">+91 1234 567 890</p>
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

export default Contact;