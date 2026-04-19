import img from "./img/Login.jpg"
import { Link } from "react-router-dom";
const Register = () => {
    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
            style={{
                backgroundImage: `url(${img})`,
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col lg:flex-row items-center justify-between gap-10">

                {/* Left Text */}
                <div className="text-white text-center lg:text-left">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                        Welcome to RailBooker
                    </h1>
                    <p className="text-xl md:text-2xl">Adventure Start Here!</p>
                </div>

                {/* Register Card */}
                <div className="w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20">
                    <h2 className="text-white text-2xl font-semibold mb-6 text-center">
                        Register
                    </h2>

                    <form className="space-y-4">
                        <div>
                            <label className="text-white text-sm">Username</label>
                            <input
                                type="text"
                                placeholder="Enter username"
                                className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                        </div>

                        <div>
                            <label className="text-white text-sm">Email</label>
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                        </div>

                        <div>
                            <label className="text-white text-sm">Password</label>
                            <input
                                type="password"
                                placeholder="Enter password"
                                className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                        </div>

                        <div>
                            <label className="text-white text-sm">Confirm Password</label>
                            <input
                                type="password"
                                placeholder="Confirm password"
                                className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                        </div>
                        <Link to="/Login">
                        <button
                            type="submit"
                            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold transition duration-300"
                        >
                            Register
                        </button>
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;