import React, { ChangeEvent } from 'react';

interface FileUploadProps {
  onChange: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onChange }) => {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onChange(e.target.files[0]);
    }
  };

  return (
    <input
      type="file"
      onChange={handleFileChange}
      className="text-md text-gray-800"
    />
  );
};