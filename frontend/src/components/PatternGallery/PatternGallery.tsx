import { useState } from 'react';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

interface Pattern {
  id: string;
  name: string;
  url: string;
  created_at: string;
}

interface PatternGalleryProps {
  patterns: Pattern[];
  isLoading: boolean;
  onGenerate: () => void;
}

export const PatternGallery = ({ patterns, isLoading, onGenerate }: PatternGalleryProps) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Generated Patterns</h2>
        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          <ArrowPathIcon className="-ml-1 mr-2 h-5 w-5" />
          Generate More
        </button>
      </div>

      {patterns.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-gray-500">No patterns generated yet. Upload an image to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {patterns.map((pattern) => (
            <div key={pattern.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 bg-gray-100">
                <img
                  src={pattern.url}
                  alt={pattern.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to a placeholder if the image fails to load
                    (e.target as HTMLImageElement).src = `https://via.placeholder.com/300x200?text=${encodeURIComponent(pattern.name)}`;
                  }}
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-900">{pattern.name}</h3>
                <p className="text-sm text-gray-500">
                  {new Date(pattern.created_at).toLocaleString()}
                </p>
                <div className="mt-4 flex justify-between items-center">
                  <button className="text-sm text-blue-600 hover:text-blue-800">
                    Download
                  </button>
                  <button className="text-sm text-gray-600 hover:text-gray-800">
                    Save
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
