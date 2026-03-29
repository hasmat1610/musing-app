'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

const ProfilePicture = ({
  profileImage = '/images/profile-avtar.svg',
  onImageChange,
  className = '',
  imageClassName = '',
  cameraBtnClassName = '',
  containerClassName = '',
}) => {
  const [currentImage, setCurrentImage] = useState(profileImage);
  const fileInputRef = useRef(null);

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        setCurrentImage(result || profileImage);
        if (onImageChange) {
          onImageChange(result || profileImage, file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`profile-picture-group ${className}`}>
      <div className={`profile-picture ${containerClassName}`}>
        <div className={`profile-picture-container`}>
          <Image
            src={currentImage}
            alt="Profile picture"
            width={160}
            height={160}
            className={`profile-image ${imageClassName}`}
            priority
          />
          <input
            ref={fileInputRef}
            type="file"
            id="profile-upload"
            accept="image/*"
            onChange={handleFileChange}
            className='d-none'
          />
        </div>
        <button
          type="button"
          className={`camera-btn ${cameraBtnClassName}`}
          onClick={handleCameraClick}
          aria-label="Upload photo"
        >
          <i className='icon-camera'></i>
        </button>
      </div>
    </div>
  );
};

ProfilePicture.displayName = 'ProfilePicture';

export default ProfilePicture;
