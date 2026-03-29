'use client';

import { useState } from 'react';
import GlobalStyles from '../../../../assets/css/dashboard/global.module.css';
import FormInput from '../../../../components/FormInput';
import Select from '../../../../components/Select';
import ImageUpload from '../../../../components/ImageUpload';

export default function OrganizationInformation() {
    const [isEditing, setIsEditing] = useState(false);
    const [orgImage, setOrgImage] = useState('/profile-avtar.svg');
    const [formData, setFormData] = useState({
        organizationName: 'ABC Technologies',
        employees: '50',
        location: 'San Jose, CA',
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
                    image={orgImage}
                    onImageChange={(img) => setOrgImage(img)}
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
                            label="Organization Name"
                            id="organizationName"
                            value={formData.organizationName}
                            onChange={(e) => handleInputChange('organizationName', e.target.value)}
                            placeholder="Enter organization name"
                            readOnly={!isEditing}
                        />
                    </div>
                    <div className="col-lg-6">
                        <Select
                            label="No. of Employees"
                            id="employees"
                            options={[
                                { value: '10', label: '10' },
                                { value: '25', label: '25' },
                                { value: '50', label: '50' },
                                { value: '100', label: '100' },
                                { value: '200+', label: '200+' },
                            ]}
                            value={formData.employees}
                            onChange={(opt) => handleInputChange('employees', opt?.value || '')}
                            readOnly={!isEditing}
                        />
                    </div>
                    <div className="col-lg-12">
                        <FormInput
                            label="Organization Location"
                            id="location"
                            value={formData.location}
                            onChange={(e) => handleInputChange('location', e.target.value)}
                            placeholder="Enter location"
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
