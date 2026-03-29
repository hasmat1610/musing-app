'use client';

import { useState } from 'react';
import GlobalStyles from '../../../assets/css/dashboard/global.module.css';
import FormInput from '../../../components/FormInput';
import PhoneNumber from '../../../components/PhoneNumber';
import ImageUpload from '../../../components/ImageUpload';

export default function MyProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [profileImage, setProfileImage] = useState('/images/profile-avtar.svg');
    const [formData, setFormData] = useState({
        firstName: 'Jenny',
        lastName: 'Wilson',
        email: 'jennywilson123@gmail.com',
        phoneCode: '+1',
        phone: '(684) 555-0102',
    });

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={`${GlobalStyles['settings-card']}`}>
                <ImageUpload
                    image={profileImage}
                    onImageChange={(img) => setProfileImage(img)}
                />

                <div className={`${GlobalStyles['settings-card-header']}`}>
                    <button
                        type="button"
                        className="btn btn-grey"
                        onClick={() => setIsEditing(!isEditing)}
                    >
                        <i className="icon-edit"></i> Edit
                    </button>
                </div>

                <div className="row">
                    <div className="col-lg-6">
                        <FormInput
                            label="First Name"
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            placeholder="Enter first name"
                            readOnly={!isEditing}
                        />
                    </div>
                    <div className="col-lg-6">
                        <FormInput
                            label="Last Name"
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            placeholder="Enter last name"
                            readOnly={!isEditing}
                        />
                    </div>
                    <div className="col-lg-6">
                        <FormInput
                            label="Email Address"
                            id="email"
                            type="email"
                            value={formData.email}
                            placeholder="Enter email address"
                            disabled
                        />
                    </div>
                    <div className="col-lg-6">
                        <PhoneNumber
                            label="Phone Number"
                            phoneCodeValue={formData.phoneCode}
                            phoneValue={formData.phone}
                            onPhoneCodeChange={(val) => handleInputChange('phoneCode', val)}
                            onPhoneChange={(e) => handleInputChange('phone', e.target.value)}
                            readOnly={!isEditing}
                        />
                    </div>
                </div>

                {isEditing && (
                    <div className={`${GlobalStyles['settings-form-actions']}`}>
                        <button type="button" className="btn btn-outline-secondary text-dark" onClick={handleCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-secondary">
                            Update
                        </button>
                    </div>
                )}
            </div>
        </form>
    );
}