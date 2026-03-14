import { memo } from 'react';

const SearchBar = memo(({ search, setSearch }) => {
    return (
        <div className="max-w-2xl mx-auto px-4 pb-12">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000 group-focus-within:duration-200"></div>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search by author"
                        value={search || ''}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full px-6 py-5 bg-white border border-gray-200 rounded-2xl shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 text-gray-700 text-lg"
                    />
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-3">
                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                        <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
            </div>
            <p className="mt-4 text-center text-sm text-gray-500 font-medium">
                Showing inspiration from the world's best authors
            </p>
        </div>
    );
});

export default SearchBar;
