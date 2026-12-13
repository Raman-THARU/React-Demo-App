
function SearchBar({ searchTerm, setSearchTerm}) {
    return (
        <div className="w-full max-w-xl mx-auto mb-8">
            <div className="relative">
                {/* Search Icon */}
                <svg
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    >
                        <circle cx="11" cy="11" r="7" strokeWidth="2" />
                        <path
                            d="m16 16 4 4"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                </svg>

                {/* Search Input */}
                <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, username or email....."
                    aria-label="Search users"
                    className="w-full pl-12 pr-12 py-4 bg-white border border-gray-200 rounded-xl shadow-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />

                {/* Clear Button */}
                {searchTerm && (
                    <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        aria-label="Clear search"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        >
                            ✕
                    </button>
                )}
            </div>
        </div>
    );
}

export default SearchBar;