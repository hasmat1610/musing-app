'use client';

import { useState, forwardRef } from 'react';

const FormInput = forwardRef(({
  label,
  id,
  type = 'text',
  placeholder = '',
  className = '',
  containerClassName = '',
  required = false,
  error,
  showPasswordToggle = false,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && showPasswordToggle && showPassword ? 'text' : type;

  const inputClass = `form-control ${error ? 'is-invalid' : ''} ${className} ${
    isPassword && showPasswordToggle ? 'pass-control' : ''
  }`;

  const renderInput = () => {
    if (type === 'textarea') {
      return (
        <textarea
          ref={ref}
          id={id}
          className={inputClass}
          placeholder={placeholder}
          required={required}
          rows={4}
          {...props}
        />
      );
    }

    const inputElement = (
      <input
        ref={ref}
        id={id}
        type={inputType}
        className={inputClass}
        placeholder={placeholder}
        required={required}
        {...props}
      />
    );

    if (isPassword && showPasswordToggle) {
      return (
        <div className="form-inner-input">
          {inputElement}
          <button
            type="button"
            className="btn-password"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <i className={showPassword ? 'icon-eye-off' : 'icon-eye'} />
          </button>
        </div>
      );
    }

    return inputElement;
  };

  return (
    <div className={`form-group ${containerClassName} ${error ? 'form-group-error' : ''}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span className="required-indicator" aria-label="required">*</span>}
        </label>
      )}
      
      {renderInput()}
      
      {error && (
        <div className="error-message" role="alert" aria-live="polite">
          {error}
        </div>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

export default FormInput;
