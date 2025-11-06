import { useState, useCallback } from 'react';
import axios from 'axios';
import { PatternUploader } from './components/PatternUploader';
import { PatternGallery } from './components/PatternGallery/PatternGallery';

interface Pattern {
  id: string;
  name: string;
  url: string;
  created_at: string;
}

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleUpload = async (file: File) => {
    setIsProcessing(true);
    setUploadedFile(file);
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      // Upload the file
      const uploadResponse = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      if (uploadResponse.data.success) {
        // After successful upload, generate patterns
        await generatePatterns();
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const generatePatterns = useCallback(async () => {
    if (!uploadedFile) return;
    
    setIsProcessing(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/generate`, {
        filename: uploadedFile.name,
        // Add any other parameters needed for generation
      });
      
      if (response.data.success) {
        setPatterns(response.data.patterns);
      }
    } catch (error) {
      console.error('Error generating patterns:', error);
      alert('Failed to generate patterns. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [uploadedFile]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Pattern AI
            <span className="text-blue-600">Design Generator</span>
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Modernizing traditional handloom patterns with AI
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Upload Traditional Pattern
            </h2>
            <PatternUploader 
              onUpload={handleUpload} 
              isLoading={isProcessing} 
            />
          </div>

          {/* Results Section */}
          <div className="mt-8 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Modernized Patterns
            </h2>
            <PatternGallery 
              patterns={patterns}
              isLoading={isProcessing && patterns.length === 0}
              onGenerate={generatePatterns}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white mt-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Pattern AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
