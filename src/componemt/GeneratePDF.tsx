import { Link } from "react-router-dom";
const GeneratePDF = () => {
    const bookings = [
        {
            id: 1,
            status: "Confirmed",
            pnr: "1234567890",
            train: "Rajdhani Express - 12301",
            from: "New Delhi",
            to: "Mumbai Central",
            date: "15 Jan 2024",
            passengers: "2 Adults",
            seats: "A1, A2",
            amount: "₹2,450",
        },
        {
            id: 2,
            status: "Completed",
            pnr: "9876543210",
            train: "Shatabdi Express - 12002",
            from: "Bangalore",
            to: "Chennai",
            date: "10 Jan 2024",
            passengers: "1 Adult",
            seats: "B12",
            amount: "₹1,200",
        },
    ];

    const handleDownload = () => {
        alert("PDF Downloaded Successfully!");
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans">

            {/* ✅ Navbar */}
            <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600">RailBooker</h1>
                <div className="hidden md:flex gap-6">
                    <Link to="/Homepage">Home</Link>
                    <Link to="/Aboutpage">About</Link>
                    <Link to="/TicketBooking">Ticket Booking</Link>
                    <Link to="/Contactpage">Contact</Link>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-1 border border-blue-500 text-blue-500 rounded">
                        Login
                    </button>
                    <button className="px-4 py-1 bg-yellow-500 text-white rounded">
                        Register
                    </button>
                </div>
            </nav>

            {/* ✅ Header */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-10 text-center">
                <h2 className="text-3xl md:text-4xl font-bold">
                    Ticket Bookings
                </h2>
            </div>

            {/* ✅ Ticket Cards */}
            <div className="max-w-5xl mx-auto p-6 space-y-6">
                {bookings.map((booking) => (
                    <div
                        key={booking.id}
                        className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row md:justify-between gap-6"
                    >
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="px-3 py-1 text-sm bg-green-100 text-green-600 rounded-full">
                                    {booking.status}
                                </span>
                                <span className="text-gray-500 text-sm">
                                    PNR: {booking.pnr}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold mb-2">
                                {booking.train}
                            </h3>

                            <p className="text-sm text-gray-600">
                                {booking.from} → {booking.to}
                            </p>
                            <p className="text-sm text-gray-600">
                                Date: {booking.date}
                            </p>
                            <p className="text-sm text-gray-600">
                                Passengers: {booking.passengers}
                            </p>
                            <p className="text-sm text-gray-600">
                                Seats: {booking.seats}
                            </p>
                        </div>

                        <div className="flex flex-col justify-between items-end">
                            <p className="text-xl font-bold text-blue-600">
                                {booking.amount}
                            </p>

                            <div className="flex gap-3 mt-4">
                                <button
                                    onClick={handleDownload}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                                >
                                    Download Ticket
                                </button>

                                <button className="bg-red-100 text-red-600 px-4 py-2 rounded">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ✅ Footer */}
            <footer className="bg-black text-white py-6 text-center mt-10">
                © 2026 RailBooker. All rights reserved.
            </footer>
        </div>
    );
};

export default GeneratePDF;