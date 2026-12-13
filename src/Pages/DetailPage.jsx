import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById } from '../services/api';

function DetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading ] = useState(true);
    const [error, setError ] =useState('');

    // Fetch selected user
    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                setError('');
                const data = await getUserById(id);
                setUser(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [id])

    // Loading
    if(loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-blue-600 text-lg">
                    Loading user details.....
                </p>
            </div>
        );
    }

    // Error
    if (error || !user || !user.id) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-red-500">
                {error || 'User not found'}
                </p>

                <button
                    onClick={() => navigate('/')}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg"
                    >
                    Back to Users
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-3xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => navigate('/')}
                    className="mb-6 text-blue-600 font-semibold hover:text-blue-800"
                    >
                        ← Back to Users
                </button>

                {/* User Details */}

                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-4xl font-bold">
                            {user.name.charAt(0)}
                        </div>
                        <h1 className="text-3xl font-bold text-gray-800 mt-4">
                            {user.name}
                        </h1>
                        <p className="text-gray-500">
                            @{user.username}
                        </p>

                    </div>

                    <div className="space-y-5">
                        <h2 className="text-xl font-bold text-gray-800 border-b pb-3">
                            Personal Information
                        </h2>

                        <div>
                            <p className="text-gray-400 text-sm">Email</p>
                            <p className="text-gray-800 font-medium">
                                {user.email}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-400 text-sm">Phone</p>
                            <p className="text-gray-800 font-medium">
                                {user.phone}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-400 text-sm">Website</p>
                            <p className="text-gray-800 font-medium">
                                {user.website}
                            </p>
                        </div>

                        <h2 className="text-xl font-bold text-gray-800 border-b pb-3 pt-4">
                            Address
                        </h2>

                        <div>
                            <p className="text-gray-400 text-sm">Street</p>
                            <p className="text-gray-800">
                                {user.address.street}, {user.address.suite}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-400 text-sm">City</p>
                            <p className="text-gray-800">
                                {user.address.city}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-400 text-sm">Zipcode</p>
                            <p className="text-gray-800">
                                {user.address.zipcode}
                            </p>
                        </div>
                        
                        <h2 className="text-xl font-bold text-gray-800 border-b pb-3 pt-4">
                            company
                        </h2>

                        <div>
                            <p className="text-gray-800 font-medium">
                                {user.company.name}
                            </p>
                            <p className="text-gray-500 text-sm">
                                {user.company.catchPhrase}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default DetailPage;