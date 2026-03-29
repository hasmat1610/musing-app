'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

export default function ImageUpload({
    image = '/images/profile-avtar.svg',
    onImageChange,
    className = '',
}) {
    const [currentImage, setCurrentImage] = useState(image);
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result;
                setCurrentImage(result || image);
                if (onImageChange) {
                    onImageChange(result || image, file);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className={`image-upload-group ${className}`}>
            <div className="image-upload-avatar">
                <Image
                    src={currentImage}
                    alt="Profile"
                    width={120}
                    height={120}
                    className="image-upload-img"
                    priority
                />
            </div>
            <button
                type="button"
                className="btn btn-grey"
                onClick={() => fileInputRef.current?.click()}
            >
                Change Photo
            </button>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="d-none"
            />
        </div>
    );
}
