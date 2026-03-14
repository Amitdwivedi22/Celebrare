import { useState, useCallback, useMemo } from 'react';
import useFetchPhotos from '../hooks/useFetchPhotos';
import PhotoCard from './PhotoCard';
import SearchBar from './SearchBar';
import LoadingSpinner from './LoadingSpinner';

const Gallery = ({ state, dispatch }) => {
    const { photos, loading, error } = useFetchPhotos();
    const [search, setSearch] = useState('');


    const handleSearch = useCallback((value) => {
        setSearch(value);
    }, []);

    const filteredPhotos = useMemo(() => {
        return (photos || []).filter((photo) =>
            (photo.author || '').toLowerCase().includes((search || '').toLowerCase())
        );
    }, [photos, search]);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return (
            <div className="max-w-md mx-auto my-12 p-8 bg-red-50 rounded-2xl border border-red-100 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-red-900 mb-2">Oops! Something went wrong</h3>
                <p className="text-red-700 mb-6">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="px-6 py-2 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <SearchBar search={search} setSearch={handleSearch} />

            {filteredPhotos.length === 0 ? (
                <div className="text-center py-20">
                    <div className="bg-gray-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">No photos found</h3>
                    <p className="text-gray-500">We couldn't find any photos by "{search}"</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredPhotos.map((photo) => (
                        <PhotoCard
                            key={photo.id}
                            photo={photo}
                            favourites={state.favourites}
                            dispatch={dispatch}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Gallery;

