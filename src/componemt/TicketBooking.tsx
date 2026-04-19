import { Link, useNavigate } from "react-router-dom";
import { FaTrain } from "react-icons/fa";

const TicketBooking = () => {
    const navigate = useNavigate();

    const trains = [
        {
            name: "Rajdhani Express",
            number: "12301",
            departure: "Mumbai - 06:00 AM",
            arrival: "Delhi - 08:30 PM",
            duration: "14h 30m",
            price: "₹1,250",
        },
        {
            name: "Shatabdi Express",
            number: "12002",
            departure: "Mumbai - 07:15 AM",
            arrival: "Delhi - 11:45 PM",
            duration: "16h 30m",
            price: "₹950",
        },
    ];

    return (
        <div className="font-sans min-h-screen bg-gray-100">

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

            {/* ✅ Search Section */}
            <section className="bg-gradient-to-r from-blue-700 to-blue-500 py-16 px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10">
                    Search & Book Trains
                </h2>

                <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-gray-200">

                    <div className="grid md:grid-cols-4 gap-6">

                        <div>
                            <label className="text-sm font-medium text-gray-600">
                                From Station
                            </label>
                            <input
                                type="text"
                                placeholder="Enter source"
                                className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-600">
                                To Station
                            </label>
                            <input
                                type="text"
                                placeholder="Enter destination"
                                className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-600">
                                Travel Date
                            </label>
                            <input
                                type="date"
                                className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-600">
                                Class
                            </label>
                            <select
                                className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option>Select Class</option>
                                <option>AC 1 Tier</option>
                                <option>AC 2 Tier</option>
                                <option>Sleeper</option>
                            </select>
                        </div>

                    </div>

                    <div className="text-center mt-8">
                        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-lg font-semibold">
                            Search Trains
                        </button>
                    </div>

                </div>
            </section>

            {/* ✅ Train Results */}
            <section className="max-w-6xl mx-auto py-10 px-4 space-y-6">
                {trains.map((train, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border border-gray-200"
                    >
                        <div>
                            <h3 className="text-lg font-bold">{train.name}</h3>
                            <p className="text-gray-500 text-sm">
                                Train #{train.number}
                            </p>

                            <div className="mt-4 grid sm:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <p className="font-semibold">Departure</p>
                                    <p>{train.departure}</p>
                                </div>
                                <div>
                                    <p className="font-semibold">Arrival</p>
                                    <p>{train.arrival}</p>
                                </div>
                                <div>
                                    <p className="font-semibold">Duration</p>
                                    <p>{train.duration}</p>
                                </div>
                            </div>
                        </div>

                        <div className="text-center md:text-right">
                            <p className="text-blue-600 text-xl font-bold">
                                {train.price}
                            </p>

                            <button
                                onClick={() => navigate("/payment")}
                                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                            >
                                Book Now
                            </button>
                        </div>
                    </div>
                ))}
            </section>

            {/* ✅ Footer */}
            <footer className="bg-black text-white py-8 px-6 mt-10">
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
                        <p className="text-sm">Contact</p>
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

export default TicketBooking;