import { useCallback, useEffect, useState } from "react";
import { getUsers } from "../services/api";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import Navbar from "../components/Navbar";

function MainPage() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError ] = useState('');

    // Fetch users from API
    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const data = await getUsers();
            setUsers(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // Search users dynamically
    const filteredUsers = users.filter((user) => 
    `${user.name} ${user.email} ${user.username}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );


    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            
            <Navbar/>

            {/* Main Content */}

            <main className="max-w-6xl mx-auto px-5 py-10">
                <h2 className="text-3xl font-bold text-gray-800">
                    User Directory
                </h2>

                <p className="text-gray-500 mt-2 mb-8">
                    Explore and manage users from our API
                </p>

                {/* Search Bar */}
                <SearchBar
                    searchTerm={search}
                    setSearchTerm={setSearch}
                />

                {/* Loading State */}
                {loading && (
                    <p className="text-center text-blue-600 py-10">
                        Loading users......
                    </p>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="text-center py-10">
                    <p className="text-red-500 mb-4">
                        {error}
                    </p>

                    <button 
                        onClick={fetchUsers}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg">
                        Try Again
                    </button>
                    </div>
                )}

                {/* User Cards */}
                {!loading && !error && (
                    <>
                        <p className="text-gray-500 mb-5">
                            {filteredUsers.length} users found
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredUsers.map((user) => (
                                <UserCard
                                    key={user.id}
                                    user={user}
                                />
                            ))}
                        </div>

                        {filteredUsers.length === 0 && (
                            <p className="text-center text-gray-500 py-10">
                                No users found.
                            </p>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
export default MainPage;