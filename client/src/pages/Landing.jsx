import React from "react";
import Orb from "./Orb";
import { Link } from "react-router-dom";

const Landing = () => {
    return (
        <div className="relative h-screen text-white overflow-hidden bg-black">
           
            {/* Floating orb and the title */}
            <Orb className="absolute inset-0" />
            <div className="absolute inset-0 flex-col flex items-center justify-center">
                <h1 className="text-white font-extrabold text-4xl">Mental Wellness Platform</h1>
                <p className="font-bold mt-1 ">
                    Breathe.Heal.Grow.
                </p>
            </div>
    
            {/* Login and Register links positioned at the bottom */}
            <div className="absolute bottom-60 left-0 right-0 flex justify-center space-x-4 text-center">
                <Link to="/Login" className="bg-white text-black py-2 px-4 rounded-full font-bold hover:bg-gray-200 transition-colors">
                    Login
                </Link>

                <Link to="/register" className="bg-white text-black py-2 px-4 rounded-full font-bold hover:bg-gray-200 transition-colors">
                    Register
                </Link>
            </div>
        </div>
    );
};

export default Landing;