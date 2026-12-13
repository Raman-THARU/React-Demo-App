import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';

function Navbar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
};
    
    return (
    <nav className='bg-white shadow-sm px-5 py-4'>
        <div className='max-w-6xl mx-auto flex justify-between items-center'>

            {/* Application Name */}
            <h1 className='text-xl sm:text-2xl font-bold text-blue-600'>
                React Demo App
            </h1>

            {/* Logout Button */}
            <button 
                onClick={handleLogout}
                className='bg-red-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-600 transition duration-200'
            >
                Logout
            </button>
        </div>

    </nav>
)
}

export default Navbar;