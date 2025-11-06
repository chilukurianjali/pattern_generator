import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface PatternUploaderProps {
  onUpload: (file: File) => void;
  isLoading: boolean;
}

export const PatternUploader = ({ onUpload, isLoading }: PatternUploaderProps) => {
  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result as string);
        onUpload(file);
      };
      reader.readAsDataURL(file);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif']
    },
    multiple: false,
    disabled: isLoading
  });

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
        }`}
      >
        <input {...getInputProps()} />
        {preview ? (
          <img 
            src={preview} 
            alt="Preview" 
            className="max-h-64 mx-auto mb-4 rounded"
          />
        ) : (
          <div className="space-y-2">
            <div className="text-5xl">📋</div>
            <h3 className="text-lg font-medium text-gray-700">
              {isDragActive ? 'Drop the file here' : 'Drag & drop a pattern image here, or click to select'}
            </h3>
            <p className="text-sm text-gray-500">
              Supports JPG, PNG, GIF (Max 5MB)
            </p>
          </div>
        )}
      </div>
      {isLoading && (
        <div className="mt-4 text-center text-blue-600">
          Processing your pattern...
        </div>
      )}
    </div>
  );
};
