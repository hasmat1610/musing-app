'use client';

import { useMemo } from 'react';
import ReactSelect from 'react-select';

export default function Select({
  label,
  options = [],
  placeholder = 'Select an option',
  className = '',
  value,
  onChange,
  required = false,
  disabled = false,
  readOnly = false,
  error,
  isMulti = false,
  showTags = false,
  onRemoveTag,
  ...props
}) {
  const selectedOption = useMemo(() => {
    if (isMulti) return Array.isArray(value) ? value : [];
    if (value && typeof value === 'object') return value;
    return options.find(opt => opt.value === value) || null;
  }, [value, options, isMulti]);

  return (
    <div className={`form-group select-group ${className} ${error ? 'form-group-error' : ''} ${isMulti ? 'select-multi-cst' : ''} ${disabled ? 'disabled-group' : ''} ${readOnly ? 'readonly-group' : ''}`} suppressHydrationWarning>
      {label && (
        <label>
          {label}
          {required && <span className="required-indicator" aria-label="required">*</span>}
        </label>
      )}
      <ReactSelect
        instanceId="select-component"
        options={options}
        value={selectedOption}
        onChange={onChange}
        placeholder={placeholder}
        isDisabled={disabled || readOnly}
        isMulti={isMulti}
        className={`select-new ${error ? 'is-invalid' : ''}`}
        classNamePrefix="select-pre-new"
        components={{ MultiValue: () => null }}
        {...props}
      />
      {showTags && isMulti && Array.isArray(value) && value.length > 0 && (
        <div className="d-flex flex-wrap gap-2 mt-2">
          {value.map((val, idx) => {
            const opt = options.find(o => o.value === (val.value ?? val));
            const labelStr = opt?.label || val.label || val;
            return (
              <span key={idx} className="badge-slc-label">
                {labelStr}
                <button
                  type="button"
                  className="btn-close-x"
                  onClick={() => onRemoveTag?.(val.value ?? val)}
                  aria-label={`Remove ${labelStr}`}
                >
                  <i className="icon-cross" />
                </button>
              </span>
            );
          })}
        </div>
      )}
      {error && (
        <div className="error-message" role="alert" aria-live="polite">
          {error}
        </div>
      )}
    </div>
  );
}
