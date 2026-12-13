import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login(){

    const navigate = useNavigate();
    const { login } = useAuth();
    
    // Store phone number
    const [phone, setPhone] = useState('');

    // Store error message
    const [error, setError] = useState('');

    // Store success message
    const [success, setSuccess] = useState('');

    // Handle form Submission
    const handleSubmit = (e) => {
        e.preventDefault();

        setError('');
        
        const cleanPhone = phone.trim();

        if(!cleanPhone) {
            setError('Phone number is required');
            return;
        }

        if (!/^\+254\d{9}$/.test(cleanPhone)) {
            setError (
                'Please enter valid phone number starting with +254'
            );
            return;
        }

        if (cleanPhone === '+254712345678') {
            login(cleanPhone)
            navigate('/');
        } else {
            setError('Invalid phone number. Please try again');
        }
        
        // Validate phone number

        if(!/^\+254\d{9}$/.test(phone)) {

            setError('Please enter valid phone number starting with +254');

            return;
        }

        // Mock authentication
        if(phone === '+254712345678'){

            login(phone);

            navigate('/');

        } else {

            setError('Invalid phone number. Please try again.');
        }
    };

    return (
        <div className='min-h-screen bg-gray-100 flex items-center justify-center px-4'>
            <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-lg'>
                <h1 className='text-3xl font-bold text-gray-800 text-center'>
                    React Demo App
                </h1>

                <p className='text-gray-500 text-center mt-2 mb-8'>
                    Welcome Back! Please Login To Continue.
                </p>

                <form onSubmit={handleSubmit}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                    </label>

                    <input 
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                        setPhone(e.target.value);
                        setError('');
                        setSuccess('');
                    }} 
                    placeholder="+254712345678"
                    className="w-full border border-gray-300 rounded-lg px-4  py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />

                    {error && (
                        <p className="text-red-500 text-sm mt-2">
                            {error}
                        </p>
                    )}
                    {success && (
                        <p className="text-green-600 text-sm mt-2">
                            {success}
                        </p>
                    )}
                    <button
                    type="submit"
                    className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    )
}
export default Login;