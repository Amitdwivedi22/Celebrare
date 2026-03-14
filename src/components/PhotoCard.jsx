const PhotoCard = ({ photo, favourites, dispatch }) => {
    const isFavourite = favourites.some((fav) => fav.id === photo.id);

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            {/* Image on top */}
            <div className="aspect-[4/3] overflow-hidden">
                <img
                    src={photo.download_url}
                    alt={photo.author}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4 flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold">Author</p>
                    <h3 className="text-gray-900 font-medium truncate max-w-[150px]">{photo.author}</h3>
                </div>

                <button
                    onClick={() => dispatch({ type: 'TOGGLE_FAV', payload: photo })}
                    className={`p-2 rounded-full transition-colors duration-200 ${isFavourite
                            ? 'text-red-500 bg-red-50'
                            : 'text-gray-400 hover:bg-gray-100'
                        }`}
                    aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill={isFavourite ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default PhotoCard;
