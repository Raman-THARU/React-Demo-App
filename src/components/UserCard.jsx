import { Link } from 'react-router-dom'

function UserCard({ user }) {
return (
    <div className='bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300'>

        {/* Use Avatar */}
        <div className='flex items-center gap-4 mb-5'>
            <div className='w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-lg font-bold'>
                {user.name?.charAt(0).toUpperCase()}
            </div>

            <div className='min-w-0'>
                <h3 className='text-lg font-bold text-gray-800 truncate'>
                    {user.name}
                </h3>

                <p className='text-sm text-gray-500'>
                    @{user.username}
                </p>
            </div>
        </div>

        {/* Email */}

        <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1'>
                Email Address
            </p>

            <p className='text-sm text-gray-600 break-all'>
                {user.email}
            </p>
        </div>

        {/* Details Button */}
        <Link 
            to={`/users/${user.id}`}
            className='flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-200'
        >
        View Details
        <span aria-hidden="true">→</span>
        </Link>
    </div>
)
}

export default UserCard;