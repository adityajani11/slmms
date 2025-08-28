import React from 'react';

export default function Loader({ size = 8 }) {
  return (
    <div className="flex items-center justify-center p-4">
      <div className={`w-${size} h-${size} rounded-full animate-spin border-4 border-t-transparent`}></div>
    </div>
  );
}
