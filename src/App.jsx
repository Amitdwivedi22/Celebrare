import { useReducer } from 'react'
import Gallery from './components/Gallery'
import favouritesReducer, { initialState } from './reducer/favouritesReducer'

function App() {
  const [state, dispatch] = useReducer(favouritesReducer, initialState)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              Photo<span className="text-blue-600">Gallery</span>
            </h1>
            <div className="flex items-center gap-4">
              <span className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold border border-blue-100 shadow-sm flex items-center gap-2">
                <svg className="w-4 h-4 fill-blue-600" viewBox="0 0 20 20">
                  <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                </svg>
                Favourites: {state.favourites.length}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <Gallery state={state} dispatch={dispatch} />
      </main>
    </div>
  )
}


export default App

