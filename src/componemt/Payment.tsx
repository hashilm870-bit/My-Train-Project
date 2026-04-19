import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Payment = () => {
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 font-sans">

            {/* ✅ Navbar */}
            <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-blue-600">RailBooker</h1>
                <div className="hidden md:flex gap-6">
                    <Link to="/Homepage">Home</Link>
                    <Link to="/About">About</Link>
                    <Link to="/TicketBooking">Ticket Booking</Link>
                    <Link to="/Contact">Contact</Link>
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
                    Complete Your Booking
                </h2>
            </div>

            {/* ✅ Main Section */}
            <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">

                {/* ✅ Left Side */}
                <div className="md:col-span-2 space-y-6">

                    {/* Passenger Details */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold mb-4">
                            Passenger Details
                        </h3>

                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="p-3 border rounded"
                            />
                            <input
                                type="number"
                                placeholder="Age"
                                className="p-3 border rounded"
                            />
                            <select className="p-3 border rounded">
                                <option>Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                            </select>
                            <select className="p-3 border rounded">
                                <option>Berth Preference</option>
                                <option>Lower</option>
                                <option>Middle</option>
                                <option>Upper</option>
                            </select>
                        </div>
                    </div>

                    {/* ✅ Payment Method */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold mb-4">
                            Payment Method
                        </h3>

                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                            <button className="border p-3 rounded hover:bg-blue-100">
                                UPI
                            </button>
                            <button className="border p-3 rounded hover:bg-blue-100">
                                Card
                            </button>
                            <button className="border p-3 rounded hover:bg-blue-100">
                                Wallet
                            </button>
                        </div>

                        <input
                            type="text"
                            placeholder="Enter UPI ID / Card Number"
                            className="w-full p-3 border rounded"
                        />
                    </div>
                </div>

                {/* ✅ Booking Summary */}
                <div className="bg-white p-6 rounded-lg shadow h-fit">
                    <h3 className="text-lg font-semibold mb-4">
                        Booking Summary
                    </h3>

                    <div className="space-y-2 text-sm">
                        <p><strong>Train:</strong> Rajdhani Express</p>
                        <p><strong>Route:</strong> Mumbai → Delhi</p>
                        <p><strong>Date:</strong> 15 Jan 2024</p>
                        <p><strong>Class:</strong> AC 2 Tier</p>
                        <p><strong>Passengers:</strong> 1 Adult</p>
                    </div>

                    <hr className="my-4" />

                    <div className="space-y-2 text-sm">
                        <p className="flex justify-between">
                            <span>Ticket Fare</span>
                            <span>₹1,250</span>
                        </p>
                        <p className="flex justify-between">
                            <span>GST (5%)</span>
                            <span>₹63</span>
                        </p>
                        <p className="flex justify-between">
                            <span>Booking Fee</span>
                            <span>₹20</span>
                        </p>
                    </div>

                    <hr className="my-4" />

                    <p className="flex justify-between font-bold text-blue-600">
                        <span>Total</span>
                        <span>₹1,333</span>
                    </p>
                    <button
                        onClick={() => setPaymentSuccess(true)}
                        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
                    >
                        Confirm & Pay
                    </button>
                </div>
            </div>
            {/* ✅ PAYMENT SUCCESS MODAL */}
            {paymentSuccess && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

                    <div className="bg-white border border-white/20 rounded-3xl w-[90%] md:w-[500px] p-10 text-center relative shadow-2xl">

                        {/* Close Button */}
                        <button
                            onClick={() => setPaymentSuccess(false)}
                            className="absolute top-5 right-5 text-black text-xl"
                        >
                            ✕
                        </button>

                        {/* Green Tick */}
                        <div className="flex justify-center mb-6">
                            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-4xl text-white shadow-lg">
                                ✓
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold mb-4">
                            Payment Successfully
                        </h2>

                        <p className="text-gray-400 mb-6">
                            Your train tickets have been booked successfully.
                        </p>

                        <button
                            onClick={() => {
                                setPaymentSuccess(false);
                                navigate("/generatepdf");
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            Done
                        </button>
                    </div>
                </div>

            )}

            {/* ✅ Footer */}
            <footer className="bg-black text-white py-6 text-center mt-10">
                © 2026 RailBooker. All rights reserved.
            </footer>
        </div>
    );
};

export default Payment;