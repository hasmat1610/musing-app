'use client';

import { useState } from 'react';
import GlobalStyles from '../../../../assets/css/dashboard/global.module.css';
import FormInput from '../../../../components/FormInput';

export default function ChangePassword() {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleCancel = () => {
        setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setErrors({});
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};
        if (!formData.currentPassword.trim()) {
            newErrors.currentPassword = 'Current password is required';
        }
        if (!formData.newPassword.trim()) {
            newErrors.newPassword = 'New password is required';
        } else if (formData.newPassword.length < 8) {
            newErrors.newPassword = 'Password must be at least 8 characters long';
        }
        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = 'Please confirm your new password';
        } else if (formData.newPassword !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={`${GlobalStyles['settings-card']}`}>
                <div className="row">
                    <div className="col-lg-6">
                        <FormInput
                            label="Current Password"
                            type="password"
                            id="currentPassword"
                            placeholder="Enter current password"
                            value={formData.currentPassword}
                            onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                            error={errors.currentPassword}
                            showPasswordToggle={true}
                        />
                        <FormInput
                            label="New Password"
                            type="password"
                            id="newPassword"
                            placeholder="Enter new password"
                            value={formData.newPassword}
                            onChange={(e) => handleInputChange('newPassword', e.target.value)}
                            error={errors.newPassword}
                            showPasswordToggle={true}
                        />
                        <FormInput
                            label="Confirm Password"
                            type="password"
                            id="confirmPassword"
                            placeholder="Enter confirm password"
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                            error={errors.confirmPassword}
                            showPasswordToggle={true}
                        />
                    </div>
                </div>

                <div className={`${GlobalStyles['settings-form-actions']}`}>
                    <button type="button" className="btn btn-outline-secondary text-dark" onClick={handleCancel}>
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-secondary">
                        Change Password
                    </button>
                </div>
            </div>
        </form>
    );
}
