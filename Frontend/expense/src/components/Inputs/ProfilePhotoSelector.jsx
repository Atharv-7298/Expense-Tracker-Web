import React, { useRef, useState } from 'react';
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleChangeImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file);
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleChangeImage}
        className="hidden"
      />

      {!image ? (
        <div className="flex flex-col items-center gap-2">
          <LuUser className="w-20 h-20 text-gray-400" />
          <button
            type="button"
            onClick={onChooseFile}
            className="text-sm text-blue-500 flex items-center gap-1"
          >
            <LuUpload /> Upload
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <img
            src={previewUrl}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />
          <button
            type="button"
            onClick={handleRemoveImage}
            className="text-sm text-red-500 flex items-center gap-1"
          >
            <LuTrash /> Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePhotoSelector;
