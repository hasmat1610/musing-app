'use client';

import Select from 'react-select';

export default function PhoneNumber({
  label = 'Phone Number',
  phoneCodeValue = '+1',
  phoneCodeOptions = [
    { label: '+1', value: '+1' },
    { label: '+91', value: '+91' },
    { label: '+44', value: '+44' },
    { label: '+81', value: '+81' },
    { label: '+86', value: '+86' },
    { label: '+886', value: '+886' },
    { label: '+33', value: '+33' },
    { label: '+49', value: '+49' },
    { label: '+39', value: '+39' },
    { label: '+34', value: '+34' },
    { label: '+65', value: '+65' },
  ],
  phoneValue = '',
  phonePlaceholder = 'Enter phone number',
  className = '',
  onPhoneCodeChange,
  onPhoneChange,
  required = false,
  disabled = false,
  readOnly = false,
  error,
  ...props
}) {
  const formatOptionLabel = ({ label }) => (
    <div className="img-txt-flag">
      <span>{label}</span>
    </div>
  );

  return (
    <div className={`form-group phone-code-group ${className} ${error ? 'form-group-error' : ''} ${disabled ? 'disabled-group' : ''} ${readOnly ? 'readonly-group' : ''}`} suppressHydrationWarning>
      <label>
        {label}
        {required && <span className="required-indicator" aria-label="required">*</span>}
      </label>
      <div className="form-phone-row">
        <Select
          instanceId="phone-country-code-select"
          value={phoneCodeOptions.find(opt => opt.value === phoneCodeValue)}
          options={phoneCodeOptions}
          onChange={(opt) => onPhoneCodeChange?.(opt.value)}
          isSearchable={false}
          placeholder="Code"
          className="select-new"
          classNamePrefix="select-pre-new"
          isDisabled={disabled || readOnly}
          formatOptionLabel={formatOptionLabel}
        />
        <input
          type="tel"
          placeholder={phonePlaceholder}
          className={`form-control ${error ? 'is-invalid' : ''}`}
          value={phoneValue}
          onChange={onPhoneChange}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          {...props}
        />
      </div>
      {error && (
        <div className="error-message" role="alert" aria-live="polite">
          {error}
        </div>
      )}
    </div>
  );
}
