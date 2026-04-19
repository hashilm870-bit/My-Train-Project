import img from "./img/6.jpg";
import train1 from "./img/1 (7).jpg";
import train2 from "./img/2.jpg";
import train3 from "./img/3.jpg";
import train4 from "./img/4.jpg";
import train5 from "./img/5.jpg";

import { Link } from "react-router-dom";
import { FaTrain } from "react-icons/fa";


const About = () => {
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

            {/* ✅ About Hero */}
            <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-16 px-6 text-center">
                <h2 className="text-4xl font-bold mb-6">About</h2>
                <p className="max-w-4xl mx-auto text-lg">
                    The Train Booking System is a digital platform designed to make railway ticket booking easy, fast, and convenient. It allows users to search for trains based on source, destination, and travel date, and view important details such as train timings and seat availability.
                    With this system, passengers can book tickets online without standing in long queues. It also provides secure payment options like UPI and debit/credit cards, ensuring safe and smooth transactions.
                    The system includes an admin panel to manage trains, schedules, bookings, and users efficiently. This helps maintain accurate data and ensures the system runs smoothly.
                    Overall, the Train Booking System aims to improve the travel experience by saving time, reducing effort, and providing a reliable booking service for everyone.
                </p>
            </section>

            {/* ✅ Why Choose Us */}
            <section className="py-16 px-6 bg-gray-100">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Why Choose RailBooker?
                </h2>

                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {["Instant Booking", "Secure Payment", "Mobile Tickets", "24/7 Support"].map(
                        (item, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-lg shadow text-center"
                            >
                                <h3 className="font-semibold text-lg">{item}</h3>
                                <p className="text-sm text-gray-600 mt-2">
                                    Reliable and fast train booking service.
                                </p>
                            </div>
                        )
                    )}
                </div>
            </section>

            {/* ✅ Our Story */}
            <section className="py-16 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                    <img
                        src={img}
                        alt="story"
                        className="rounded-xl shadow-lg"
                    />
                    <div>
                        <h3 className="text-5xl font-bold text-yellow-500 mb-4">
                            Our Story
                        </h3>
                        <p className="text-1xl text-gray-600">
                            Our journey began with a simple idea — to make train travel easier, faster, and more convenient for everyone. We noticed that many people still struggle with long queues, last-minute confusion, and difficulty in finding the right train.
                            So, we decided to build a smart Train Booking System that solves these problems.
                        </p>
                    </div>
                </div>
            </section>

            {/* ✅ Mission */}
            <section className="py-16 px-6 bg-gray-100 text-center">
                <h3 className="text-2xl font-bold text-yellow-500 mb-6">
                    Our Mission
                </h3>
                <p className="max-w-4xl mx-auto text-gray-600">
                    Our mission is to make train travel simple, fast, and accessible for everyone through a smart and reliable Train Booking System. We aim to reduce the hassle of traditional booking methods by providing an easy-to-use platform where users can search trains, check availability, and book tickets in just a few steps.
                    We are committed to delivering a seamless experience with secure payments, accurate information, and efficient service. Our goal is to save time, improve convenience, and enhance the overall travel experience for passengers.
                </p>
            </section>

            {/* ✅ Gallery */}
            <section className="py-16 px-6">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Our Gallery of Train
                </h2>
                <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">

                    <img
                        src={train1}
                        alt="Train 1"
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                    />

                    <img
                        src={train2}
                        alt="Train 2"
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                    />

                    <img
                        src={train3}
                        alt="Train 3"
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                    />

                    <img
                        src={train4}
                        alt="Train 4"
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                    />

                    <img
                        src={train5}
                        alt="Train 5"
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                    />

                    <img
                        src={img}
                        alt="Train 6"
                        className="w-full h-48 object-cover rounded-lg shadow-md"
                    />

                </div>
            </section>

            {/* ✅ Footer */}
            <footer className="bg-black text-white py-8 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
                    <div>
                        <h3 className="font-bold mb-3">RailBooker</h3>
                        <p className="text-sm">
                            Your trusted partner for hassle-free
                            train ticket booking across the
                            country.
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

export default About;