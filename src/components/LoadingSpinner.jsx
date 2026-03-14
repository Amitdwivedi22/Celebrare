import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-6">
            <div className="relative">
              
                <div className="absolute inset-0 bg-blue-400 blur-xl opacity-20 animate-pulse"></div>

            
                <div className="w-16 h-16 border-4 border-gray-100 border-t-blue-600 rounded-full animate-spin relative z-10"></div>

               
                <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-indigo-400 rounded-full animate-spin [animation-duration:1.5s] z-20"></div>
            </div>

            <div className="text-center space-y-2">
                <p className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-pulse">
                    Loading Gallery
                </p>
                <p className="text-gray-400 text-sm font-medium tracking-wide">
                    Curating beautiful inspirations for you...
                </p>
            </div>
        </div>
    );
};

export default LoadingSpinner;
