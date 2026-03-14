export const initialState = {
    favourites: JSON.parse(localStorage.getItem('favourites')) || [],
};

const favouritesReducer = (state, action) => {
    switch (action.type) {
        case 'TOGGLE_FAV': {
            const isAlreadyFavourite = state.favourites.some(
                (photo) => photo.id === action.payload.id
            );

            let newFavourites;
            if (isAlreadyFavourite) {
                // Remove from favourites
                newFavourites = state.favourites.filter(
                    (photo) => photo.id !== action.payload.id
                );
            } else {
                // Add to favourites
                newFavourites = [...state.favourites, action.payload];
            }

            // Save to localStorage
            localStorage.setItem('favourites', JSON.stringify(newFavourites));

            return {
                ...state,
                favourites: newFavourites,
            };
        }
        default:
            return state;
    }
};

export default favouritesReducer;
