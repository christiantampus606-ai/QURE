
import React, { useState } from 'react';
import { CopyIcon, CheckIcon } from './Icons';

interface ResultDisplayProps {
  text: string;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ text }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="relative bg-gray-900 p-6 rounded-lg border border-gray-700">
      <h3 className="text-lg font-semibold text-purple-400 mb-3">Generated Description</h3>
      <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{text}</p>
      <button
        onClick={handleCopy}
        className="absolute top-4 right-4 p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
        aria-label="Copy to clipboard"
      >
        {isCopied ? (
          <CheckIcon className="w-5 h-5 text-green-400" />
        ) : (
          <CopyIcon className="w-5 h-5 text-gray-400" />
        )}
      </button>
    </div>
  );
};
