
import React, { useRef } from 'react';
import { UploadIcon } from './Icons';

interface ImageUploadProps {
  onImageChange: (file: File | null) => void;
  previewUrl: string | null;
  isLoading: boolean;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageChange, previewUrl, isLoading }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    onImageChange(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0] || null;
    if (file && file.type.startsWith('image/')) {
        onImageChange(file);
    }
  };

  return (
    <div>
      <label
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        htmlFor="image-upload"
        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
                    ${ isLoading ? 'border-gray-600 bg-gray-800' : 'border-gray-600 hover:border-purple-500 bg-gray-700/50 hover:bg-gray-700' }`}
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Preview"
            className="object-contain h-full w-full rounded-lg"
          />
        ) : (
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
            <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
            <p className="mb-2 text-sm text-gray-400">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF, or WEBP</p>
          </div>
        )}
        <input
          id="image-upload"
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isLoading}
        />
      </label>
    </div>
  );
};
