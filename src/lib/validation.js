import * as Yup from 'yup';

// Backend expects: 8-50 chars, at least one uppercase, lowercase, number, and special character
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};':"|,.<>\/?])[A-Za-z\d!@#$%^&*()_\-+=[\]{};':"|,.<>\/? ]{8,50}$/;
const PASSWORD_MESSAGE = 'Password must be 8-50 characters with at least one uppercase, lowercase, number, and special character (!@#$%^&* etc.)';

export const loginSchema = Yup.object({
  email: Yup.string().email('Please enter a valid email address').required('Email address is required'),
  password: Yup.string().required('Password is required'),
});

export const signupSchema = Yup.object({
  first_name: Yup.string().trim().required('First name is required').max(255, 'First name too long'),
  last_name: Yup.string().trim().required('Last name is required').max(255, 'Last name too long'),
  email: Yup.string().email('Please enter a valid email address').required('Email address is required'),
  phone: Yup.string().trim().required('Phone number is required'),
  password: Yup.string()
    .required('Password is required')
    .matches(PASSWORD_REGEX, PASSWORD_MESSAGE),
  confirm_password: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords do not match'),
  terms: Yup.boolean(),
});

export const forgotPasswordSchema = Yup.object({
  email: Yup.string().email('Please enter a valid email address').required('Email address is required'),
});

export const resetPasswordSchema = Yup.object({
  newPassword: Yup.string()
    .required('Password is required')
    .matches(PASSWORD_REGEX, PASSWORD_MESSAGE),
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('newPassword')], 'Passwords do not match'),
});

export const verifyEmailSchema = Yup.object({
  code: Yup.string()
    .length(6, 'Please enter complete 6-digit verification code')
    .matches(/^\d{6}$/, 'Verification code must contain only numbers')
    .required('Verification code is required'),
});

export const manualRegistrationSchema = Yup.object({
  business_name: Yup.string().trim().required('Business name is required'),
  phone: Yup.string().trim().required('Phone number is required'),
  business_type_id: Yup.mixed().required('Business type is required'),
  license: Yup.mixed()
    .nullable()
    .test('required', 'License document is required', (value) => value instanceof File)
    .test('fileType', 'License must be PDF, JPEG or PNG', (value) => {
      if (!value || !(value instanceof File)) return true;
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      return validTypes.includes(value.type);
    }),
});
